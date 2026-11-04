# Tabler.io Custom Element
Tabler.io Custom Elements - Librery of custom elements style inspired by Tabler.io with  Autloader JS CSS - No dependencies 

## Admin theme (05-admin-theme)

The optional admin preset matches the local `../05-admin-theme` reference: compact
controls, flat cards, soft status badges, and the Glasman blue/gray palette.

```html
<html lang="fr" data-tblr-theme="admin">
  <head>
    <link rel="stylesheet" href="/module/TablerCustomElement/tabler.io-custom-element/src/styles/admin-theme.css">
  </head>
  <body>
    <tblr-card title="Commandes prêtes" data-risk="success">
      <tblr-badge color="success" light>Prêtes</tblr-badge>
      <tblr-button variant="primary">Consulter</tblr-button>
    </tblr-card>
    <script type="module">
      import { defineTblr } from '/module/TablerCustomElement/tabler.io-custom-element/src/main.js';
      defineTblr();
    </script>
  </body>
</html>
```

`admin-theme.css` imports the standard tokens. Activate it on `html` for the
whole page or on a container for a scoped theme. Remove `data-tblr-theme` to
restore standard defaults. CSS variables inherit through shadow roots; this
does not require component reinitialization. The stylesheet URL is also exported
as `adminThemeStylesheetUrl` from `src/main.js`; importing JS does not inject CSS.
Load the stylesheet before components to avoid a theme flash. Inter is used
when available, with system fonts as fallback; the theme makes no font request.

Component overrides can follow the preset, for example
`[data-tblr-theme="admin"] { --tblr-input-min-height: 36px; }`.
Use `light` or `variant="soft"` on semantic badges. Their palettes now support
`--tblr-badge-<color>-soft-bg` and `--tblr-badge-<color>-soft-color` (or `solid`
instead of `soft`), preserving the existing fallback colors.
Cards support theme-only risk accents via `data-risk="warning|danger|success"`.

Run `npm run serve` in this package, then open
[`examples/admin-theme.html`](examples/admin-theme.html) for the nine reference
screens reproduced with custom elements. The French content, populated tables,
chart, navigation, and simulated workflows are preserved; see the
[example documentation](examples/admin-theme/README.md).
[`examples/workspace-theme.html`](examples/workspace-theme.html) retains the
smaller workspace demo with a standard/admin theme comparison. Reusable element
APIs and implementation status are in [`ADMIN_THEME_PLAN.md`](ADMIN_THEME_PLAN.md).

## F4 ERP preset

Load `src/styles/erp-theme.css` for the slate blue UI shared with the `/output`
ERP templates. Loading the stylesheet activates it for the document; it also
supports `data-tblr-theme="erp"` within another themed container. Tokens live in
`src/styles/erp-tokens.css`, independently of application CSS. The preset maps
the palette, Segoe UI typography, 10 px cards, 7 px controls, forms, badges,
tabs and tables through CSS variables, including Shadow DOM components.
Import `erpThemeStylesheetUrl` from `src/main.js` to obtain its URL; JavaScript
does not inject CSS. Use the F4 catalogue at `/module/F4UI/index.html` for examples
and `/module/F4UI/README.md` for native HTML components and integration guidance.
The standard and admin stylesheets remain available separately.

## Standard CDN usage

Live examples: https://tlissak.github.io/tabler.io-custom-element/examples/index.html

```html
<script type="module">
  import { defineTblr } from 'https://cdn.jsdelivr.net/gh/tlissak/tabler.io-custom-element@v1.0.0/src/main.js';

  defineTblr();
</script>
```

`defineTblr()` returns a promise and also assigns it to `window.tblrReady`.
Use it before calling component methods from non-module scripts:

```js
window.tblrReady.then(() => {
  document.querySelector('tblr-form').populate(data);
});
//or 
customElements.whenDefined('tblr-form').then(() => {
    document.querySelector('tblr-form').populate(data_json);
});
```

Properties such as `element.value` and `element.checked` are replayed during
component upgrade, so assigning them before the component is fully defined is
safe.

## Avoiding unstyled content

Add this rule to the page stylesheet to hide Tabler elements until their
definition and initial component stylesheet are ready:

```css
:not(:defined),
[data-tblr-loading] {
  visibility: hidden;
}
```

`:not(:defined)` prevents unresolved custom elements from flashing before
autoload completes. Styled Tabler components temporarily receive
`data-tblr-loading` while their shadow stylesheet loads and remove it
automatically when they are ready.

## Turbo support

Use `preventTurboFouce()` with Turbo Drive to load Tabler custom elements before Turbo renders the next page:

```html
<script type="module">
  import { defineTblr, preventTurboFouce } from 'https://cdn.jsdelivr.net/gh/tlissak/tabler.io-custom-element@v1.0.0/src/main.js';

  defineTblr();
  preventTurboFouce();
</script>
```


# Elements :
- [x] Button
- [x] Card
- [x] Checkbox
- [x] Colorpicker
- [x] Radio
- [x] Switch
- [x] File Input
- [x] File Preview
- [x] Form
- [x] Input
- [x] Select
- [x] Autocomplete
- [x] Search
- [x] Datepicker
- [x] Icon
- [x] WYSIWYG Rich Text Editor
- [x] TinyMCE Rich Text Editor
- [x] Alert Toast and Notification
- [x] Spinner
- [x] Pagination
- [x] Tabs
- [x] Grid
- [x] Flexbox
- [x] Modal
- [x] Copy to clipboard
- [x] Badge
- [x] Nav
- [x] Code Preview
- [x] Format Number
- [x] Relative Time
- [x] Include
- [x] Data Table
- [x] QR Code
- [x] Dropdown
- [x] Progress

