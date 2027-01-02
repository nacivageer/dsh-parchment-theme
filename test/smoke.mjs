// Executes client.js for real (not just a syntax check) so a typo like a removed
// constant still referenced in the exports cannot ship silently again.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import assert from 'node:assert/strict';

const here = path.dirname(fileURLToPath(import.meta.url));
const source = readFileSync(path.join(here, '..', 'client.js'), 'utf8');

// dsh reads a bundle's package.json with JSON.parse, which rejects a leading
// UTF-8 BOM. v0.1.10 shipped one, so the whole bundle was skipped at profile
// load and the app silently fell back to the stock look.
const manifestBytes = readFileSync(path.join(here, '..', 'package.json'));
assert.ok(
  !(manifestBytes[0] === 0xef && manifestBytes[1] === 0xbb && manifestBytes[2] === 0xbf),
  'package.json must not start with a UTF-8 BOM',
);
assert.doesNotThrow(() => JSON.parse(manifestBytes.toString('utf8')), 'package.json must be plain JSON');

let definition;
globalThis.window = { __ModuleLoader__: { load: (value) => { definition = value; } } };

const appended = [];
const htmlAttributes = new Map();
globalThis.document = {
  createElement: () => ({
    dataset: {},
    textContent: '',
    remove() { this.removed = true; },
  }),
  head: { append: (node) => appended.push(node) },
  documentElement: {
    setAttribute: (name, value) => htmlAttributes.set(name, value),
    removeAttribute: (name) => htmlAttributes.delete(name),
  },
};

// The preference store reads Storage; the runner has no browser window, so a
// Map-backed double stands in and also proves the write path.
const storage = new Map();
globalThis.localStorage = {
  getItem: (key) => (storage.has(key) ? storage.get(key) : null),
  setItem: (key, value) => storage.set(key, String(value)),
};

await import('data:text/javascript;base64,' + Buffer.from(source, 'utf8').toString('base64'));

assert.equal(definition?.id, 'dsh-parchment-theme', 'module never registered itself');

// The Client half draws its preference rows with React but renders nothing at
// load time, so the seam only needs the two hooks the rows call.
const reactStub = {
  createElement: (tag, props, ...children) => typeof tag === 'function' ? tag(props) : children.join(''),
  useSyncExternalStore: (_subscribe, getSnapshot) => getSnapshot(),
};
const plugin = definition.factory((name) => {
  if (name === 'react') return reactStub;
  if (name === '@deepseek-ai/dsh-client-ui-primitives') return { Switch: () => null, Menu: () => null };
  throw new Error(`unexpected module request: ${name}`);
});
assert.deepEqual(
  plugin.inject,
  ['theme'],
  'the token layer depends only on the theme service — the UI seats are requested lazily',
);

let layer;
const disposers = [];
const dictionaries = [];
const registrations = [];
const seats = [];
// The real bundle is `immediately: true`, so the settings/header seats are
// requested through ctx.inject instead of a hard `inject` edge; the fake here
// hands them over immediately, the way Cordis would once they exist.
const seat = {
  effect: (fn) => { disposers.push(fn()); },
  locale: { bind: ns => key => dictionaries.find(d => d.ns === ns).dict.zh[key],
    register: (ns, dict) => { dictionaries.push({ ns, dict }); return () => {}; } },
  slots: {
    inject: (name, factory) => { factory(); return () => {}; },
    register: (options, component) => { registrations.push({ options, component }); return () => {}; },
  },
  remote: { session: { openWorkspacePath: async () => ({ ok: true }) } },
};
plugin.apply({
  effect: (fn) => { disposers.push(fn()); },
  theme: { overrideTokens: (id, tokens) => { layer = { id, tokens }; return () => {}; } },
  inject: (deps, callback) => {
    seats.push(deps);
    callback(seat);
    return { dispose: () => {} };
  },
});

assert.equal(layer?.id, 'dsh-parchment-theme');
const names = Object.keys(layer.tokens);
assert.ok(names.length > 100, `expected the full token layer, got ${names.length}`);

for (const [name, modes] of Object.entries(layer.tokens)) {
  assert.equal(typeof modes.light, 'string', `${name} has no light value`);
  assert.equal(typeof modes.dark, 'string', `${name} has no dark value`);
  assert.ok(modes.light.trim() && modes.dark.trim(), `${name} has an empty value`);
}

