import assert from 'node:assert/strict';

export async function testGoogleMaps(page) {
  let scriptLoads = 0;
  await page.route('https://maps.googleapis.com/maps/api/js?**', async route => {
    scriptLoads++;
    assert.equal(new URL(route.request().url()).searchParams.get('key'), 'test-key');
    await route.fulfill({ contentType: 'text/javascript', body: `
      window.mapsRequests = [];
      window.detailsRequests = [];
      window.google = { maps: { importLibrary: async () => ({
        AutocompleteSessionToken: class {},
        AutocompleteSuggestion: { fetchAutocompleteSuggestions: async request => {
          mapsRequests.push(request);
          if (request.input === 'error') throw new Error('Search failed');
          if (request.input === 'slow') await new Promise(resolve => setTimeout(resolve, 700));
          return { suggestions: [{ placePrediction: {
            text: { toString: () => request.input + ' suggestion' },
            toPlace: () => ({
              id: 'place-123', formattedAddress: '10 Example Street, Paris',
              addressComponents: [
                { types: ['street_number'], longText: '10' },
                { types: ['route'], longText: 'Example Street' },
                { types: ['postal_code'], longText: '75001' },
                { types: ['locality'], longText: 'Paris' },
                { types: ['country'], longText: 'France', shortText: 'FR' }
              ],
              location: { lat: () => 48, lng: () => 2, toJSON: () => ({ lat: 48, lng: 2 }) },
              fetchFields: async options => { detailsRequests.push(options); }
            })
          } }] };
        } }
      }) } };
      window.__tblrGoogleMapsReady();
    ` });
  });
  await page.evaluate(async () => {
    await import('/src/components/input/tblr-input.js');
    const form = document.createElement('form');
    form.id = 'maps-test';
    form.innerHTML = `
      <tblr-input id="address" name="address" google-maps-api-key="test-key" clearable></tblr-input>
      <tblr-input id="address2" google-maps-api-key="test-key"></tblr-input>
      <tblr-input id="no-key" google-maps-api-key=""></tblr-input>`;
    form.insertAdjacentHTML('beforeend', `
      <tblr-input id="mapped-street" name="street"></tblr-input>
      <input id="mapped-zip" name="zip">
      <input id="mapped-city" name="city">
      <input id="mapped-state" value="Keep existing state">`);
    form.querySelector('#address').setAttribute('mapping', JSON.stringify({
      street: '#mapped-street', zipcode: '#mapped-zip', city: '#mapped-city',
      state: '#mapped-state', country: '#missing-target',
    }));
    window.mappedEvents = [];
    form.addEventListener('input', event => { if (event.target.id.startsWith('mapped-')) mappedEvents.push(event.target.id); });
    document.body.append(form);
    window.placeEvents = [];
    window.mapsErrors = [];
    form.addEventListener('place-select', event => placeEvents.push({ value: event.detail.value, id: event.detail.place.id }));
    form.addEventListener('google-maps-error', event => mapsErrors.push(event.detail.error.message));
  });
  const address = page.locator('#address');
  const input = address.locator('input');
  const options = address.getByRole('option');
  await input.fill('Paris');
  await options.first().waitFor();
  await input.press('ArrowDown');
  assert.equal(await options.first().getAttribute('aria-selected'), 'true');
  await input.press('Enter');
  await page.waitForFunction(() => window.placeEvents.length === 1);
  assert.deepEqual(await page.evaluate(() => window.placeEvents), [{ value: '10 Example Street, Paris', id: 'place-123' }]);
  assert.equal(await page.evaluate(() => new FormData(document.querySelector('#maps-test')).get('address')), '10 Example Street, Paris');
  assert.equal(await input.getAttribute('aria-expanded'), 'false');
  assert.equal(await page.locator('#mapped-street input').inputValue(), '10 Example Street');
  assert.equal(await page.locator('#mapped-zip').inputValue(), '75001');
  assert.equal(await page.locator('#mapped-city').inputValue(), 'Paris');
  assert.equal(await page.locator('#mapped-state').inputValue(), 'Keep existing state');
  assert.equal(await page.evaluate(() => new FormData(document.querySelector('#maps-test')).get('street')), '10 Example Street');
  assert.deepEqual(await page.evaluate(() => mappedEvents), ['mapped-street', 'mapped-zip', 'mapped-city']);

  await address.getByRole('button', { name: 'Clear input' }).click();
  assert.equal(await input.inputValue(), '');
  await input.fill('Lyon');
  await options.first().waitFor();
  assert.equal(await page.evaluate(() => mapsRequests[0].sessionToken !== mapsRequests[1].sessionToken), true);
  await input.press('Escape');
  assert.equal(await input.getAttribute('aria-expanded'), 'false');
  await page.locator('#mapped-zip').fill('');
  await page.locator('#address2').evaluate(element => element.setAttribute('mapping', '{"zipcode":"#mapped-zip"}'));
  await page.locator('#address2 input').fill('Nice');
  await page.locator('#address2').getByRole('option').click();
  await page.waitForFunction(() => window.placeEvents.length === 2);
  assert.equal(await page.locator('#mapped-zip').inputValue(), '75001', 'Click selection applies live mapping');
  assert.equal(scriptLoads, 1, 'Multiple inputs share the script');
  assert.equal(await page.locator('#no-key input').getAttribute('role'), null);

  await input.fill('slow');
  await page.waitForFunction(() => mapsRequests.some(request => request.input === 'slow'));
  await input.fill('');
  await page.waitForTimeout(800);
  assert.equal(await input.getAttribute('aria-expanded'), 'false', 'Ignore stale results');
  await input.fill('error');
  await page.waitForFunction(() => window.mapsErrors.length === 1);
  assert.equal(await input.isEditable(), true);

  await address.evaluate(element => element.setAttribute('mapping', '{invalid'));
  await input.fill('Paris');
  await options.first().click();
  await page.waitForFunction(() => window.mapsErrors.length === 2 && window.placeEvents.length === 3);
  await address.evaluate(element => element.setAttribute('mapping', '{"street":"[","zipcode":"#mapped-zip"}'));
  await page.locator('#mapped-zip').fill('');
  await input.fill('Paris');
  await options.first().click();
  await page.waitForFunction(() => window.mapsErrors.length === 3 && window.placeEvents.length === 4);
  assert.equal(await page.locator('#mapped-zip').inputValue(), '75001', 'Bad selector does not block other mappings');

  await input.fill('slow');
  await address.evaluate(element => element.setAttribute('disabled', ''));
  await page.waitForTimeout(350);
  assert.equal(await input.isDisabled(), true);
  assert.equal(await address.getByRole('option').count(), 0);
  await address.evaluate(element => element.removeAttribute('disabled'));
  await input.fill('Bordeaux');
  await options.first().waitFor();
  await address.evaluate(element => element.removeAttribute('google-maps-api-key'));
  assert.equal(await input.getAttribute('role'), null);
  await page.evaluate(() => document.querySelector('#maps-test').remove());
  await page.unroute('https://maps.googleapis.com/maps/api/js?**');
}
