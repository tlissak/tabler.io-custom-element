// Share the Maps script across inputs. A page uses one Google Cloud project/key.
let mapsPromise;

function loadPlaces(apiKey) {
  if (globalThis.google?.maps?.importLibrary) {
    return google.maps.importLibrary('places');
  }

  if (!mapsPromise) {
    mapsPromise = new Promise((resolve, reject) => {
      const callback = '__tblrGoogleMapsReady';
      const existing = document.querySelector('script[src*="maps.googleapis.com/maps/api/js"]');
      const script = existing ?? document.createElement('script');
      const timeout = setTimeout(() => fail(), 20000);
      const cleanup = () => {
        clearTimeout(timeout);
        script.removeEventListener('error', fail);
        script.removeEventListener('load', ready);
        if (!existing) delete globalThis[callback];
      };
      const fail = () => {
        cleanup();
        if (!existing) script.remove();
        reject(new Error('Unable to load Google Maps. Check the API key and network connection.'));
      };
      const ready = () => {
        if (!globalThis.google?.maps?.importLibrary) return fail();
        cleanup();
        resolve();
      };
      script.addEventListener('error', fail, { once: true });
      if (existing) {
        script.addEventListener('load', ready, { once: true });
      } else {
        globalThis[callback] = ready;
        const url = new URL('https://maps.googleapis.com/maps/api/js');
        url.search = new URLSearchParams({ key: apiKey, loading: 'async', callback, v: 'weekly' });
        script.src = url.href;
        script.async = true;
        document.head.append(script);
      }
    }).catch(error => {
      mapsPromise = null;
      throw error;
    });
  }

  return mapsPromise.then(() => google.maps.importLibrary('places'));
}

function addressResult(place) {
  const components = place.addressComponents ?? [];
  const component = (type, short = false) => {
    const match = components.find(item => item.types?.includes(type));
    return (short ? match?.shortText : match?.longText) ?? '';
  };
  return {
    street: [component('street_number'), component('route')].filter(Boolean).join(' '),
    street_number: component('street_number'),
    route: component('route'),
    zipcode: component('postal_code'),
    city: component('locality') || component('postal_town') || component('sublocality_level_1'),
    state: component('administrative_area_level_1'),
    country: component('country'),
    country_code: component('country', true),
    address: place.formattedAddress ?? '',
    place_id: place.id ?? '',
    latitude: place.location?.lat() ?? '',
    longitude: place.location?.lng() ?? '',
  };
}

function applyMapping(host, result, reportError) {
  const attribute = host.getAttribute('mapping');
  if (!attribute?.trim()) return;
  try {
    const mapping = JSON.parse(attribute);
    if (!mapping || typeof mapping !== 'object' || Array.isArray(mapping)) {
      throw new Error('The mapping attribute must be a JSON object of address fields to CSS selectors.');
    }
    for (const [field, selector] of Object.entries(mapping)) {
      if (!Object.hasOwn(result, field) || result[field] === '' || typeof selector !== 'string') continue;
      try {
        const target = host.getRootNode().querySelector(selector) ?? host.ownerDocument.querySelector(selector);
        if (!target || !('value' in target)) continue;
        target.value = result[field];
        target.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
        target.dispatchEvent(new Event('change', { bubbles: true, composed: true }));
      } catch (error) {
        reportError(error);
      }
    }
  } catch (error) {
    reportError(error);
  }
}