## Global theme variables

Load the default theme once in your page to get Tabler-like base variables:

```html
<link rel="stylesheet" href="./src/styles/theme.css">
```

Override the variables globally from `:root`:

```css
:root {
  --tblr-primary: #206bc4;
  --tblr-radius: 4px;
  --tblr-font-sans: Inter, ui-sans-serif, system-ui, sans-serif;
}
```

Component-specific variables are also available when you need a narrower override:

```css
tblr-button {
  --tblr-button-border-radius: 6px;
  --tblr-button-primary-bg: #206bc4;
  --tblr-button-primary-hover-bg: #1c5aa6;
}
```

## Test server

Run the local static server:

```bash
npm run serve
```

Then open `http://localhost:8090/`.

Docker:

```bash
npm run docker:build
npm run docker:run
```

## Icons

Icons autoload with the rest of the components. The default source is the Tabler Icons package on jsDelivr.

```html
<tblr-icon name="home" label="Home"></tblr-icon>
<tblr-icon name="heart" filled label="Favorite"></tblr-icon>
<tblr-button><tblr-icon name="check"></tblr-icon>Save</tblr-button>
```

Global icon styling:

```css
:root {
  --tblr-icon-size: 1.25rem;
  --tblr-icon-color: currentColor;
  --tblr-icon-stroke-width: 2;
  --tblr-icon-base-url: https://cdn.jsdelivr.net/npm/@tabler/icons@3.44.0/icons;
}
```

## Buttons

Buttons support filled, outline, ghost, square, action, icon-only, size variants, and the same palette color set as badges.

```html
<tblr-button variant="primary">Primary</tblr-button>
<tblr-button variant="success">Success</tblr-button>
<tblr-button variant="warning">Warning</tblr-button>
<tblr-button variant="danger">Danger</tblr-button>
<tblr-button variant="info">Info</tblr-button>
<tblr-button variant="dark">Dark</tblr-button>
<tblr-button variant="light">Light</tblr-button>

<tblr-button color="azure">Azure</tblr-button>
<tblr-button color="purple">Purple</tblr-button>
<tblr-button color="orange" appearance="outline">Orange</tblr-button>
<tblr-button color="teal" appearance="ghost">Teal</tblr-button>

<tblr-button variant="primary" appearance="outline">Primary</tblr-button>
<tblr-button variant="primary" appearance="ghost">Primary</tblr-button>
<tblr-button variant="primary" square>Primary</tblr-button>

<tblr-button action label="Edit"><tblr-icon name="edit"></tblr-icon></tblr-button>
<tblr-button action state="active" label="Clipboard"><tblr-icon name="clipboard"></tblr-icon></tblr-button>
<tblr-button variant="light"><tblr-icon name="plus"></tblr-icon>Add</tblr-button>
<tblr-button variant="light" icon-only label="Favorite"><tblr-icon name="star"></tblr-icon></tblr-button>
<tblr-button variant="light" size="xl">Button</tblr-button>
```

## Cards

Cards autoload with the rest of the components.

```html
<tblr-card>Simple card content.</tblr-card>

<tblr-card title="Card with title">
  Card content.
</tblr-card>

<tblr-card title="Card with header background" header-bg>
  Card content.
</tblr-card>

<tblr-card title="Card without border" no-border>
  Card content.
</tblr-card>

<tblr-card title="Card with title" subtitle="Card subtitle">
  Card content.
</tblr-card>

<tblr-card title="Card title" header footer="Last updated 3 mins ago">
  Card content.
</tblr-card>

<tblr-card middle>
  <h2>No results found</h2>
  <p>Try adjusting your search or filter to find what you're looking for.</p>
  <tblr-button><tblr-icon name="search"></tblr-icon>Search again</tblr-button>
</tblr-card>

<tblr-card title="Custom footer">
  Card content.
  <span slot="footer">Footer content</span>
</tblr-card>
```

## Alerts and toast notifications

Alerts support inline messages, closable alerts, timed alerts, countdown bars, and toast notifications.

```html
<tblr-alert variant="primary" open closable>
  <strong>This is informative.</strong><br>
  You can tell by how useful the alert is.
</tblr-alert>

<tblr-alert variant="success" open closable duration="3000">
  Your changes have been saved.
</tblr-alert>

<tblr-alert variant="warning" open closable duration="10000" countdown="rtl">
  This alert will close automatically.
</tblr-alert>
```

Create toast notifications by calling `toast()`. Toasts move into a fixed toast stack and are removed from the DOM after they close.

```js
const toast = Object.assign(document.createElement('tblr-alert'), {
  innerHTML: '<strong>Saved</strong><br>Changes were stored successfully.',
});

toast.setAttribute('variant', 'success');
toast.setAttribute('closable', '');
toast.setAttribute('duration', '3000');
toast.setAttribute('countdown', 'rtl');
document.body.append(toast);
toast.toast();
```

## Copy button

Copy buttons copy text from a `value` attribute or another element referenced with `from`.

```html
<tblr-copy-button value="Tabler components"></tblr-copy-button>

<span id="phone">+1 (234) 456-7890</span>
<tblr-copy-button from="phone"></tblr-copy-button>

<tblr-input id="copy-input" value="User input"></tblr-input>
<tblr-copy-button from="copy-input.value"></tblr-copy-button>

<a id="copy-link" href="https://tabler.io">Tabler</a>
<tblr-copy-button from="copy-link[href]"></tblr-copy-button>
```

Customize feedback labels and duration:

```html
<tblr-copy-button
  value="Custom labels are easy"
  copy-label="Click to copy"
  success-label="Copied!"
  error-label="Could not copy"
  feedback-duration="1500"
></tblr-copy-button>
```