assert.equal(appended.length, 1, 'exactly one stylesheet should be injected');
const installedCss = appended[0].textContent;
// Check both compiled module names in the actual sheet, then run the existing
// selector contracts against the original branch of each alias.
for (const [current, next] of [['VUhOWa_indicator','DOUpOa_indicator'], ['AnXs9G_panel','VOzbGW_panel'], ['wtg9ga_newSessionContent','hHd-Xa_newSessionContent'], ['V4vHZW_older','EvIC1a_older'], ['U4oBDW_action','CFlEEG_action'], ['GRgSLq_add','uV2eYG_add']]) {
  assert.ok(installedCss.includes(current) && installedCss.includes(next), `missing compatible styles for ${next}`);
}
const css = installedCss.replace(/:is\((\.[\w-]+|\[class\*="[\w-]+"\]),(?:\.[\w-]+|\[class\*="[\w-]+"\])\)/g, (all, first) => /(?:VUhOWa|AnXs9G|wtg9ga|V4vHZW|U4oBDW|GRgSLq)_/.test(first) ? first : all);
// Never give a translated host label the wrong id when developer tools hide rows.
const presetRows = [{id:'standard'}, {id:'ptc'}, {id:'chat',name:'Personal',description:'Mine',isDefault:true}, {id:'bad',broken:'error'}];
const presetLabels = [{name:'presetStandardName',desc:'presetStandardDescription'}, {name:'Personal',desc:'Mine'}];
const plan = plugin.__parchment.presetPlan(presetRows,presetLabels,key => key);
assert.deepEqual(plan.map(p => [p.id,p.built]), [['standard',true],['chat',false]]);
assert.equal(plan[1].default,true);
assert.equal(plugin.__parchment.presetPlan(presetRows,presetLabels.slice().reverse(),key => key),null);
// Both the mask and the native image must match through the contextMenu.icon outlet.
const explorerImage = 'img:is([src="open-in-app/icon/explorer"],[src$="/open-in-app/icon/explorer"])';
const menuIcon = 'body [role=menuitem] [class$="_itemIcon"]';
assert.ok(installedCss.includes(`${menuIcon}:has(${explorerImage}){`), 'paint Explorer even when the image is nested inside a slot');
assert.ok(installedCss.includes(`${menuIcon} ${explorerImage}{opacity:0}`), 'hide only the nested Explorer bitmap');
assert.ok(!css.includes('img[src*="open-in-app/icon/"]'));
// Let the host size the scrollable rows, without shrinking their titles.
for (const [row, size] of [['projectRow', 18], ['sessionRow', 16]]) {
  const selector = `[class*="_${row}"]`;
  assert.ok(css.includes(`${selector} [class*="_title"]{font-size:${size}px;`));
  for (const rule of css.split(selector + '{').slice(1)) {
    assert.doesNotMatch(rule.split('}')[0], /(?:^|;)(?:min-)?height:/);
  }
}
assert.ok(!css.includes('min-height:46px;align-items:center;justify-content:center'));
// Even in grayscale, attention, failure and unread completion need distinct silhouettes.
const glyphs = new Set();
for (const state of ['done', 'warning', 'error']) {
  const rule = css.split(`>[class$="_dot"][data-state="${state}"]::after{`)[1]?.split('}')[0];
  const pathData = rule?.match(/%3Cpath d='([^']+)'/)?.[1];
  assert.ok(pathData, `missing sidebar glyph: ${state}`);
  glyphs.add(pathData);
}
assert.equal(glyphs.size, 3, 'status glyphs must differ without color');
const rgba = hex => hex.slice(1).match(/../g).map(pair => parseInt(pair, 16) / 255);
function luminance(rgb) {
  const channels = rgb.map(c => c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4);
  return .2126 * channels[0] + .7152 * channels[1] + .0722 * channels[2];
}
for (const mode of ['light', 'dark']) {
  const palette = css.split((mode === 'dark' ? 'body[data-ds-dark-theme]' : 'body') + ' :is([class*="_sessionRow"],[class*="_searchResultRow"]) [class$="_slot"]{')[1]?.split('}')[0];
  for (const state of ['done', 'warning', 'error']) {
    const value = palette?.split(`--parchment-${state}:`)[1]?.split(';')[0];
    const tone = { done: 'success', warning: 'warn', error: 'error' }[state];
    const token = `--dsw-alias-state-${tone}-primary`;
    if (mode === 'dark') assert.equal(value, `var(${token})`, `${state} follows the dark theme`);
    const ink = mode === 'dark' ? layer.tokens[token].dark : value;
    assert.ok(ink, `${mode} ${state} ink`);
    const fill = rgba(layer.tokens['--dsw-specific-sidebar-fill'][mode]);
    const hover = rgba(layer.tokens['--dsw-alias-interactive-bg-hover'][mode]);
    const selected = fill.map((c, i) => c + (hover[i] - c) * hover[3]);
    const ratios = [fill, selected].map(surface => {
      const a = luminance(rgba(ink)), b = luminance(surface);
      return (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
    });
    assert.ok(Math.min(...ratios) >= 3, `${mode} ${state} sidebar contrast: ${ratios}`);
    console.log(`${mode} ${state} contrast (normal/selected): ${ratios.map(r => r.toFixed(2)).join('/')}`);
  }
}
// The desktop indicator reuses its button for progress, retry and restart.
assert.ok(!css.includes('.VUhOWa_indicator[aria-label='), 'never select a translated label');
assert.ok(!css.includes('.VUhOWa_indicator>span{display:none}'));
for (const [asset, prop] of [['frame', 'border-image'], ['grain', 'mask']]) {
  const bytes = readFileSync(path.join(here, '..', 'assets', `update-${asset}.webp`));
  assert.ok(css.includes(`${prop}:url("data:image/webp;base64,${bytes.toString('base64')}")`), `${asset} must match the artwork`);
}
assert.ok(css.includes('.VUhOWa_icon:has(.VUhOWa_spinner)'));
// The session row and its portal card use the updater's flip and falling sand.
for (const effect of ['parchment-flip', 'parchment-sand']) {
  const rule = css.split('}').find(part => part.includes(`animation:${effect} `));
  assert.ok(rule?.includes('_sessionRow') && rule.includes('_hoverStatus') && rule.includes('_indicator') && rule.includes('[data-state="ongoing"]'), `${effect} must cover both session surfaces and the updater`);
}
assert.ok(css.includes('[data-phase="connecting"]') && css.includes('[data-phase="disconnected"]') && css.includes('[role="status"]'), 'account connection states share the update stamp');
assert.ok(css.includes('>[class$="_icon"]>[data-state="ongoing"]'), 'the account reconnect spinner becomes the shared hourglass');
assert.ok(/@media\(prefers-reduced-motion:reduce\)\{[^{}]*_indicator[^{}]*_hoverStatus[^{}]*::after\{animation:none\}/.test(css), 'stop both flip and sand in reduced motion');
for (const [alias, light, dark] of [
  ['state-success-primary', '#4c7a5a', '#9da383'],
  ['state-business-primary', '#4a6172', '#c4ae88'],
  ['label-deep-diving', '#4a6172', '#beaa87'],
  ['button-info-fill', '#4a6172', '#a58b68'],
]) assert.deepEqual(layer.tokens[`--dsw-alias-${alias}`], { light, dark });
assert.ok(css.includes('.timeline-progress{--dsw-alias-state-success-primary:#858b6b'));

// Page-level zoom misplaced viewport-flipped popovers. The settings modal keeps
// one zoom, but its plugin-market page drops it: the zoom also scales
// fixed-position hover tooltips away from the card they belong to.
const cssNoComments = css.replace(/\/\*[\s\S]*?\*\//g, '');
const zoomRules = [...cssNoComments.matchAll(/([^{}]+)\{[^}]*zoom\s*:/g)].map((m) => m[1].trim());
assert.deepEqual(
  zoomRules,
  [
    'body [class*="AnXs9G_panel"]',
    'body:has([class*="AnXs9G_panel"] :is([class*="nUhMVa_root"],[data-plugin-tab])) [class*="AnXs9G_panel"] [role="tooltip"]',
  ],
  'every Settings page keeps one zoom; only the plugin market bubble cancels it',
);

// Settings cards and row rules need a visible stroke on paper.
assert.match(
  css,
  /body \[class\*="AnXs9G_panel"\]\{[^}]*--dsw-alias-settings-card-stroke:/,
  'settings cards get a visible stroke',
);

// Inactive settings controls copy the composer input's raised fill + soft elevation.
assert.match(
  css,
  /button\[aria-haspopup\][^}]*box-shadow:var\(--dsw-elevation-soft\)/,
  'settings dropdowns use the composer elevation',
);
assert.match(
  css,
  /button\[class\*="themeCube"\]\[class\*="selected"\]\{background:var\(--dsw-specific-bubble\)/,
  'the selected appearance cube uses the bubble fill',
);
assert.match(
  css,
  /\[class~="Wsg8iW_card"\]\[class~="Wsg8iW_cardActive"\]\{background:var\(--dsw-specific-bubble\)/,
  'the selected agent preset card uses the bubble fill',
);
// The active preset card is the lightest surface in the grid (#72664f), where the
// shipped secondary / tertiary ink falls to 2.7:1 and 1.8:1; that card lifts its
// own ranks, the others keep the shipped ink.
assert.match(
  css,
  /\[data-ds-dark-theme\][^{]*Wsg8iW_cardActive[^{]*Wsg8iW_cardName[^{]*\{color:#f8f4ea\}/,
  'the active preset card lifts its title ink',
);
assert.match(
  css,
  /\[data-ds-dark-theme\][^{]*Wsg8iW_cardActive[^{]*Wsg8iW_cardDesc[^{]*\{color:#f4efe4\}/,
  'the active preset card lifts its description ink',
);
assert.match(
  css,
  /\[data-ds-dark-theme\][^{]*Wsg8iW_cardActive[^{]*Wsg8iW_helpButton[^{]*\{color:#eee6d7\}/,
  'the active preset card lifts its footer actions',
);
assert.match(css, /\[class~="Wsg8iW_creatorButton"\]/, 'the custom preset button uses the raised surface');
assert.match(
  css,
  /button\[class\*="_button"\][^}]*box-shadow:var\(--dsw-elevation-soft\)/,
  'custom settings buttons use the composer elevation',
);
// 0.2.3 renamed the primitives button classes to O0EOaW_button/_primary/_ghost/
// _toolbar/_icon/_outline. The old trailing-underscore exclusions stopped
// matching, so primary and ghost buttons would have taken the input surface too.
assert.match(
  css,
  /button\[class\*="_button"\]:not\(\[class\*="_primary"\]\):not\(\[class\*="_ghost"\]\):not\(\[class\*="_toolbar"\]\):not\(\[class\*="_icon"\]\):not\(\[class\*="_outline"\]\)/,
  'settings button exclusions match the 0.2.3 primitives class names',
);
assert.doesNotMatch(css, /_primary_|_ghost_|_toolbar_|_icon_|_outline_1ulci/, 'no stale 0.2.2 primitives class selectors');
assert.match(
  css,
  /\[class\*="_stepper"\]\{background:var\(--dsw-specific-input-major\)/,
  'the font-size stepper uses the composer fill',
);
assert.match(
  css,
  /\[class\$="_control"\]\{background:var\(--dsw-specific-input-major\)/,
  'the font-size control wrapper uses the composer fill',
);
assert.match(
  css,
  /\[class\*="_identity"\] \[class\*="_avatar"\]\{[^}]*background-image:url\("data:image\/png;base64,/,
  'the account avatar uses the user pixel seal',
);
assert.match(css, /\[class\*="_5Qcc8a_avatar"\]\{width:32px;height:32px\}/, 'the sidebar seal is 32px');
assert.match(css, /\[class\*="_identity"\] \[class\*="_avatar"\]\{width:40px;height:40px\}/, 'the settings seal is 40px');
assert.match(
  css,
  /body\[data-ds-dark-theme\] \[class\*="AnXs9G_panel"\]\{--dsw-specific-input-major:#554c44\}/,
  'the dark settings panel uses the fig3 control surface',
);
assert.match(
  css,
  /\[data-ds-dark-theme\][^{]*themeCube[^{]*selected[^{]*\{background:#72664f/,
  'the dark selected appearance cube uses the olive fill',
);
assert.match(
  css,
  /\[class\*="_5Qcc8a_avatar"\][^{]*\{[^}]*filter:drop-shadow/,
  'the wax seals get a soft outward shadow',
);
assert.match(
  css,
  /\[class\*="_5Qcc8a_label"\][^{]*\{[^}]*background-image:linear-gradient/,
  'the sidebar account label gets the mockup gradient',
);
assert.match(
  css,
  /\[class\*="_6qcDqa_name"\][^{]*\{[^}]*font-family:"寒蝉活宋体_復/,
  'the settings account name uses 寒蝉活宋体_復',
);
// The account section's fine print (masked phone, 更多账号信息, the balance row
// label, 更多) inherits 13px; the panel zoom only lifts it to ~15px.
assert.match(
  css,
  /body \[class\*="_6qcDqa_status"\],\s*body \[class\*="_6qcDqa_accountInfo"\],\s*body \[class\*="_6qcDqa_balanceCard"\] \[class\*="_6qcDqa_row"\]>span:first-child,\s*body \[class\*="_6qcDqa_secondary"\]\{font-size:17px;line-height:26px\}/,
  'the account section fine print sits on the panel body rank',
);
// 查询用量 takes the selected appearance cube's surface; 充值 keeps the ink primary.
assert.match(
  css,
  /\[class\*="_6qcDqa_balanceCard"\] a\[class\*="_6qcDqa_linkButton"\]:not\(\[class\*="_6qcDqa_primary"\]\)\{background:var\(--dsw-specific-bubble\);border:1px solid var\(--dsw-alias-button-ghost-active-border\)/,
  'the usage action uses the selected appearance cube surface',
);
assert.match(
  css,
  /\[data-ds-dark-theme\][^{]*_6qcDqa_balanceCard[^{]*_6qcDqa_linkButton[^{]*\{background:#72664f/,
  'the dark usage action uses the dark selected cube surface',
);
assert.match(
  css,
  /linear-gradient\(90deg,#b78472 0%,#af804a 50%,#bb956c 90%,#bb956c 100%\)/,
  'the dark account label gets its own gradient',
);
const header = css.match(/body \[data-sidebar-workspace-header\]\{([^}]+)\}/)?.[1];
assert.ok(header?.includes('border-radius:0') && header.includes('100% 100%') && header.includes('data:image/svg+xml'), 'workspace brush and edges share one fixed surface');
assert.ok(css.includes('[data-sidebar-workspace-header]:has(>[class*="_searchSlot"])') && css.includes('margin-right:0!important'), 'expanded and collapsed workspace headers share the same right edge');
assert.ok(/_searchExpanded"\]\{[^}]*border:0/.test(css), 'search uses the printed edges, not a second border');
assert.ok(header.includes('background-color:#8e979b66') && !/(?:^|;)\s*(?:height|padding|border):/.test(header), 'translucent header preserves host toolbar geometry');
assert.ok(/body\[data-ds-dark-theme\] \[data-sidebar-workspace-header\]\{[^}]*background-color:#5b4a2a66;color:#e7c17b/.test(css), 'night header keeps gold ink over a translucent wash');
assert.match(
  css,
  /body:not\(\[data-ds-dark-theme\]\) \[class\*="_block"\]\:has\(\[data-code-block-banner\]\)[^{]*\{[^}]*border:1px solid #9d8f79/,
  'code blocks get a visible light frame',
);
assert.match(
  css,
  /body\[data-ds-dark-theme\] \[class\*="_block"\]\:has\(\[data-code-block-banner\]\)[^{]*\{[^}]*border:1px solid #665646/,
  'code blocks get a visible dark frame',
);
assert.match(
  css,
  /\[data-code-block-banner\],\s*body \[data-code-block-banner\] \[class\*="infostring"\],\s*body \[data-code-block-banner\] \[class\*="language"\],\s*body \[data-code-block-banner\] \[class\*="title"\]\{[^}]*猫啃网故障宋[^}]*font-style:italic/,
  'the code block banner and its labels use 猫啃网故障宋 italic',
);
// 0.2.3 renamed app CSS-module classes to <hash>_<local>; the old
// _infostring_<hash>_<line>, _language_1mqf1_30 and _block_15hvo_1 aliases are
// gone. The rules above must find the block by its stable local name and the
// banner attribute, not by the retired build hashes.
assert.doesNotMatch(css, /_language_1mqf1_30|_block_15hvo_1|_block_74wpx_1/, 'no stale 0.2.2 code-block hashes');
assert.match(
  css,
  /\[class\*="HOHHba_card"\]\{--changes-fill:#d2ccc2[^}]*border-color:#a89a84/,
  'the changed-files card uses the warm code-block surface',
);
assert.match(
  css,
  /\[class\*="HOHHba_preview"\],[^{]*\[class\*="_0cITKW_root"\]\{background:#d2ccc2/,
  'the changed-files diff surface is explicit warm paper',
);
assert.match(
  css,
  /body div:has\(> \[data-changes-hover-preview\]\)\{background:#d2ccc2\}/,
  'the floating preview card uses the warm paper surface',
);
assert.match(
  css,
  /\[class~="qgYWUG_card"\]:not\(:has\(\[data-tone="neutral"\]\)\)\{background:var\(--dsw-specific-input-major\)/,
  'plugin inventory cards use the button surface except the disabled one',
);
assert.match(
  css,
  /body\[data-ds-dark-theme\] \[class\*="AnXs9G_panel"\] \[class~="qgYWUG_card"\]:not\(:has\(\[data-tone="neutral"\]\)\)\{background:#302a23\}/,
  'dark plugin inventory cards match the composer input surface',
);
assert.match(
  css,
  /body\[data-ds-dark-theme\] \[class\*="AnXs9G_panel"\] \[class~="qgYWUG_card"\]:has\(\[data-tone="neutral"\]\)\{background:var\(--dsw-alias-bg-layer-1\)\}/,
  'the dark disabled plugin card matches the search box surface',
);
assert.match(
  css,
  /\[class\*="_block"\]\:has\(\[data-code-block-banner\]\) :where\(pre\)\{[^}]*寒蝉活宋体_復[^}]*font-style:italic/,
  'the code block body uses 寒蝉活宋体_復 italic',
);

// Dark tooltips need an edge so they do not melt into the brown panels.
assert.match(css, /body\[data-ds-dark-theme\] \[role="tooltip"\]/, 'dark tooltips get an edge');
// The unpositioned-tooltip guard was removed on purpose: 0.2.2 renders the
// stuck bubble at coordinates that are not 0px, so the CSS never matched while
// still suggesting the case was handled. The fix belongs in the tooltip
// component; keeping a dead selector here would read as coverage.
assert.doesNotMatch(
  css,
  /\[role="tooltip"\][^{]*\{[^}]*display:none/,
  'no CSS guard pretends to cover the stuck tooltip',
);

// The shipped 新会话 glyph is a ⊕ icon in the sidebar button and the workspace
// row; the quill artwork replaces both, painted as a mask so it follows the
// button's ink colour and the data URI is carried once.
assert.match(css, /--dsh-quill-mask:url\("data:image\/png;base64,/, 'the quill mask is embedded once');
assert.match(
  css,
  /\[class\*="wtg9ga_newSessionContent"\]>svg\{display:none\}/,
  'the sidebar new-session glyph is hidden',
);
assert.match(
  css,
  /\[class\*="_projectRow"\] \[class\*="_rowActions"\] button:not\(\[data-context-menu-trigger\]\)::before/,
  'the quill replaces only the workspace row new-session button',
);
// Composer chrome (tool row, hero chips, + palette) goes one step up with the
// 18px content.
assert.match(css, /\[class\*="GRgSLq_add"\]\{width:32px;height:32px\}/, 'the composer + button grows');
assert.match(css, /\[class\*="GRgSLq_select"\]\{font-size:17px/, 'the composer selects grow');
assert.match(css, /\[class\*="GRgSLq_accessory"\] button\{font-size:17px/, 'the hero chips grow');
assert.match(
  css,
  /body \[class\*="_86kJGG_trigger"\],\s*body \[class\*="_86kJGG_triggerLabel"\],\s*body \[class\*="WOwLGG_workspace"\],\s*body \[class\*="WOwLGG_workspaceLabel"\]\{font-size:17px;line-height:24px\}/,
  'the permission and workspace pickers share the toolbar rank',
);
assert.match(
  css,
  /\[class\*="m2hUqa_itemName"\]\{font-size:18px;line-height:26px\}/,
  'the preset menu option names grow',
);
assert.match(
  css,
  /\[class\*="m2hUqa_itemDesc"\]\{font-size:14px;line-height:20px;color:var\(--dsw-alias-label-secondary\)\}/,
  'the preset option descriptions grow and use the secondary ink',
);
assert.match(
  css,
  /\[class\*="AnXs9G_navCell"\]\{font-family:"寒蝉活宋体_復"/,
  'the settings nav uses the display face',
);
// 京華老宋体 is gone as of 0.1.28: 35 MB, no subsetting permitted, and it only
// ever dressed the 新会话 label and the 加载更早 button. Both now use the same
// display face as the sidebar, pinned to 400 so Chrome does not synthesise a
// bold on an ink-bleed face. If 京華 ever comes back, this is the line to argue
// with.
assert.match(
  css,
  /\[class\*="wtg9ga_newSessionLabel"\]\{font-size:20px;line-height:1;font-family:"寒蝉活宋体_復",serif;font-weight:400\}/,
  'the new-session label uses the display face at its real weight',
);
// The comment above the rule still names the dropped face on purpose, so this
// guard only looks at declarations — a comment mentioning 京華 is history, a
// font-family asking for it is a regression.
assert.doesNotMatch(css, /font-family:[^;}]*京華/, 'no rule still asks for 京華老宋体');
assert.match(css, /--dsh-hourglass-mask:url\("data:image\/png;base64,/, 'the hourglass mask is embedded');
assert.match(
  css,
  /\[class\*="V4vHZW_older"\] button:not\(:disabled\)::before\{[^}]*var\(--dsh-hourglass-mask\)/,
  'load-earlier paints the hourglass before its label',
);
// 0.2.2 renders every state label of the load-earlier button in one grid cell
// and hides the inactive ones with visibility; those spans still take width, so
// the flex row has to drop them or the visible label drifts off-centre.
assert.match(
  css,
  /\[class\*="V4vHZW_older"\] button \[class\*="historyHidden"\]\{display:none\}/,
  'inactive load-earlier states are removed from the flex row',
);
// Selection → 引用文本 shipped as a 13px pill on the paper-tone floating fill,
// which read as body copy. It now takes the 工作区 section bar's blue-grey bar
// (light) / gold-on-brown bar (dark) and the permissions dropdown's size, and
// the dark half must not fall back to the shipped floating fill.
assert.match(
  css,
  /body \[class\*="U4oBDW_action"\]\{[^}]*height:44px[^}]*background:#8e979b[^}]*color:#26333a/,
  'the quote action takes the 工作区 bar palette at control size',
);
assert.match(
  css,
  /\[data-ds-dark-theme\] \[class\*="U4oBDW_action"\]\{background:#5b4a2a;color:#e7c17b;border-color:#6d5834/,
  'the quote action takes the dark 工作区 bar in dark mode',
);

// Two labels carry their own ink: the creator preset (chip, preset menu, session
// header) and the full-access permission (trigger and its menu row). CSS cannot
// match text, so the Client half tags them with data-dsh-accent first.
assert.match(
  css,
  /body\{--dsh-creator-ink:#386b9a;--dsh-full-access-ink:#a85418\}/,
  'light mode carries the blue creator ink and orange full-access ink',
);
assert.match(
  css,
  /body\[data-ds-dark-theme\]\{--dsh-creator-ink:#e7c15c;--dsh-full-access-ink:#df8f3f\}/,
  'dark mode carries the yellow creator ink and orange full-access ink',
);
assert.match(
  css,
  /\[data-dsh-accent="creator"\] \[class\*="m2hUqa_seatLabel"\]/,
  'the tagged preset chip paints its label',
);
assert.match(
  css,
  /\[class\*="m2hUqa_itemName"\]\[data-dsh-accent="creator"\]/,
  'the tagged preset menu row paints its name',
);
assert.match(
  css,
  /\[class\*="dscfja_label"\]\[data-dsh-accent="creator"\]\{color:var\(--dsh-creator-ink\)\}/,
  'the tagged session-header label paints its name',
);
assert.match(
  css,
  /\[class\*="_86kJGG_trigger"\]\[data-dsh-accent="full-access"\]\{color:var\(--dsh-full-access-ink\)\}/,
  'the tagged permission trigger paints its icon and label',
);
assert.match(
  css,
  /\[role="menuitem"\]\[data-dsh-accent="full-access"\] \[class\*="_itemLabel"\]/,
  'the tagged permission menu row paints its label',
);
assert.match(
  css,
  /\[role="menuitem"\]\[data-dsh-accent="full-access"\] \[class\*="_check"\]\{color:var\(--dsh-full-access-ink\)\}/,
  'the full-access check follows the orange ink',
);
assert.match(
  css,
  /\[role="menuitem"\]\[data-dsh-accent="creator"\] \[class\*="_check"\]\{color:var\(--dsh-creator-ink\)\}/,
  'the creator check follows the creator ink',
);
// 退出登录 is a plain menu row; it takes the primitives danger ink.
assert.match(
  css,
  /\[role="menuitem"\]\[data-dsh-accent="danger"\] \[class\*="_itemLabel"\]\{color:var\(--dsw-alias-state-error-primary\)\}/,
  'the sign-out row uses the danger ink',
);
// Light-mode diff rows read as a green wash: the marker green deepens and the
// row ink goes a step darker; dark mode keeps the shipped values.
assert.match(
  css,
  /body:not\(\[data-ds-dark-theme\]\)\{--dsw-alias-file-diff-added-marker:#2f6b3a;--dsw-alias-file-diff-deleted-marker:#8e2420\}/,
  'the light diff markers are deepened',
);
assert.equal(
  layer.tokens['--dsw-alias-file-diff-added-bg'].light,
  '#c2c6b1',
  'the light diff fill is lighter than the ink',
);
assert.equal(
  layer.tokens['--dsw-alias-file-diff-deleted-bg'].light,
  '#d9b9af',
  'the light deleted fill is lighter than the ink',
);
// The chat turn-trigger banner (自动化任务 …) sits on the changed-files card's
// sheet instead of a beige that barely separated from the paper.
assert.equal(
  layer.tokens['--dsw-alias-turn-trigger-bg'].light,
  layer.tokens['--dsw-alias-markdown-code-block'].light,
  'the turn-trigger banner shares the changed-files card surface',
);
assert.equal(
  layer.tokens['--dsw-alias-turn-trigger-bg'].dark,
  layer.tokens['--dsw-alias-markdown-code-block'].dark,
  'the dark turn-trigger banner shares the changed-files card surface',
);
// Hovering used to swap the sheet for a 6% ink wash, which read as a dark drop
// over the expanded body; it lifts to the paper-white chip instead.
assert.equal(
  layer.tokens['--dsw-alias-turn-trigger-bg-hover'].light,
  '#e4e1db',
  'the hovered turn-trigger banner lifts to the paper-white chip',
);
assert.match(
  css,
  /body:not\(\[data-ds-dark-theme\]\) \[class\*="0cITKW_text"\]\{color:#17110b\}/,
  'the light diff row ink is darker',
);
// The delivered-file card shipped a 13px title and a 10px summary.
assert.match(css, /\[class~="K5rwea_fileName"\]\{font-size:17px;line-height:24px\}/, 'the file card title grows');
assert.match(css, /\[class~="K5rwea_description"\]\{font-size:14px;line-height:20px\}/, 'the file card summary grows');
assert.equal(typeof plugin.__parchment.paintAccents, 'function', 'the accent painter is exposed for tests');

// The schedule_create transcript card shipped on the stock near-white sheet; it
// takes the well tone, a stronger second line and a cream 打开 chip.
assert.match(
  css,
  /\[class\*="oT5lKa_card"\]\{--card-fill:var\(--dsw-alias-bg-layer-3\)/,
  'the scheduled-task card uses the well tone',
);
assert.match(
  css,
  /\[class\*="oT5lKa_frequency"\]\{font-size:12px;line-height:18px;color:var\(--dsw-alias-label-secondary\)\}/,
  'the scheduled-task frequency line uses the secondary ink',
);
assert.match(
  css,
  /\[class\*="oT5lKa_openButton"\][^{]*\{[^}]*background:#d2ccc3/,
  'the scheduled-task open action sits on a warm greige chip',
);
assert.match(
  css,
  /\[data-ds-dark-theme\] \[class\*="oT5lKa_openButton"\][^{]*\{background:#564f47/,
  'the dark scheduled-task open action sits on a taupe chip',
);
// An expanded turn-trigger prints the raw notice; it reads as body copy.
assert.match(
  css,
  /\[class\*="hSzSIW_content"\]\{font-size:16px;line-height:26px;font-style:italic\}/,
  'the expanded turn-trigger body uses 16px italic body type',
);

// 自动化任务 (the task-manager page) shipped its own 14/13 type scale and a
// hairline-outlined search well. It now takes the Settings column's ranks,
// pre-multiplied by that panel's 1.15 zoom, and the composer's raised surface.
assert.match(
  css,
  /\[class\*="olCj9W_pageHeading"\] h1\{font-size:21px;line-height:30px;font-weight:600/,
  'the task-manager heading uses the settings page-title rank',
);
assert.match(
  css,
  /\[class\*="olCj9W_rowTitle"\]\{font-size:18px;line-height:27px;font-weight:400\}/,
  'a task row reads as a settings 栏目名',
);
assert.match(
  css,
  /\[class\*="olCj9W_rowSummary"\],\s*body \[class\*="olCj9W_metadata"\]\{font-size:16px;line-height:22px;color:var\(--dsw-alias-label-secondary\)\}/,
  'a task summary reads as a settings 摘要',
);
assert.match(
  css,
  /\[class\*="olCj9W_filterTab"\]\{height:36px;padding:0 13px;font-size:18px/,
  'the status filters take the 栏目名 rank',
);
assert.match(
  css,
  /\[class\*="olCj9W_searchField"\]\{[^}]*border-radius:var\(--dsw-radius-lg\);background:var\(--dsw-specific-input-major\);box-shadow:var\(--dsw-elevation-soft\)/,
  'the task search field takes the composer input surface',
);
assert.match(
  css,
  /\[class\*="olCj9W_searchField"\]:focus-within\{border-color:var\(--dsw-alias-state-business-primary\)\}/,
  'the borderless search field still marks focus',
);

// The 插件 panel is a main-column page (no Settings zoom) and takes the same
// ranks: page title = Settings page-title step, card names = 栏目名, one-liners
// = 摘要. Its status switch is scoped to its own tab row.
assert.match(
  css,
  /\[data-plugin-header-part="title"\],\s*body \[data-plugin-panel\] \[class\*="V7pFBG_pageTitle"\]\{font-size:21px;line-height:30px;font-weight:600/,
  'the Plugins page title uses the settings page-title rank',
);
assert.match(
  css,
  /\[data-plugin-panel\] \[data-plugin-group\] h3\{font-size:18px;line-height:27px\}/,
  'the Plugins group heading reads as a 栏目名',
);
assert.match(
  css,
  /\[data-plugin-panel\] \[class\*="V7pFBG_cardTitle"\]\{font-size:18px;line-height:27px;font-weight:400\}/,
  'a plugin card name reads as a 栏目名',
);
assert.match(
  css,
  /\[data-plugin-panel\] \[class\*="V7pFBG_cardDesc"\]\{font-size:16px;line-height:22px;color:var\(--dsw-alias-label-secondary\)\}/,
  'a plugin card one-liner reads as a 摘要',
);
assert.match(
  css,
  /\[data-plugin-panel\] \[data-plugin-header-part="tabs"\] button\{height:34px;padding:0 18px;font-size:18px;line-height:27px\}/,
  'the Plugins status switch is scoped to its own tab row',
);

// The sidebar 更多 list is its own menu, not a row menu, and kept the 13px
// primitives items. Its list carries a moreMenu class that only exists while open.
assert.match(
  css,
  /body \[class\*="wtg9ga_moreMenu"\] \[role="menuitem"\]\{font-size:16px;line-height:24px;min-height:40px\}/,
  'the sidebar 更多 list uses the sidebar menu rank',
);

// dshmarket renders in two hosts: the Settings panel zooms it 1.15, the main
// column does not, so the sidebar copy carries the same ranks scaled by 1.15 —
// gated off while a Settings panel is on screen, which already carries the zoom.
assert.match(
  css,
  /body:not\(:has\(\[class\*="AnXs9G_panel"\]\)\) \[class~="nUhMVa_title"\]\{font-size:21px;line-height:30px;font-weight:600\}/,
  'the main-column market title takes the 插件 page-title rank',
);
assert.match(
  css,
  /body:not\(:has\(\[class\*="AnXs9G_panel"\]\)\) \[class~="nUhMVa_tab"\],\s*body:not\(:has\(\[class\*="AnXs9G_panel"\]\)\) \[class~="nUhMVa_nm"\]/,
  'market tabs and card names take the 栏目名 rank',
);
assert.match(
  css,
  /body:not\(:has\(\[class\*="AnXs9G_panel"\]\)\) \[class~="nUhMVa_desc"\],\s*body:not\(:has\(\[class\*="AnXs9G_panel"\]\)\) \[class~="nUhMVa_recentDesc"\]\{font-size:16px;line-height:22px;color:var\(--dsw-alias-label-secondary\)\}/,
  'market summaries take the 摘要 rank and the secondary ink',
);
// The 最近收录 tiles ship height:80px + overflow:hidden, which only fits the
// shipped 14/20 + 2×12/16 type; the main-column scale clipped the description's
// second line inside the card. The tile sizes to its content there.
assert.match(
  css,
  /body:not\(:has\(\[class\*="AnXs9G_panel"\]\)\) \[class~="nUhMVa_recentTile"\]\{height:auto;min-height:94px\}/,
  'the 最近收录 tiles grow to show both description lines',
);
// Browse cards: 安装 and the 评论 / ⋯ row sat at the primitives default (14px type,
// 22px line) beside the 18px card name. They take the 高级 page's card-button rank,
// scoped to the card so the compact 最近收录 tiles keep their 24px action.
assert.match(
  css,
  /\[class~="nUhMVa_card"\] \[class~="nUhMVa_installBtn"\]\{height:34px;min-height:34px;padding:0 16px;min-width:84px;font-size:16px;line-height:22px\}/,
  'the card 安装 button takes the card-button rank',
);
assert.match(
  css,
  /\[class~="nUhMVa_footActions"\] \[class~="nUhMVa_favoriteMark"\]\{width:20px;height:20px\}/,
  'the bookmark glyph grows with its row',
);
assert.match(
  css,
  /\[class~="nUhMVa_footActions"\] \[class~="nUhMVa_commentsLink"\]\{font-size:16px;line-height:22px;min-height:28px;padding:0 4px\}/,
  'the 评论 link takes the 16px rank with a 28px hit box',
);
// The card ⋯ menu has a single row (屏蔽); centring, sizing and reddening it
// needs the text itself, so the Client half tags the row with
// data-dsh-accent="block".
assert.match(
  css,
  /\[role="menuitem"\]\[data-dsh-accent="block"\]\{align-self:center;width:84px;height:34px;min-height:34px;padding:0;justify-content:center;font-size:16px;line-height:22px\}/,
  'the single 屏蔽 menu row takes the 安装 button size',
);
// Only a menu whose sole item is 屏蔽 shrinks to that button; a menu that also
// holds 收藏 / 卸载 keeps its shipped width.
assert.match(
  css,
  /\[role="menu"\]:has\(\[role="menuitem"\]\[data-dsh-accent="block"\]\):not\(:has\(\[role="menuitem"\]:not\(\[data-dsh-accent="block"\]\)\)\)\{min-width:0;width:max-content\}/,
  'a one-row 屏蔽 menu shrinks to the button width',
);
// The 任务 popover shipped 12.5 / 12 / 11px type; it takes the card ranks.
assert.match(
  css,
  /\[class~="nUhMVa_opPanelTitle"\]\{font-size:18px;line-height:27px;font-weight:600\}/,
  'the 任务 popover title takes the card-name rank',
);
assert.match(
  css,
  /\[class~="nUhMVa_opEmpty"\]\{font-size:16px;line-height:22px;color:var\(--dsw-alias-label-secondary\)\}/,
  'the 任务 empty line takes the 摘要 rank',
);
// The header row (导出日志 / 任务 / 筛选) sits beside the 18px tabs, and the 筛选
// dropdown's rows are primitives items at 13/20 behind 10–11px group labels.
assert.match(
  css,
  /\[class\*="nUhMVa_head"\] button:not\(\[class~="nUhMVa_tab"\]\):not\(\[data-chip\]\)\{font-size:18px;line-height:27px;min-height:34px\}/,
  'the market header row takes the 栏目名 rank',
);
// 筛选 lives in the sticky head's search row behind the Menu's own wrapper, so the
// trigger is reached by aria-haspopup / through that wrapper, never by the search
// box's clear button.
assert.match(
  css,
  /\[class\*="nUhMVa_tabSearchRow"\] button\[aria-haspopup\],\s*body:not\(:has\(\[class\*="AnXs9G_panel"\]\)\) \[class\*="nUhMVa_tabSearchRow"\] > \[class\*="_root"\] > button/,
  'the 筛选 trigger takes the 栏目名 rank behind the menu wrapper',
);
// 主题 / 收藏 mount the same FilterMenu in their own toolbar.
assert.match(
  css,
  /\[class\*="nUhMVa_themeToolbarActions"\] button\{font-size:18px;line-height:27px;min-height:34px\}/,
  'the 主题 / 收藏 toolbar controls take the 栏目名 rank',
);
assert.match(
  css,
  /\[role="menu"\]:has\(\[class\*="_label"\]:not\(\[class\*="itemLabel"\]\)\) \[role="menuitem"\]\{font-size:16px;line-height:22px;min-height:38px\}/,
  'the 筛选 dropdown rows take the 摘要 rank',
);
// Pager and 加载更多 were caption-size under a wall of 16–18px cards.
assert.match(
  css,
  /\[class~="nUhMVa_pagerPages"\] button,\s*body:not\(:has\(\[class\*="AnXs9G_panel"\]\)\) \[class~="nUhMVa_pagerMeta"\] button\{font-size:16px;line-height:22px;min-width:36px;height:34px;min-height:34px;padding:0 12px\}/,
  'pager page buttons take a 36×34 control size',
);
assert.match(
  css,
  /\[class~="nUhMVa_loadMore"\] button\{font-size:16px;line-height:22px;min-height:38px;padding:0 24px\}/,
  'the 加载更多 button takes a 38px control size',
);
// 已安装 → 分组视图 shipped 11–13px names and 12px member rows.
assert.match(
  css,
  /\[class~="nUhMVa_viewBtn"\]\{font-size:16px;line-height:22px;height:34px;padding:0 14px\}/,
  'the 列表 / 分组 switch takes the control rank',
);
assert.match(
  css,
  /\[class~="nUhMVa_groupName"\]\{font-size:18px;line-height:27px;font-weight:600\}/,
  'the group name takes the card-name rank',
);
assert.match(
  css,
  /\[class~="nUhMVa_groupMember"\]\{font-size:16px;line-height:22px;padding:8px 10px\}/,
  'the group member rows take the 摘要 rank',
);
// Result bars, the empty theme cover, the 启用中 / 已最新 state tag and 展开全部 all
// shipped at 11–12px; 展开全部 takes the 工作区 bar ink in both modes.
assert.match(
  css,
  /\[class~="nUhMVa_themeResultBar"\],\s*body:not\(:has\(\[class\*="AnXs9G_panel"\]\)\) \[class~="nUhMVa_themeCoverEmpty"\]\{font-size:16px;line-height:22px\}/,
  'the result bar and empty cover take the 摘要 rank',
);
assert.match(
  css,
  /\[class~="nUhMVa_stateTag"\]\{font-size:16px;line-height:22px;min-height:26px;padding:2px 9px;border-radius:6px\}/,
  'the state tag grows with its type',
);
// 已是最新 / 已安装 use metaTag, a different pill from stateTag.
assert.match(
  css,
  /\[class~="nUhMVa_metaTag"\]\{font-size:16px;line-height:22px;min-height:26px;padding:2px 9px;border-radius:6px\}/,
  'the meta tag grows with its type',
);
// The right sidebar's start page entries carry their own business attribute.
assert.match(
  css,
  /\[data-sidebar-right-guide-entry\]\{min-height:64px;padding:16px 22px;gap:16px\}/,
  'the start-page entries grow to hold the larger type',
);
// 新建终端 ships its title as a node with its own size; the rank is enforced inside.
assert.match(
  css,
  /\[class\*="p2k40q_entryTitle"\] \*\{font-size:inherit !important/,
  'the entry title size wins over the plugin markup inside it',
);
// The terminal entry is a different module with its own structure.
assert.match(
  css,
  /\[data-sidebar-right-guide-entry="terminal"\] \[class\*="_title"\]\{font-size:16px;line-height:22px\}/,
  'the terminal entry title takes the entry rank',
);
assert.match(
  css,
  /\[data-sidebar-right-guide-entry\] \[class\*="_shortcut"\],\s*body \[data-sidebar-right-guide-entry\] \[class\*="_shortcutKeys"\]/,
  'both shortcut families take one size',
);
assert.match(
  css,
  /\[data-sidebar-right-guide-entry="terminal"\] \[class\*="_shortcut"\]\{position:absolute;right:22px;top:50%;transform:translateY\(-50%\);margin:0\}/,
  'the terminal shortcut is pinned to the card edge',
);
// The Platform overlay back bar takes the sidebar entry's display face.
assert.match(
  css,
  /\[class\*="MKE-pW_back"\]\{font-family:"寒蝉活宋体_復"/,
  'the platform back bar takes the display serif',
);
// The context panel: 12px type and three stock tints → 摘要 rank + the theme ramp.
assert.match(
  css,
  /\[class\*="A6Bq1a_panel"\]\{width:min\(300px,100vw - 24px\);font-size:14px;line-height:20px\}/,
  'the context panel takes the 摘要 rank',
);
assert.match(
  css,
  /\[class\*="A6Bq1a_colorTools"\]\{--meter-tint:#c9862f\}/,
  'the composition bar takes the theme tint ramp',
);
// The 会话统计 / Token 用量 dialogs share stat-dialog.module.css.
assert.match(
  css,
  /\[class\*="xXe6ja_panel"\]\{font-size:14px;line-height:20px\}/,
  'the stat dialogs take the 摘要 rank',
);
// Entry icons are full-colour SVGs from four packages; one filter unifies the ink.
assert.match(
  css,
  /\[class\*="p2k40q_entryIcon"\] svg\{width:28px;height:28px;filter:grayscale\(1\) brightness\(\.46\) sepia\(\.55\) saturate\(2\.2\)\}/,
  'the entry icons are pulled to one ink',
);
assert.match(
  css,
  /\[class\*="p2k40q_entryTitle"\]\{font-size:16px;line-height:22px\}/,
  'the start-page entry titles take the 摘要 rank',
);
// Link / file context menus mark themselves with data-context-menu.
assert.match(
  css,
  /\[role="menu"\]\[data-context-menu\] \[role="menuitem"\]\{font-size:16px;line-height:22px;min-height:36px\}/,
  'context-menu rows take the 摘要 rank',
);
// 轨迹 timeline: the lane labels ship at 10px in label-caption (the faintest ink).
assert.match(
  css,
  /\[class\*="tzG23a_labels"\]\{font-size:12px;line-height:1;color:var\(--dsw-alias-label-secondary\)\}/,
  'the trajectory lane labels take 12px on the secondary ink',
);
assert.match(
  css,
  /input\[placeholder="搜索"\]\{font-size:16px;line-height:22px\}/,
  'the trajectory search field takes the 16px rank',
);
// The 时长 icon is a 12px SVG at stroke-width 1.25; the three collapse glyphs are
// characters, so they are redrawn as masks with the same geometry.
assert.match(
  css,
  /\[class\*="Wd4N7W_actionIcon"\]\{display:inline-block;width:12px;height:12px;flex:none;font-size:0;line-height:0;background-color:currentColor;-webkit-mask:url\("data:image\/svg\+xml,/,
  'the box glyphs are redrawn as 12px masks in the clock icon geometry',
);
assert.match(
  css,
  /\[class\*="Wd4N7W_action"\]\[aria-pressed="true"\] \[class\*="Wd4N7W_actionIcon"\]\{-webkit-mask-image:url\("data:image\/svg\+xml,/,
  'the expanded state gets the boxed plus',
);
// The rest of the trajectory view moves up one size step.
assert.match(
  css,
  /\[class\*="eciBTa_root"\]\{--dsh-trajectory-toolbar-height:36px;font-size:14px\}/,
  'the trajectory view raises its base size',
);
assert.match(
  css,
  /\[class\*="Wd4N7W_toggle"\],\s*body \[class\*="Wd4N7W_control"\],\s*body \[class\*="Wd4N7W_action"\]\{font-size:14px;line-height:20px;height:24px;color:var\(--dsw-alias-label-secondary\)\}/,
  'the trajectory toolbar pills take 14px on a 24px pill',
);
assert.match(
  css,
  /\[class~="xeixwq_table"\]\{font-size:14px\}/,
  'the trajectory table raises its base size',
);
assert.match(
  css,
  /\[class\*="xeixwq_payload"\],[^}]*\]\{font-size:13px;line-height:20px\}/,
  'monospace payloads take a single step, not two',
);
// Turn labels: the compact form (#18) replaces 第 18 轮 so 14px fits the gutter.
assert.match(
  css,
  /\[class\*="xeixwq_turnLabelFull"\]\{display:none\}/,
  'the long turn label is hidden',
);
assert.match(
  css,
  /\[class\*="xeixwq_turnLabelCompact"\]\{opacity:1;max-width:none\}/,
  'the compact #n turn label is shown',
);
// 自动化任务 rows are separated by a hairline drawn as a pseudo-element. The class
// is matched exactly (class~=): a substring match would also hit rowTitle /
// rowSummary / rowContent and draw two or three lines per row.
assert.match(
  css,
  /\[class~="olCj9W_row"\]::after\{content:"";position:absolute;left:8px;right:8px;bottom:0;height:1px;background:var\(--dsw-alias-border-l2\)/,
  'task rows are separated by a hairline',
);
assert.doesNotMatch(
  css,
  /\[class\*="olCj9W_row"\]::after/,
  'the row hairline never matches row-prefixed child classes',
);
assert.match(
  css,
  /\[class~="nUhMVa_descMore"\]\{font-size:16px;line-height:22px;color:#26333a\}/,
  '展开全部 takes the 工作区 ink on paper',
);
assert.match(
  css,
  /\[data-ds-dark-theme\][^{]*\[class~="nUhMVa_descMore"\]\{color:#e7c17b\}/,
  '展开全部 takes the 工作区 ink on 墨夜',
);
assert.match(
  css,
  /\[role="menuitem"\]\[data-dsh-accent="block"\] \[class\*="_itemLabel"\]\{flex:1;text-align:center;color:var\(--dsw-alias-state-error-primary\)\}/,
  'the 屏蔽 row takes the sign-out red',
);
assert.match(
  css,
  /\[class\*="nUhMVa_head"\] button:not\(\[class~="nUhMVa_tab"\]\):not\(\[data-chip\]\)/,
  'the market header controls are sized by hand',
);
// 高级 (备份与恢复 / 诊断): the cards keep the two ranks, grow to hold them, and
// their fields sit on a surface above the card instead of below it.
assert.match(
  css,
  /\[class~="nUhMVa_backupCard"\] h3,\s*body:not\(:has\(\[class\*="AnXs9G_panel"\]\)\) \[class~="nUhMVa_diagSection"\] h3\{font-size:18px;line-height:27px\}/,
  'the advanced-page card titles take the 栏目名 rank',
);
assert.match(
  css,
  /\[class~="nUhMVa_backupCard"\] p,\s*body:not\(:has\(\[class\*="AnXs9G_panel"\]\)\) \[class~="nUhMVa_setHint"\]/,
  'the advanced-page card copy takes the 摘要 rank',
);
assert.match(
  css,
  /\[class~="nUhMVa_backupInput"\]\{height:40px;padding:0 12px;border:1px solid var\(--dsw-alias-border-l3\);border-radius:var\(--dsw-radius-md\);background:var\(--dsw-alias-markdown-code-block\)/,
  'advanced-page fields sit above the card surface with a real hairline',
);
assert.match(
  css,
  /\[class~="nUhMVa_backupInput"\] input::placeholder\{color:var\(--dsw-alias-label-secondary\)\}/,
  'advanced-page field hints use the secondary ink',
);
assert.match(
  css,
  /\[class~="nUhMVa_backupInput"\] input\{font-size:16px;line-height:22px\}/,
  'the field text inside the box is 16px',
);
assert.doesNotMatch(
  css,
  /\[class~="nUhMVa_backupCard"\] input:not\(/,
  'the primitives Input box is styled as a whole; its inner input is never a second box',
);
assert.match(
  css,
  /\[data-ds-dark-theme\]:not\(:has\(\[class\*="AnXs9G_panel"\]\)\)[^{]*\[class~="nUhMVa_backupInput"\],/,
  'the dark advanced-page field surface is declared for the same field set',
);
assert.match(
  css,
  /body\[data-ds-dark-theme\]:not\(:has\(\[class\*="AnXs9G_panel"\]\)\)[^{]*\{background:#3a332b\}/,
  'the dark advanced-page field surface is lighter than the dark card',
);
assert.doesNotMatch(
  css,
  /body:not\(\[data-ds-dark-theme\]\) \[class\*="nUhMVa_/,
  'the market scale is not keyed on the colour scheme',
);

const family = layer.tokens['--dsw-font-family'];
assert.ok(family, 'the font stack must be part of the layer');
assert.match(family.light, /思源宋体 CN/, 'body text uses 思源宋体 CN');
assert.match(family.light, /^var\(--dsh-font-family-text/, 'a font chosen in Settings still wins');
assert.match(css, /寒蝉活宋体_復 Bold/, 'the session title uses the real Bold family, not synthesis');

// The account popup is the shared primitives menu, which has no account class of
// its own; sizing it must therefore be gated on the trigger's open state so the
// rest of the app's menus keep their shipped size.
assert.match(
  css,
  /body:has\(\[class\*="_5Qcc8a_trigger"\]\[aria-expanded="true"\]\) \[role="menuitem"\]/,
  'the account menu is sized only while its trigger is open',
);

// The workspace / session row ⋯ menus are the same 13px primitives list. Gate on
// the row's own open trigger, addressed by the business attribute data-row-key,
// so menus elsewhere in the app keep the shipped scale.
assert.match(
  css,
  /body:has\(\[data-row-key\] button\[aria-haspopup="menu"\]\[aria-expanded="true"\]\) \[role="menuitem"\]\{font-size:16px/,
  'sidebar row menus grow only while their own trigger is open',
);

// The path/creation hover card hardcodes a neutral dark surface (#2C2C2E) and
// white ink in both modes. It takes the 工作区 section bar's palette instead of a
// warm tint (a beige card read as noise and collided with the idle-status dot),
// keyed on the HoverCard content div's direct parent so the diff preview card
// sharing the class is untouched and no build hash enters the selector. 0.2.3
// renamed the wrapper from _card_<hash>_<line> to <hash>_card; the old
// [class*="_card_"] gate silently stopped matching and left dark ink on the
// stock dark bubble.
assert.match(
  css,
  /body:not\(\[data-ds-dark-theme\]\) div:has\(> \[class\*="hoverContent"\]\)\{--dsw-alias-hovercard-bg:#8e979b/,
  'the hover card borrows the light workspace-bar surface',
);
assert.match(
  css,
  /body\[data-ds-dark-theme\] div:has\(> \[class\*="hoverContent"\]\)\{--dsw-alias-hovercard-bg:#5b4a2a/,
  'the hover card borrows the dark workspace-bar surface',
);
assert.doesNotMatch(css, /\[class\*="_card_"\]/, 'the hover card no longer keys on a build-hash wrapper');
// 0.2.2 also routes the card's ink through palette variables; the slot rows and
// icons inside the card read them, so the card carries the inks too.
assert.equal(
  layer.tokens['--dsw-alias-card-fill'].light,
  layer.tokens['--dsw-alias-bg-layer-1'].light,
  'generic cards sit on the raised sheet',
);
assert.equal(
  layer.tokens['--dsw-alias-card-fill'].dark,
  layer.tokens['--dsw-alias-bg-layer-2'].dark,
  'dark generic cards sit on the warm raised step',
);
assert.equal(
  layer.tokens['--dsw-alias-settings-card-fill'].light,
  layer.tokens['--dsw-alias-bg-layer-1'].light,
  'settings cards keep the raised-sheet fill instead of the shipped white',
);
assert.equal(
  layer.tokens['--dsw-alias-settings-card-fill'].dark,
  layer.tokens['--dsw-alias-bg-layer-2'].dark,
  'dark settings cards keep the warm raised step',
);
assert.match(
  css,
  /div:has\(> \[class\*="hoverContent"\]\)\{[^}]*--dsw-alias-hovercard-label-primary:#26333a/,
  'the light hover card carries its ink as a palette variable',
);
// The schedule slot inside the same card hardcodes white/grey for the shipped
// dark bubble; it follows the card ink as well.
assert.match(
  css,
  /body\[data-ds-dark-theme\] \[class\*="hoverContent"\] \[class\*="DBgHeW_taskName"\]\{color:#e7c17b\}/,
  'the dark hover-card task name uses the hover title ink',
);
assert.match(
  css,
  /body:not\(\[data-ds-dark-theme\]\) \[class\*="hoverContent"\] \[class\*="DBgHeW_taskTiming"\]/,
  'the light hover-card task timing uses the hover body ink',
);
// New-session hero: display face for the headline, 工作区 palette for the badge.
assert.match(
  css,
  /\[class\*="WOwLGG_headline"\]\{font-family:"寒蝉活宋体_復"/,
  'the hero headline uses 寒蝉活宋体_復',
);
assert.match(
  css,
  /\[class\*="WOwLGG_previewBadge"\]\{background:#8e979b;color:#26333a/,
  'the light preview badge uses the workspace bar surface and ink',
);
assert.match(
  css,
  /body\[data-ds-dark-theme\] \[class\*="WOwLGG_previewBadge"\]\{background:#5b4a2a;color:#e7c17b/,
  'the dark preview badge uses the workspace bar surface and ink',
);
assert.match(
  css,
  /\[class\*="WOwLGG_previewBadge"\]\{[^}]*font-family:var\(--ds-font-family-code\)/,
  'the preview badge keeps the product code font, not the display face',
);
assert.match(
  css,
  /\[class\*="hoverContent"\] \[class\*="hoverTitle"\]\{color:#26333a\}/,
  'the hover card title uses the workspace bar ink',
);

// The settings panel zoom cannot grow components that pin px sizes, so form
// controls inside the panel need their own rule.
assert.match(css, /body \[class\*="AnXs9G_panel"\] button,/, 'settings form controls get their own size');
assert.match(
  css,
  /body:has\(\[class\*="AnXs9G_panel"\]\) \[role="menuitem"\]/,
  'menus opened from Settings match the panel scale',
);

// The shipped timestamp is 10px — unreadable next to a 16px session title.
assert.match(css, /body \[class\*="_sessionRow"\] \[class\*="_time"\]/, 'sidebar timestamps get a readable size');

// The changed-files card ships 10–13px ranks; they need to sit with the body text.
assert.match(
  css,
  /body \[class\*="HOHHba_card"\] \[class\*="HOHHba_path"\]/,
  'changed-files card rows get a readable size',
);

const seam = plugin.__parchment;
assert.ok(seam && seam.LIGHT && seam.DARK && seam.TOKENS);
assert.equal(Object.keys(seam.TYPE).length, 1, 'only the type face is layered now');
// Settings → 字号大小 writes these three; a token here would pin the rendered
// size while the control kept displaying the user's (ignored) value.
for (const name of ['--dsh-content-font-size', '--dsh-code-font-size', '--dsh-terminal-font-size']) {
  assert.equal(layer.tokens[name], undefined, `${name} must stay with the Settings control`);
  assert.equal(seam.LIGHT[name], undefined, `${name} must not reappear in the light palette`);
}

// ---- preference switches (Settings → General) -------------------------------
// Defaults mirror the shipped app: the 0.2.2 whale stays on, the folder button
// 0.2.2 removed stays off, so installing the theme changes no behaviour until
// the user flips a switch.
assert.deepEqual(
  { ...seam.PREF_DEFAULTS },
  { homeWhale: true, openFolder: false, codeItalic: true, copyMenu: false, composerMenu: false },
  'preference defaults follow the shipped app',
);
assert.equal(htmlAttributes.has(seam.HIDE_WHALE_ATTR), false, 'a fresh load hides nothing');
assert.equal(htmlAttributes.has(seam.UPRIGHT_CODE_ATTR), false, 'a fresh load keeps code italic');
assert.match(
  css,
  /html\[data-parchment-hide-whale\] \[data-home-whale\]\{display:none\}/,
  'the whale rule is opt-in behind the attribute',
);
assert.match(css, /\.dsh-parchment-switch\[data-on\]\{background:#8a7a5a/, 'the switch draws its on state');
assert.match(css, /\.dsh-parchment-openFolder\{/, 'the folder shortcut keeps icon-button metrics');

// Toggling the whale rewrites <html> (no reload) and persists the choice.
seam.setPref('homeWhale', false);
assert.equal(htmlAttributes.get(seam.HIDE_WHALE_ATTR), '', 'turning the whale off marks <html>');
assert.deepEqual(
  JSON.parse(storage.get(seam.PREF_KEY)),
  { homeWhale: false, openFolder: false, codeItalic: true, copyMenu: false, composerMenu: false },
);
seam.setPref('homeWhale', true);
assert.equal(htmlAttributes.has(seam.HIDE_WHALE_ATTR), false, 'turning it back on removes the mark');

// The code-italic switch uses the same attribute mechanism.
seam.setPref('codeItalic', false);
assert.equal(htmlAttributes.get(seam.UPRIGHT_CODE_ATTR), '', 'turning italic off marks <html>');
assert.match(
  css,
  /html\[data-parchment-upright-code\] body \[class\*="_block"\]/,
  'the upright rule is opt-in behind the attribute',
);
seam.setPref('codeItalic', true);
assert.equal(htmlAttributes.has(seam.UPRIGHT_CODE_ATTR), false, 'turning it back on removes the mark');

// A stored value survives a reload; a corrupt one falls back to defaults.
storage.set(seam.PREF_KEY, JSON.stringify({ homeWhale: false, openFolder: true, codeItalic: false }));
seam.loadPrefs(true);
assert.deepEqual(
  { ...seam.snapshotPrefs() },
  { homeWhale: false, openFolder: true, codeItalic: false, copyMenu: false, composerMenu: false },
  'stored preferences load',
);
storage.set(seam.PREF_KEY, 'not json');
seam.loadPrefs(true);
assert.deepEqual(
  { ...seam.snapshotPrefs() },
  { homeWhale: false, openFolder: true, codeItalic: false, copyMenu: false, composerMenu: false },
  'a corrupt value keeps the last good state',
);

// The two menu trials are independent; modified or consumed gestures stay native.
{
  const api = plugin.__parchment;
  const right = { isTrusted: true, cancelable: true, button: 2, pointerType: 'mouse' };
  assert.equal(api.composerGesture(right), false);
  api.setTrial(true);
  assert.equal(api.composerGesture(right), false);
  api.setTrial(false);
  api.setComposerTrial(true);
  assert.equal(api.trialSnapshot(), false);
  assert.equal(api.composerGesture(right), true);
  for (const change of [{ shiftKey: true }, { defaultPrevented: true }, { isTrusted: false },
    { button: 0 }, { pointerType: 'touch' }, { cancelable: false }]) {
    assert.equal(api.composerGesture({ ...right, ...change }), false);
  }
  const translate = k => dictionaries[0].dict.zh[k];
  const history = api.editItems(translate, new Set(), null, true);
  assert.deepEqual(history?.filter(row => row.disabled === false).map(row => row.id), ['undo', 'redo'],
    'Lexical handles history independently of browser command availability');
  assert.equal(api.editItems(translate, new Set()), null, 'all-disabled menu must yield to native editing');
  assert.ok(api.editItems(translate, new Set(['selectAll']))?.some(r => r.id === 'selectAll' && !r.disabled), 'blocked paste must not hide other commands');
  let reads = 0;
  const clipboard = { readText: async () => { reads++; return '第一段\n第二段'; } };
  const actions = api.editItems(translate, new Set(), clipboard);
  assert.ok(actions.some(r => r.id === 'paste' && !r.disabled));
  assert.equal(reads, 0, 'opening the menu must never read the clipboard');
  assert.equal(await api.pasteDraft(clipboard, () => false, () => assert.fail('stale target')), false);
  assert.equal(reads, 0);
  let valid = true;
  const pending = api.pasteDraft(clipboard, () => valid, () => assert.fail('selection moved'));
  valid = false;
  assert.equal(await pending, false);
  assert.equal(await api.pasteDraft(clipboard, () => true, text => text === '第一段\n第二段'), true);
  assert.ok(api.editItems(translate, new Set(['paste']))?.some(r => r.id === 'paste' && !r.disabled));
  const menu = api.editItems(translate, new Set(['copy', 'selectAll']));
  const rows = menu.filter(item => !item.type);
  assert.deepEqual(rows.map(r => r.label), ['撤销', '重做', '剪切', '复制', '粘贴', '全选']);
  assert.deepEqual(rows.map(r => r.shortcut.keys.join('')), ['Ctrl+Z','Ctrl+Y','Ctrl+X','Ctrl+C','Ctrl+V','Ctrl+A']);
  assert.deepEqual(rows.filter(r => !r.disabled).map(r => r.id), ['copy', 'selectAll']);
  assert.match(menu.at(-1).text, /Shift/);
  api.setComposerTrial(false);
  assert.equal(api.composerGesture(right), false);
}
// Settings and overlay registrations.
assert.deepEqual(
  registrations.map((entry) => [entry.options.name, entry.options.id, entry.options.order]),
  [
    ['settings.section', 'dsh-parchment-theme', 60],
    ['settings.section.icon', 'dsh-parchment-theme', 60],
    ['shell.overlay', 'parchment-selection-copy', 0],
    ['conversation.session.header.utilities', 'parchment-open-folder', -10],
  ],
  'settings, trial overlay and header shortcut register where expected',
);
assert.ok(
  registrations.every((entry) => typeof entry.component === 'function'),
  'every registration carries a render function',
);
assert.doesNotMatch(css, /dsh-parchment-codeItalic/, 'italic setting no longer follows the General font fold');
for (const [copyMenu, composerMenu] of [[true, false], [false, true], [true, true]]) {
  seam.setTrial(copyMenu);
  seam.setComposerTrial(composerMenu);
  const saved = storage.get(seam.PREF_KEY);
  seam.setTrial(false);
  seam.setComposerTrial(false);
  storage.set(seam.PREF_KEY, saved);
  seam.loadPrefs(true);
  assert.deepEqual(seam.snapshotPrefs(), { homeWhale: false, openFolder: true, codeItalic: false, copyMenu, composerMenu });
}
assert.deepEqual(seats, [['slots', 'locale']], 'the UI seats are requested lazily, not as hard inject edges');
assert.equal(dictionaries.length, 1, 'one dictionary registration');
const runtimeRow = registrations.find(r => r.options.name === 'settings.section');
assert.equal(runtimeRow.options.label(), '羊皮纸主题');
for (const lang of ['zh', 'en']) {
  const label = runtimeRow.component({ t: key => dictionaries[0].dict[lang][key] });
  assert.ok(label.includes(`v${JSON.parse(manifestBytes.toString('utf8')).version} · `));
  assert.match(label, /menu-r[1-9]\d*/);
  for (const key of ['setting.whale.title','setting.codeItalic.title','setting.folder.title','edit.title','copy.title','page.github']) {
    assert.ok(label.includes(dictionaries[0].dict[lang][key]), key);
  }
  assert.equal(label.match(/Shift/g)?.length, 1, 'one shared native menu hint');
  assert.doesNotMatch(label, /DSH 0\.2\.2|刷新后关闭|试验|Resets on refresh|\(trial\)/);
  console.log(lang, 'settings ok', label.match(/menu-r\d+/)[0]);
}
assert.ok(dictionaries[0].dict.zh['setting.whale.title'], 'the whale row has zh copy');
assert.ok(dictionaries[0].dict.en['setting.folder.desc'], 'the folder row has en copy');

console.log(`smoke ok: ${names.length} tokens, stylesheet ${installedCss.length} chars`);