export function attachGoogleMapsAutocomplete(host) {
  const input = host.control;
  const key = host.getAttribute('google-maps-api-key')?.trim();
  // if (!host.hasAttribute('google-maps-api-key')){ return ; }
  if (!key || input?.tagName !== 'INPUT' || !['text', 'search'].includes(input.type)
    || input.disabled || input.readOnly || host.hasAttribute('mask')) return;
  const events = new AbortController();
  const menu = document.createElement('span');
  menu.className = 'google-maps-menu';
  menu.setAttribute('part', 'google-maps-menu');
  menu.hidden = true;
  const list = document.createElement('span');
  list.id = 'google-maps-options';
  list.setAttribute('role', 'listbox');
  menu.append(list);
  const attribution = document.createElement('span');
  attribution.className = 'google-maps-attribution';
  attribution.textContent = 'Google Maps';
  menu.append(attribution);
  input.parentElement.append(menu);
  input.setAttribute('role', 'combobox');
  input.setAttribute('aria-autocomplete', 'list');
  input.setAttribute('aria-controls', list.id);
  input.setAttribute('aria-expanded', 'false');
  input.autocomplete = 'off';
  let timer;
  let version = 0;
  let sessionToken;
  let predictions = [];
  let activeIndex = -1;
  const current = id => !events.signal.aborted && version === id;
  const close = () => {
    version++;
    clearTimeout(timer);
    menu.hidden = true;
    input.setAttribute('aria-expanded', 'false');
    input.removeAttribute('aria-activedescendant');
  };
  const reportError = error => host.dispatchEvent(new CustomEvent('google-maps-error', {
    detail: { error }, bubbles: true, composed: true,
  }));
  const activate = index => {
    activeIndex = index;
    [...list.children].forEach((option, i) => option.setAttribute('aria-selected', String(i === index)));
    input.setAttribute('aria-activedescendant', list.children[index].id);
    list.children[index].scrollIntoView({ block: 'nearest' });
  };
  const select = async index => {
    const prediction = predictions[index];
    if (!prediction) return;
    close();
    const id = version;
    try {
      const place = prediction.toPlace();
      // toPlace carries the prediction's session token into this details request.
      sessionToken = null;
      await place.fetchFields({ fields: ['id', 'formattedAddress', 'addressComponents', 'location'] });
      if (!current(id)) return;
      const result = addressResult(place);
      input.value = place.formattedAddress || prediction.text.toString();
      host.handleInput({ target: input, data: null, inputType: 'insertReplacementText' });
      host.handleChange();
      const value = input.value;
      applyMapping(host, result, reportError);
      host.dispatchEvent(new CustomEvent('place-select', {
        detail: { place, value, result }, bubbles: true, composed: true,
      }));
    } catch (error) {
      if (current(id)) reportError(error);
    }
  };
  const search = async id => {
    try {
      const { AutocompleteSuggestion, AutocompleteSessionToken } = await loadPlaces(key);
      if (!current(id)) return;
      sessionToken ??= new AutocompleteSessionToken();
      const { suggestions } = await AutocompleteSuggestion.fetchAutocompleteSuggestions({
        input: input.value, sessionToken,
        ...(host.getAttribute('lang') ? { language: host.getAttribute('lang') } : {}),
      });
      if (!current(id)) return;
      predictions = suggestions.map(item => item.placePrediction).filter(Boolean);
      activeIndex = -1;
      list.replaceChildren();
      predictions.forEach((prediction, index) => {
        const option = document.createElement('span');
        option.id = `google-maps-option-${index}`;
        option.className = 'google-maps-option';
        option.setAttribute('role', 'option');
        option.setAttribute('aria-selected', 'false');
        option.textContent = prediction.text.toString();
        option.addEventListener('mousedown', event => event.preventDefault());
        option.addEventListener('click', () => select(index));
        list.append(option);
      });
      menu.hidden = !predictions.length;
      input.setAttribute('aria-expanded', String(!menu.hidden));
    } catch (error) {
      if (current(id)) { close(); reportError(error); }
    }
  };
  input.addEventListener('input', event => {
    close();
    if (event.isComposing || !input.value.trim()) return;
    const id = version;
    timer = setTimeout(() => search(id), 250);
  }, { signal: events.signal });
  input.addEventListener('keydown', event => {
    if (event.isComposing) return;
    if (event.key === 'Escape') close();
    if (menu.hidden) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const nextIndex = activeIndex < 0
        ? (event.key === 'ArrowDown' ? 0 : predictions.length - 1)
        : (activeIndex + (event.key === 'ArrowDown' ? 1 : -1) + predictions.length) % predictions.length;
      activate(nextIndex);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      select(activeIndex < 0 ? 0 : activeIndex);
    } else if (event.key === 'Tab') close();
  }, { signal: events.signal });
  input.addEventListener('blur', close, { signal: events.signal });
  return () => {
    close();
    events.abort();
    menu.remove();
  };
}