`tblr-copy-button` uses the modern async Clipboard API, `navigator.clipboard.writeText()`, when it is available. Browsers generally require a secure context such as HTTPS or localhost and a user interaction for clipboard writes. A legacy `document.execCommand('copy')` fallback is used when the Clipboard API is unavailable.

Use `no-fallback` when you want Clipboard API-only behavior:

```html
<tblr-copy-button
  value="Copied with navigator.clipboard.writeText()"
  no-fallback
></tblr-copy-button>
```

## Badges

Badges support the Tabler color set: `blue`, `azure`, `indigo`, `purple`, `pink`, `red`, `orange`, `yellow`, `lime`, `green`, `teal`, and `cyan`. Semantic aliases such as `primary`, `success`, `warning`, `danger`, `info`, `secondary`, `dark`, and `light` are also available.

```html
<tblr-badge color="blue">Blue</tblr-badge>
<tblr-badge color="green" light>Green</tblr-badge>
<tblr-badge color="red" pill>12</tblr-badge>
<tblr-badge color="purple" size="lg">New</tblr-badge>
```

Use `dot` for a leading inner dot. The dot can use its own color and can pulse independently with `animated`.

```html
<tblr-badge color="green" light dot dot-color="green">Online</tblr-badge>
<tblr-badge color="blue" light dot dot-color="#206bc4" animated>Syncing</tblr-badge>
<tblr-badge dot color="red" animated label="Unread"></tblr-badge>
```

Badges can also render as links:

```html
<tblr-badge href="https://tabler.io" color="azure" light pill>Tabler</tblr-badge>
```

## Navigation

`tblr-nav` supports horizontal navigation by default. Use `align="right"` or `align="end"` on an item to push it to the right side.

```html
<tblr-nav label="Primary">
  <tblr-nav-item label="Home" href="/" active></tblr-nav-item>
  <tblr-nav-item label="Docs" href="/docs"></tblr-nav-item>
  <tblr-nav-item label="Pricing" href="/pricing"></tblr-nav-item>
  <tblr-nav-item label="Account" href="/account" align="right"></tblr-nav-item>
</tblr-nav>
```

Use `vertical` for stacked navigation. Nested `tblr-nav-item` children become collapsible groups.

```html
<tblr-nav vertical label="Sidebar">
  <tblr-nav-item label="Dashboard" href="#dashboard" active></tblr-nav-item>
  <tblr-nav-item label="Settings" open>
    <tblr-nav-item label="Profile" href="#profile"></tblr-nav-item>
    <tblr-nav-item label="Billing" href="#billing"></tblr-nav-item>
  </tblr-nav-item>
  <tblr-nav-item label="Disabled" disabled></tblr-nav-item>
</tblr-nav>
```

## Dropdown

`tblr-dropdown` is inspired by Shoelace’s dropdown pattern: use `slot="trigger"` for the control and place links, buttons, or menu content in the default slot.

```html
<tblr-dropdown placement="bottom-start" distance="6">
  <tblr-button slot="trigger" variant="light">
    Edit
    <tblr-icon name="chevron-down"></tblr-icon>
  </tblr-button>

  <button type="button">Cut</button>
  <button type="button">Copy</button>
  <button type="button">Paste</button>
  <hr>
  <a href="#find">Find</a>
</tblr-dropdown>
```

Use `placement`, `distance`, and `skidding` to position the panel. Add `stay-open-on-select` when menu item clicks should keep the panel open, `same-width` when the panel should match the trigger width, and `hoist` when the panel needs fixed positioning inside clipped containers.

```html
<tblr-dropdown placement="top-end" skidding="8" same-width hoist>
  <tblr-button slot="trigger" variant="light">Actions</tblr-button>
  <button type="button">Archive</button>
  <button type="button">Duplicate</button>
</tblr-dropdown>
```

## Code preview

`tblr-code-preview` renders a styled `<pre><code>` block. Provide code with the `value` attribute or as text content.

```html
<tblr-code-preview language="js" title="example.js" copy line-numbers>
const message = 'Hello Tabler';
console.log(message);
</tblr-code-preview>

<tblr-code-preview
  language="html"
  title="card.html"
  value="&lt;tblr-card title=&quot;Hello&quot;&gt;Content&lt;/tblr-card&gt;"
></tblr-code-preview>
```

Use `wrap` for long lines and `theme="plain"` for a light preview.

## Format number

`tblr-format-number` formats a numeric value with manual decimal and thousand separators, currency symbol placement, and decimal precision.

```html
<tblr-format-number
  value="1234567.8"
  thousand-separator=","
  decimal-separator="."
  precision="2"
  currency-symbol="$"
  symbol-position="left"
></tblr-format-number>

<tblr-format-number
  value="1234567.8"
  thousand-separator="."
  decimal-separator=","
  precision="2"
  currency-symbol="EUR"
  symbol-position="right"
  symbol-space
></tblr-format-number>
```

If `precision` is omitted, the component infers it from the provided value.

## Relative Time

`tblr-relative-time` outputs localized time phrases relative to the current date and time. Its API follows the Shoelace component shape with `date`, `format`, `numeric`, `sync`, and `lang`.

```html
<tblr-relative-time date="2020-07-15T09:17:00-04:00"></tblr-relative-time>
<tblr-relative-time date="2020-07-15T09:17:00-04:00" format="short"></tblr-relative-time>
<tblr-relative-time date="2020-07-15T09:17:00-04:00" numeric="always"></tblr-relative-time>
<tblr-relative-time date="2020-07-15T09:17:00-04:00" lang="de"></tblr-relative-time>
```

Use `sync` to keep the displayed phrase up to date as time passes. When passing a string, prefer ISO 8601 date strings so browsers parse the date consistently.

```html
<tblr-relative-time id="updated-at" sync></tblr-relative-time>

<script>
  document.querySelector('#updated-at').date = new Date(Date.now() - 60 * 1000);
</script>
```

## Include

`tblr-include` loads an external HTML file with `fetch()` and inserts the content into the element's light DOM. Requests are cached by `src` and `mode`, so multiple includes of the same file share one request.

```html
<tblr-include src="./partials/account-summary.html"></tblr-include>
```

Listen for Shoelace-compatible lifecycle events:

```js
const include = document.querySelector('tblr-include');

include.addEventListener('sl-load', () => {
  console.log('Loaded');
});

include.addEventListener('sl-error', event => {
  console.log('Error', event.detail.status);
});
```

Supported attributes are `src`, `mode="cors|no-cors|same-origin"`, and `allow-scripts`. Only use `allow-scripts` with trusted content.

## Data Table

`tblr-data-table` renders data loaded from JSON with search, sortable columns, page size controls, and pagination. When the response is a JSON array, filtering, sorting, and pagination are handled in JavaScript in the component. Server-paged responses remain supported.
Badge columns can read colors from `colorKey`; values may be hex/rgb/var CSS colors or the same named color set supported by `tblr-badge`, such as `blue`, `azure`, `green`, `warning`, and `danger`.

```html
<tblr-data-table
  title="Employee"
  description="Table description."
  src="/examples/employees.json"
  per-page="10"
  sort="name"
  columns='[
    {"key":"name","label":"Name","type":"person","primary":"name","secondary":"email"},
    {"key":"city","label":"City"},
    {"key":"status","label":"Status","type":"status"},
    {"key":"startDate","label":"Start date"},
    {"key":"tags","label":"Tags","type":"tags","sortable":false},
    {"key":"category","label":"Category"},
    {"key":"id","label":"","type":"actions","sortable":false,"align":"right"}
  ]'
></tblr-data-table>
```

For a JavaScript-only mock, provide a JSON array:

```json
[
  {
    "id": 1,
    "name": "Pawel Kuna",
    "email": "pawel@example.com",
    "city": "Peimei, China",
    "status": "Active"
  }
]
```

Server-paged response shape:

```json
{
  "data": [],
  "total": 28,
  "page": 1,
  "perPage": 10
}
```

Load the plugin directly when you want table components ready before they appear in the DOM:

```js
import { loadTblrPlugin } from './src/main.js';

await loadTblrPlugin('tables');
```

## QR Code

`tblr-qr-code` generates a QR code canvas from a string value. Its API follows the Shoelace/Web Awesome component shape with `value`, `label`, `size`, `fill`, `background`, `radius`, and `error-correction`.

```html
<tblr-qr-code
  value="https://tabler.io/"
  label="Scan this code to visit Tabler"
></tblr-qr-code>

<tblr-qr-code
  value="https://tabler.io/"
  size="192"
  fill="#206bc4"
  background="#ffffff"
  radius="0.35"
  error-correction="Q"
></tblr-qr-code>
```

Supported error correction levels are `L`, `M`, `Q`, and `H`. The default is `H`.

## Spinners

Spinners show loading state with Tabler-style border, grow, and animated dot variants. The `color` attribute supports the same named color set as `tblr-badge`, plus `current` and `muted`.

```html
<tblr-spinner></tblr-spinner>
<tblr-spinner color="green"></tblr-spinner>
<tblr-spinner size="sm"></tblr-spinner>

<tblr-spinner type="grow" color="red"></tblr-spinner>
<tblr-spinner type="dots" color="primary" label="Loading content"></tblr-spinner>

<tblr-button disabled>
  <tblr-spinner size="sm" label="Saving"></tblr-spinner>
  Saving
</tblr-button>
```

## Progress

Progress bars support labels, visible percentages, color variants, sizes, stripes, animation, and indeterminate loading. The `color` attribute supports the same named color set as `tblr-badge`.

```html
<tblr-progress value="45" label="Upload" show-value></tblr-progress>
<tblr-progress value="72" color="success" size="lg" striped animated></tblr-progress>
<tblr-progress indeterminate color="primary" label="Loading"></tblr-progress>
```

Use `max` when the value is not based on 100.

```html
<tblr-progress value="24" max="60" label="Minutes used" show-value></tblr-progress>
```

## Form controls

Forms, inputs, selects, search controls, and datepickers autoload with the rest of the components.
`tblr-form` prevents normal submission, sends `fetch()` to the form action, appends `ajax=1` by default, and exposes `populate(data)` for nested objects using bracket names such as `user[name]`.
Add `submit-as-json` to send non-GET submissions as an `application/json` request body instead of `FormData`.

```html
<tblr-form id="profile-form" action="/api/profile" method="post">
  <tblr-input name="user[name]" label="Name"></tblr-input>
  <tblr-input name="user[email]" label="Email" type="email"></tblr-input>
  <tblr-select
    name="role"
    label="Role"
    value="editor"
    options="admin:Admin|editor:Editor|viewer:Viewer"
  ></tblr-select>
  <tblr-checkbox name="active" value="1" label="Active"></tblr-checkbox>
  <tblr-button type="submit">Save</tblr-button>
</tblr-form>

<tblr-form action="/api/profile" method="post" submit-as-json>
  <tblr-input name="user[name]" label="Name"></tblr-input>
  <tblr-input name="user[email]" label="Email" type="email"></tblr-input>
  <tblr-button type="submit">Save JSON</tblr-button>
</tblr-form>

<script type="module">
  const form = document.querySelector('#profile-form');

  form.populate({
    user: {
      name: 'Jane Doe',
      email: 'jane@example.com',
    },
    role: 'admin',
    active: true,
  });

  form.addEventListener('tblr-success', event => {
    console.log('Saved:', event.detail.data);
  });

  form.addEventListener('tblr-error', event => {
    console.error('Save failed:', event.detail.error);
  });
</script>
```

Listen to `tblr-form` lifecycle events directly on the form element:

```js
const form = document.querySelector('#profile-form');

form.addEventListener('tblr-submit', event => {
  // Fires before fetch(). Call event.preventDefault() to cancel.
  console.log('Submitting to:', event.detail.request.url);
  console.log('FormData:', event.detail.formData);
  console.log('Submitter:', event.detail.submitter);
});

form.addEventListener('tblr-success', event => {
  // Fires after a successful HTTP response.
  console.log('Response data:', event.detail.data);
  console.log('Response:', event.detail.response);
  console.log('FormData:', event.detail.formData);
});

form.addEventListener('tblr-error', event => {
  // Fires when fetch fails or the response is not ok.
  console.error('Request error:', event.detail.error);
  console.log('Response:', event.detail.response);
  console.log('FormData:', event.detail.formData);
});

form.addEventListener('tblr-complete', event => {
  // Fires after success or error, when loading state has been cleared.
  console.log('Request complete:', event.detail.formData);
});
```

To enable Google Maps place autocomplete on a text or search input:

```html
<tblr-input name="address" label="Address" google-maps-api-key="YOUR_API_KEY" clearable></tblr-input>
```

The script loads automatically on the first search and is shared across inputs
on the page (use the same key for all inputs). Enable Maps JavaScript API and
Places API (New), with billing, in the key's Google Cloud project. Restrict this
browser key to your website's referrers. An empty or missing key leaves a normal
input. Textareas, masked, disabled and readonly inputs do not search. `lang`
optionally sets the suggestions' language.

Suggestions appear after a 250 ms typing delay. Use arrows and Enter to select,
or Escape to dismiss. Selection sets the input/form value to the formatted
address and emits `input`, `change`, and `place-select`:

```js
document.querySelector('tblr-input[name="address"]').addEventListener('place-select', event => {
  const { place, value } = event.detail;
  console.log(value, place.id, place.addressComponents, place.location?.toJSON());
});
```

Loading/search/details errors emit `google-maps-error` with `event.detail.error`;
the input remains editable. See the
[Google Place Autocomplete Data API documentation](https://developers.google.com/maps/documentation/javascript/place-autocomplete-data)
for API setup and usage.

Use `mapping` to fill other inputs when a place is selected (by click or keyboard):

```html
<tblr-input
  label="Find address"
  google-maps-api-key="YOUR_API_KEY"
  mapping='{"street":"#street","zipcode":"#zipcode","city":"#city"}'
></tblr-input>
<tblr-input id="street" name="street" label="Street"></tblr-input>
<input id="zipcode" name="zipcode" placeholder="ZIP code">
<input id="city" name="city" placeholder="City">
```

Mapping keys are `street` (number + route), `street_number`, `route`, `zipcode`,
`city`, `state`, `country`, `country_code`, `address`, `place_id`, `latitude`, and
`longitude`. Values are CSS selectors; the first matching native or custom input
receives `.value` and emits `input` and `change`. Selectors resolve in the element's
root, then the document. Missing fields or targets are skipped. Invalid JSON or
selectors emit `google-maps-error`. The normalized fields are also available as
`event.detail.result` on `place-select`.

```html
<tblr-input label="Text" placeholder="Input placeholder"></tblr-input>
<tblr-input label="Required" placeholder="Required..." required></tblr-input>
<tblr-input label="Clearable" value="Clear me" clearable></tblr-input>
<tblr-input label="Password" type="password" value="secret-password" toggle-password></tblr-input>
<tblr-input label="Textarea" textarea rows="5" maxlength="100"></tblr-input>
<tblr-input label="Input group" placeholder="Search for..." action="Go!"></tblr-input>
<tblr-input label="Prepend text" prefix="https://" placeholder="subdomain"></tblr-input>
<tblr-input label="Append text" suffix=".tabler.io" placeholder="yourfancydomain"></tblr-input>
<tblr-input label="Date mask" mask="__/__/____" placeholder="__/__/____"></tblr-input>
<tblr-input label="Telephone mask" type="tel" mask="(__) ____-____" placeholder="(__) ____-____"></tblr-input>

<tblr-select
  label="Select"
  value="one"
  options="one:One|two:Two|three:Three"
></tblr-select>

<tblr-select
  label="Advanced select"
  searchable
  value="california"
  placeholder="Search states..."
  options="alabama:Alabama|alaska:Alaska|arizona:Arizona|arkansas:Arkansas|california:California|colorado:Colorado|south-carolina:South Carolina|wyoming:Wyoming"
></tblr-select>

<tblr-select
  label="Select multiple"
  multiple
  size="3"
  value="one,two"
  options="one:One|two:Two|three:Three"
></tblr-select>

<tblr-select
  label="Select multiple states"
  multiple
  value="arizona,south-carolina,wyoming"
  options="alabama:Alabama|alaska:Alaska|arizona:Arizona|arkansas:Arkansas|california:California|colorado:Colorado|south-carolina:South Carolina|wyoming:Wyoming"
></tblr-select>

<tblr-autocomplete
  label="Autocomplete"
  name="state"
  src="/api/states"
  placeholder="Search states..."
></tblr-autocomplete>

<tblr-search label="Icon search" placeholder="Search..."></tblr-search>
<tblr-search label="Separated search" placeholder="Search for..." button></tblr-search>
<tblr-search label="Rounded search" placeholder="Search..." rounded></tblr-search>

<tblr-datepicker label="Datepicker" value="2020-06-20"></tblr-datepicker>
<tblr-datepicker label="Datepicker icon end" value="2020-06-20" icon="end"></tblr-datepicker>
<tblr-datepicker label="Datepicker icon start" value="2020-06-20" icon="start"></tblr-datepicker>

<tblr-radio name="options" label="Option 1" checked></tblr-radio>
<tblr-radio name="options" label="Option 2"></tblr-radio>

<tblr-checkbox label="Checkbox input"></tblr-checkbox>
<tblr-checkbox label="Checked checkbox input" checked></tblr-checkbox>
<tblr-checkbox
  label="Default checkbox"
  description="Lorem ipsum dolor sit amet, consectetur adipisicing elit."
></tblr-checkbox>

<tblr-switch label="Option 1" checked></tblr-switch>
<tblr-switch label="Push Notifications" checked align-end></tblr-switch>

<tblr-file-input
  label="Upload documents"
  hint="PDF, PNG, or JPG up to your server limit."
  button="Choose files"
  placeholder="Drag and drop files here or click to browse"
  accept="pdf, image/*"
  multiple
></tblr-file-input>

<tblr-file-preview
  src="/files/invoice.pdf"
  type="pdf"
  title="Invoice"
  height="34rem"
></tblr-file-preview>

<tblr-file-preview src="/files/product.jpg" alt="Product photo"></tblr-file-preview>
<tblr-file-preview src="/files/demo.mp4" type="video" poster="/files/demo.jpg"></tblr-file-preview>
<tblr-file-preview src="/files/message.mp3" type="audio"></tblr-file-preview>

<tblr-input label="Autosize textarea" textarea autosize rows="2" placeholder="Type something..."></tblr-input>
```

`tblr-file-preview` renders image, PDF, video, and audio previews. It infers the type from `type`, `mime`, or the file extension. You can also assign a `File` or `Blob` directly:

```js
const preview = document.querySelector('tblr-file-preview');
preview.file = fileInput.files[0];
```

Input masks use `_`, `9`, or `#` for digits, `A` for letters, and `*` for letters or digits. Other characters are inserted as literals while typing.

`tblr-autocomplete` appends the typed query to `src` with the `q` parameter by default. JSON responses can be an array, or an object with `results`, `items`, or `data`. Each item can be a string or an object with `label` and `value`.

```html
<tblr-autocomplete
  label="Customer"
  name="customer_id"
  src="/api/customers/search"
  query-param="term"
  label-field="name"
  value-field="id"
  min-length="2"
  debounce="300"
  empty-text="No customers found"
></tblr-autocomplete>
```

## WYSIWYG rich text editor

The rich text editor stores HTML in its `value` property and attribute. Toolbar actions include text formatting, lists, alignment, indent/outdent, text color, undo/redo, links, clear formatting, and source editing.

```html
<tblr-rich-editor
  name="body"
  label="Message"
  placeholder="Write something..."
  value="<p>Hello <strong>world</strong>.</p>"
></tblr-rich-editor>
```

Editor events bubble and cross the shadow boundary:

```js
document.querySelector('tblr-rich-editor').addEventListener('input', event => {
  console.log(event.target.value);
});
```

## TinyMCE rich text editor

`tblr-tinymce-editor` loads TinyMCE behind the component and initializes it on the internal textarea. By default it loads TinyMCE 8 from Tiny Cloud with `no-api-key`; set `api-key` for production Tiny Cloud usage or `src` for a self-hosted TinyMCE build.

```html
<tblr-tinymce-editor
  name="body"
  label="TinyMCE message"
  api-key="your-tiny-cloud-api-key"
  height="360"
  value="<p>Hello from <strong>TinyMCE</strong>.</p>"
></tblr-tinymce-editor>

<tblr-tinymce-editor
  name="self_hosted_body"
  label="Self-hosted TinyMCE"
  src="/vendor/tinymce/tinymce.min.js"
  license-key="gpl"
  plugins="lists link table code wordcount"
  toolbar="undo redo | bold italic | bullist numlist | link table | code"
></tblr-tinymce-editor>

Use `lazy` to defer TinyMCE initialization until the editor becomes visible on the page (uses `IntersectionObserver`).

```html
<tblr-tinymce-editor
  lazy
  name="lazy_body"
  label="Lazy loaded TinyMCE"
></tblr-tinymce-editor>
```

Pass TinyMCE init options with JSON in `config` when the option is not exposed as an attribute:

```html
<tblr-tinymce-editor
  config='{"content_style":"body { font-family: Inter, sans-serif; }"}'
></tblr-tinymce-editor>
```

## Tabs

Tabs support horizontal navigation by default and vertical navigation with the `vertical` attribute.

```html
<tblr-tabs value="profile">
  <tblr-tab label="Profile" value="profile">
    Profile content.
  </tblr-tab>
  <tblr-tab label="Activity" value="activity">
    Activity content.
  </tblr-tab>
  <tblr-tab label="Disabled" value="disabled" disabled>
    Disabled content.
  </tblr-tab>
</tblr-tabs>

<tblr-tabs vertical value="settings">
  <tblr-tab label="Settings" value="settings">
    Settings content.
  </tblr-tab>
  <tblr-tab label="Billing" value="billing">
    Billing content.
  </tblr-tab>
</tblr-tabs>
```

Listen for tab changes with the bubbling `change` event:

```js
document.querySelector('tblr-tabs').addEventListener('change', event => {
  console.log(event.detail.value);
});
```

## Grid

Grids support fixed columns or responsive auto-fit columns. Use `tblr-grid-item` when an item needs to span columns.

```html
<tblr-grid columns="3" gap="md">
  <tblr-card title="One">First card.</tblr-card>
  <tblr-card title="Two">Second card.</tblr-card>
  <tblr-card title="Three">Third card.</tblr-card>
</tblr-grid>

<tblr-grid min="16rem" gap="lg" dense>
  <tblr-grid-item span="2">
    <tblr-card title="Wide">This item spans two columns on wider screens.</tblr-card>
  </tblr-grid-item>
  <tblr-card title="Standard">Standard item.</tblr-card>
  <tblr-card title="Standard">Standard item.</tblr-card>
</tblr-grid>
```

## Flexbox

Flexbox layouts support direction, wrapping, gaps, alignment, justification, and optional item sizing.

```html
<tblr-flex align="center" justify="between" gap="md">
  <tblr-button variant="primary">Save changes</tblr-button>
  <tblr-button variant="light">Cancel</tblr-button>
</tblr-flex>

<tblr-flex wrap gap="md">
  <tblr-flex-item grow="1" basis="16rem">
    <tblr-card title="Flexible item">This item can grow from a fixed basis.</tblr-card>
  </tblr-flex-item>
  <tblr-flex-item grow="1" basis="16rem">
    <tblr-card title="Flexible item">Items wrap when space is limited.</tblr-card>
  </tblr-flex-item>
</tblr-flex>
```

## Pagination

Pagination renders page buttons, previous and next controls, and ellipses for larger page sets.

```html
<tblr-pagination page="4" pages="12"></tblr-pagination>

<tblr-pagination
  page="8"
  pages="24"
  siblings="2"
  boundary="1"
  previous="Prev"
  next="Next"
></tblr-pagination>
```

Listen for page changes with the bubbling `change` event:

```js
document.querySelector('tblr-pagination').addEventListener('change', event => {
  console.log(event.detail.page);
});
```

## Modals

Modals support Tabler-style sizes, scrollable bodies, full-width layouts, status states, and footer actions.

```html
<tblr-button id="open-modal">Open modal</tblr-button>

<tblr-modal
  id="example-modal"
  title="Modal title"
  cancel="Close"
  action="Save changes"
>
  <p>Modal content.</p>
</tblr-modal>

<tblr-modal size="lg" title="Large modal" cancel="Close" action="Save changes">
  <p>Large modal content.</p>
</tblr-modal>

<tblr-modal status="danger" title="Are you sure?" cancel="Cancel" action="Delete 84 items">
  <p>Do you really want to remove these files? This cannot be undone.</p>
</tblr-modal>
```

Open and close modals from JavaScript:

```js
const modal = document.querySelector('#example-modal');

document.querySelector('#open-modal').addEventListener('click', () => modal.show());
modal.addEventListener('action', () => modal.hide('action'));
```

Form control events bubble and cross the shadow boundary:

```js
document.querySelector('tblr-search').addEventListener('search', event => {
  console.log(event.detail.value);
});

document.querySelector('tblr-datepicker').addEventListener('change', event => {
  console.log(event.target.value);
});
```

Global card styling:

```css
:root {
  --tblr-card-bg: #ffffff;
  --tblr-card-color: var(--tblr-body-color);
  --tblr-card-header-bg: #f6f8fb;
  --tblr-card-footer-bg: #f6f8fb;
  --tblr-card-footer-color: var(--tblr-muted-color);
  --tblr-card-padding-x: 1rem;
  --tblr-card-padding-y: 1rem;
  --tblr-card-footer-padding-y: 0.75rem;
  --tblr-card-middle-min-height: 13.5rem;
  --tblr-card-shadow: 0 1px 2px rgb(24 36 51 / 4%);
}
```


## Workspace and agent UI (P1 / P2 / P3)

All eleven elements from `ADMIN_THEME_PLAN.md` are implemented. Open the
[standard catalog](examples/index.html#workspace-elements) or the
[admin workspace comparison](examples/workspace-theme.html). Both use the same local fixture
workflow: suggestion/command ? user message ? fixture response ? action preview
? pending ? confirmed/error/cancelled ? supplied audit entry. No business API
is called. The gallery also shows empty, disabled, pending, and image-error states.

| Element | Attributes / properties | Slots | Intent events (`event.detail`) |
| --- | --- | --- | --- |
| `tblr-app-shell` | `collapsed` / `.collapsed`, `aside-open` / `.asideOpen`, `navigation-open` / `.navigationOpen`, `label` | `brand`, `header`, `account`, `navigation-icon`, `aside-icon`, `navigation`, default workspace, `aside` | `navigation-toggle` `{collapsed, open}`, `aside-toggle` `{open}` |
| `tblr-command-bar` | `label`, `placeholder`, `value`, `disabled`, `shortcut` (also reflected properties) | ? | `command-submit` `{text}` |
| `tblr-composer` | `label`, `placeholder`, `value`, `disabled`, `pending` (also reflected properties), `send-label`, `rows` | `suggestions`, `attachments`, `hint`, `mark`, `controls`, `submit-icon` | `message-submit` `{text}` |
| `tblr-message` | `message-role="agent|user|system"`, `author`, `timestamp`; `.messageRole`, `.author`, `.timestamp` | `avatar`, `metadata`, default content, `sources`, `actions` | ? |
| `tblr-action-preview` | `state` / `.state` (`preview|pending|confirmed|cancelled|error`), `title`, `confirm-label`, `cancel-label`, `result` | `header`, `changes` (default content as fallback), `exclusions`, `hint` | `confirm` / `cancel` `{state}` |
| `tblr-stat` | `value`, `label`, `trend="up|down|neutral"`, `description` (also reflected properties) | `value` (for `tblr-format-number`), `description`, `source` | ? |
| `tblr-suggestion` | `text`, `value`, `disabled` (also reflected properties) | default text, `icon` | `suggestion-select` `{value}` |
| `tblr-source-list` | `sources` JSON attribute or `.sources` array, `label`, `empty-text` | ? | ? |
| `tblr-notification-story` | `items` JSON attribute or `.items` array, `title`, `quiet-summary`, `empty-text`, `appearance="narrative"` | `header`, `lead`, `actions`, `actions-0`, `actions-1`, etc. (item index) | `notification-select` `{id, item}` |
| `tblr-audit-log` | `entries` JSON attribute or `.entries` array, `title`, `empty-text`, `filterable`, `exportable` (also boolean properties), `appearance="compact"` | ? | `filter-request` `{query}`, `export-request` `{entries}` |
| `tblr-avatar` | `initials`, `src`, `label`, `size="sm|md|lg"`, `variant="agent"` (also reflected properties) | ? | ? |

All intent events bubble, cross shadow boundaries, and are cancelable. They
carry data for the consumer; they do not authorize or execute server actions.
Shell toggles reflect the state that was already changed. The audit filter both
filters the supplied entries locally and emits the query; export only emits a
request. Consumers choose how to download or persist data.

Use `message-role` for the message type. The plan's `role="agent|user|system"`
shorthand is accepted and normalized to `message-role` during upgrade, so the
host does not retain an invalid ARIA role. Valid accessibility roles are preserved.

Structured inputs:

```js
sources.sources = [
  { label: 'Orders', url: '/orders', timestamp: '2026-10-09T07:58:00Z' }
];
story.items = [
  { id: 'stock', title: 'One motor is missing', detail: 'Order CMD-2048',
    severity: 'danger', explanation: 'Why you: your agency',
    timestamp: '2026-10-09T07:58:00Z' }
];
audit.entries = [
  { timestamp: '2026-10-09T07:58:00Z', actor: 'Camille',
    action: 'Assignment', outcome: 'confirmed', reference: 'CMD-2048' }
];
```

Source URLs allow HTTP(S), including relative links; executable and data URLs
are rejected. Avatars allow HTTP(S) and blob image URLs and fall back to initials
when an image fails. Structured strings and metadata are rendered as text, never
HTML. Authored message/preview slots are ordinary application DOM; sanitize
untrusted content before putting it in those slots. Assign a new array to refresh
structured input after changing entries. The audit log preserves the order the
caller supplied; it never generates claims of completed actions itself.

The composer uses a multiline textarea: Enter sends nonblank text; Shift+Enter
adds a line; IME composition does not submit. Values are not cleared automatically.
Set `.pending = true` synchronously in the submit handler to prevent duplicate
requests, then clear it and set `.value` when the caller has handled the response.
The input tree remains stable while values or pending state change.

```js
preview.addEventListener('confirm', async () => {
  preview.state = 'pending';
  try {
    const result = await performAuthorizedAction();
    preview.setAttribute('result', result.message);
    preview.state = 'confirmed';
  } catch (error) {
    preview.setAttribute('result', error.message);
    preview.state = 'error';
  }
});
preview.addEventListener('cancel', () => { preview.state = 'cancelled'; });
```

The preview locks immediately after either intent and emits it once until the
caller supplies another state. `pending` disables both buttons. `error` permits
retry/cancel; confirmed/cancelled are read-only. Assigning `.state = 'preview'`
explicitly resets the lock even if the state attribute was already `preview`.
Preventing the intent event restores the controls without executing anything.

Only the first connected, visible, enabled command bar with `shortcut` owns
Ctrl/Cmd K. Removing/disabling it allows the next eligible instance to take over;
listeners are removed on disconnect. An already prevented key event is respected.
At viewport widths up to 720px, shell navigation and updates open in native modal
drawers: focus is trapped, Escape and the close button dismiss, and native dialog
focus returns to the trigger. Entering mobile closes existing desktop panels.
Workspace DOM and its scroll position survive toggles and breakpoint changes.
Navigation content can observe the shell's `collapsed` attribute to hide text
while preserving accessible names, as the examples do.

Styling hooks include `part` names on every element's main surfaces, controls,
metadata, lists, items, and slots. Use `--tblr-app-shell-height` (default `100dvh`),
`--tblr-header-height`, `--tblr-sidebar-width`,
`--tblr-sidebar-collapsed-width`, `--tblr-story-width`,
`--tblr-app-shell-workspace-padding`, `--tblr-app-shell-mobile-padding`,
`--tblr-command-bar-bg`, `--tblr-command-bar-height`,
`--tblr-composer-radius`, `--tblr-composer-padding`, `--tblr-composer-shadow`,
`--tblr-message-user-bg`, `--tblr-message-user-color`,
`--tblr-action-preview-bg`, `--tblr-stat-padding`,
`--tblr-stat-value-font-size`, `--tblr-suggestion-radius`, and
`--tblr-avatar-size`, `--tblr-avatar-bg`, `--tblr-avatar-color` for customization.
Every hook has a standard-theme fallback and inherits through shadow DOM.

Browser verification: install dev dependencies with `npm install`, install a
browser with `npx playwright install chromium`, then run `npm run test:ui`.
The check starts/stops its own local server. Set `TBLR_CHROMIUM_PATH` to use an
installed Chrome/Chromium executable; `TBLR_PLAYWRIGHT_PATH` optionally supplies
an external Playwright module for environments without local node_modules.
