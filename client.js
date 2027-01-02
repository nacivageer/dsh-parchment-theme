/**
 * dsh-parchment-theme — Client half: 「羊皮纸」/「墨夜」token layer.
 *
 * The theme is NOT a registered ThemeDefinition. Registering one cannot be
 * selected from Settings (the Appearance row is a fixed light/dark/system cube
 * set), so the plugin stacks an override layer instead:
 * `ctx.theme.overrideTokens(source, { token: { light, dark } })`. The layer
 * composes per token over whatever the user picked, so `system` still follows
 * the OS scheme — light gives 羊皮纸, dark gives 墨夜 — and disabling the plugin
 * restores the shipped palette with no residue.
 *
 * Tokens are the `--dsw-alias-*` family declared on `body` by the ui-theme
 * stylesheets plus the few literal-hex surfaces, shadows, and menu fills that
 * design-platform.css does not route through an alias. Values are deliberately
 * picked at the same alpha / luminance step as the shipped palette: the theme
 * changes hue and type, not contrast weight.
 */

window.__ModuleLoader__.load({
  id: 'dsh-parchment-theme',
  factory(require) {
    const React = require('react');

    /** Layer identity; also what the Theme inspector shows as this layer's origin. */
    const SOURCE = 'dsh-parchment-theme';
    // Ship the stamp with the executing factory, never fetch it from disk or storage.
    // Increment the trial revision when changing either experimental menu.
    const RUNTIME_STAMP = 'v0.1.32 · menu-r5';
    function RuntimeVersion({ t }) {
      return h('div', { className: 'dsh-parchment-setting' },
        h('div', { className: 'dsh-parchment-settingDesc' }, t('runtime.label'), ' ', RUNTIME_STAMP));
    }

    /** 羊皮纸 — aged paper with warm-brown ink. */
    const LIGHT = {
      /* ---- surfaces: paper, raised sheets, nested wells, sidebar ---------- */
      '--dsw-alias-bg-base': '#c0b8a9',
      '--dsw-alias-bg-layer-1': '#c8c1b4',
      '--dsw-alias-bg-layer-2': '#bbb3a1',
      '--dsw-alias-bg-layer-3': '#b4ab97',
      '--dsw-alias-bg-overlay': '#b8b09e',
      '--dsw-alias-bg-module-platform': '#c1b9a8',
      '--dsw-alias-bg-multi-select': '#c3bbaa',
      '--dsw-alias-bg-document-preview': '#b5ac98',
      '--dsw-alias-label-document-preview': '#5b4c3a',
      '--dsw-alias-bg-document-selection': '#a9905a66',
      '--dsw-alias-bg-skeleton': '#3a2c1a0a',
      '--dsw-alias-bg-mask-drop': '#ccc7b9b3',
      '--dsw-specific-sidebar-fill': '#b9b19d',
      /* 0.2.2 routes generic cards (and every settings card) through their own
         aliases; the shipped values are neutral #fafafa, which reads as a white
         patch on paper. Keep the raised-sheet step the cards used before. */
      '--dsw-alias-card-fill': '#c8c1b4',
      '--dsw-alias-card-fill-hover': '#bbb3a1',
      '--dsw-alias-settings-card-fill': '#c8c1b4',

      /* ---- borders: same alphas as shipped, warm hue ---------------------- */
      /* l2/l3 are the structural hairlines — markdown table rules (th uses l3,
         td uses l2), the conversation header's bottom edge, turn separators.
         At the shipped 10% / 12% they vanished on paper, so light mode carries
         the panel's own depth; dark mode already reads and keeps its values.
         The base ink is a paper-near taupe at a higher alpha rather than the
         saturated #4a3b2a: the mixed colour on paper is the same, but the
         antialiased ramp runs through a lighter ink, so the hairline reads as a
         crease in the paper instead of a drawn line. */
      '--dsw-alias-border-l1': '#4a3b2a0a',
      '--dsw-alias-border-l2': '#6b5f5061',
      '--dsw-alias-border-l3': '#6b5f506b',
      '--dsw-alias-border-l4': '#4a3b2a29',
      '--dsw-alias-border-l2-darkmode-thin': '#4a3b2a1a',

      /* ---- type: ink-brown ranks ------------------------------------------ */
      '--dsw-alias-label-primary': '#2a2219',
      '--dsw-alias-label-secondary': '#5b4c3a',
      '--dsw-alias-label-tertiary': '#7b6a54',
      '--dsw-alias-label-caption': '#9c8b72',
      '--dsw-alias-label-dimmed': '#cfc3ac',
      '--dsw-alias-label-primary-dimmed': '#3a2f23',
      '--dsw-alias-label-primary-bluish': '#3a2f23',
      '--dsw-alias-label-primary-foreground': '#f4edde',
      '--dsw-alias-label-primary-inverted': '#fff9ee',
      '--dsw-alias-menu-icon': '#4a3b2a',
      '--dsw-alias-label-shimmer': '#3a2c1a4d',
      '--dsw-alias-label-deep-diving': '#4a6172',
      '--dsw-alias-label-deep-diving-shimmer': '#4a617233',
      '--dsw-alias-markdown-placeholder': '#c5bfb1',

      /* ---- brand and buttons: ink-brown primary, paper ghost --------------- */
      '--dsw-alias-brand-primary': '#3a2e20',
      '--dsw-alias-brand-text': '#3a2e20',
      '--dsw-alias-brand-primary-invert': '#f4edde',
      '--dsw-alias-button-primary-fill': '#3a2e20',
      '--dsw-alias-button-primary-hover': '#4e3e2a',
      '--dsw-alias-button-primary-dimmed': '#beb5a1',
      '--dsw-alias-button-contrast-fill': '#4a3b2a',
      '--dsw-alias-button-elevated-fill': '#c7c1b2',
      '--dsw-alias-button-floating-fill': '#c7c1b2',
      '--dsw-alias-button-floating-hover': '#bfb7a5',
      '--dsw-alias-button-ghost-active-fill': '#bbb2a0',
      '--dsw-alias-button-ghost-active-hover': '#b4aa96',
      '--dsw-alias-button-ghost-active-border': '#8c7a60',
      '--dsw-alias-button-info-fill': '#4a6172',
      '--dsw-alias-button-info-hover': '#5d7a8c',

      /* ---- interaction: warm hover rather than blue-grey ------------------- */
      '--dsw-alias-interactive-bg-hover': '#4a3b2a0f',
      '--dsw-alias-interactive-bg-active': '#4a3b2a1a',
      '--dsw-alias-interactive-bg-hover-solid': '#d4cbb7',
      '--dsw-alias-interactive-bg-hover-accent': '#4a61721f',
      '--dsw-alias-interactive-bg-hover-danger': '#a33c310d',

      /* ---- semantic states: muted like pigment on paper -------------------- */
      '--dsw-alias-state-business-primary': '#4a6172',
      '--dsw-alias-state-business-tertiary': '#dde3e2',
      '--dsw-alias-state-success-primary': '#4c7a5a',
      '--dsw-alias-state-success-secondary': '#6c9a78',
      '--dsw-alias-state-success-tertiary': '#e3ebdd',
      '--dsw-alias-state-error-primary': '#a33c31',
      '--dsw-alias-state-error-secondary': '#c06a5c',
      '--dsw-alias-state-warn-primary': '#a9772b',
      '--dsw-alias-state-warn-secondary': '#c39a54',
      '--dsw-alias-state-warn-tertiary': '#f0e4c9',
      '--dsw-alias-state-warn-label': '#8f6320',
      '--dsw-alias-state-idle-primary': '#c9bca2',
      '--dsw-alias-state-done-primary': '#6b5b8a',

      /* ---- markdown, code, diffs ------------------------------------------ */
      '--dsw-alias-markdown-code-block': '#d2ccc2',
      '--dsw-alias-markdown-code-block-banner': '#c8c1b5',
      '--dsw-alias-markdown-inline-code': '#b9b09c',
      '--dsw-alias-markdown-citation': '#c1b8a7',
      '--dsw-alias-markdown-tag': '#b9b09c',
      '--dsw-alias-markdown-code-segment-selected': '#c7c1b2',
      '--dsw-alias-markdown-code-segment-unselected': '#c0b8a9',
      '--dsw-alias-link': '#4a6172',
      /* The chat turn-trigger banner (自动化任务 / 收到执行请求) borrows the changed-
         files card's sheet rather than a beige that sat within three levels of
         the paper, so a scheduled turn reads as the same raised card. Hovering
         used to replace that sheet with a 6% ink wash, which read as a dark drop
         over the expanded body; it now lifts one step to the paper-white chip so
         the notice stays legible while the pointer is over it. */
      '--dsw-alias-turn-trigger-bg': '#d2ccc2',
      '--dsw-alias-turn-trigger-bg-hover': '#e4e1db',
      '--dsw-alias-code-diff-added': '#4c7a5a14',
      '--dsw-alias-code-diff-deleted': '#a33c3114',
      /* Diff fills were matched to the mockup at #babda4 / #c1c3ae, but at body
         size the tint blended with the serif strokes into one coloured block;
         both rows now sit a step lighter than the mockup so the dark ink stays
         separable. The markers keep their hue but go darker to stay legible on
         the lighter fill. */
      '--dsw-alias-file-diff-added-bg': '#c2c6b1',
      '--dsw-alias-file-diff-added-gutter': '#cacdbb',
      '--dsw-alias-file-diff-deleted-bg': '#d9b9af',
      '--dsw-alias-file-diff-deleted-gutter': '#e0c7bc',

      /* ---- composer, bubbles, menus, sidebar-nav -------------------------- */
      '--dsw-specific-bubble': '#b8a987',
      '--dsw-specific-bubble-highlight': '#b1a07a',
      '--dsw-specific-input-major': '#c7c1b2',
      '--dsw-specific-login-input': '#c5bfb1',
      '--dsw-specific-menu': '#c8c1b2f0',
      '--dsw-menu-surface-fill': '#c8c1b2f0',
      '--dsw-alias-menu-group-header-fill': '#d4cdbff0',
      '--dsw-specific-sidebar-nav-item-active': '#beb5a2',
      '--dsw-specific-sidebar-nav-item-active-accent': '#b8ac91',
      '--dsw-specific-selector': '#c1baab',
      '--dsw-specific-tip': '#c5bfb1',

      /* ---- tooltip, toast, switch, scrollbar ------------------------------ */
      '--dsw-alias-tooltip-bg': '#3a2f23',
      '--dsw-alias-toast-bg': '#3a2f23',
      '--dsw-alias-toast-label': '#f4edde',
      '--dsw-alias-switch-thumb': '#fff9ee',
      '--dsw-alias-scrollbar-bg-l1': '#b1a791',
      '--dsw-alias-scrollbar-bg-l2': '#b1a791',
      '--dsw-alias-scrollbar-hover-l1': '#a49982',
      '--dsw-alias-scrollbar-hover-l2': '#a49982',

      /* ---- welcome-screen illustration ------------------------------------ */
      '--dsw-alias-illustration-background': '#c3bbaa',
      '--dsw-alias-illustration-surface': '#c0b8a9',
      '--dsw-alias-illustration-backing': '#afa48e',
      '--dsw-alias-illustration-detail': '#afa48e',
      '--dsw-alias-illustration-inset': '#c0b8a9',
      '--dsw-alias-illustration-shadow': '#c0b8a9',

      /* ---- elevation: warm-brown shadow instead of neutral black ---------- */
      '--dsw-shadow-lv1': '0 2px 4px 0 #3a2c1a0d',
      '--dsw-shadow-lv1-blur': '0 4px 12px 0 #3a2c1a05',
      '--dsw-shadow-lv2': '0 4px 12px 0 #3a2c1a05, 0 2px 8px 0 #3a2c1a0a',
      '--dsw-shadow-lv3': '0 0 1px 0 #3a2c1a33, 0 0 4px 0 #3a2c1a05, 0 12px 32px 0 #3a2c1a14',
    };

    /**
     * 墨夜 — the same paper at night: warm dark brown with pale ink type.
     * Lifted one step from the first pass (`#1b1611` base read as plain black)
     * and spread across 14 luminance steps, so raised surfaces separate from
     * the sheet instead of melting into it.
     */
    const DARK = {
      /* surfaces: sheet, then three visibly raised steps, then the sidebar desk */
      '--dsw-alias-bg-base': '#221d18',
      '--dsw-alias-bg-layer-1': '#29241e',
      '--dsw-alias-bg-layer-2': '#302a23',
      '--dsw-alias-bg-layer-3': '#373129',
      '--dsw-alias-bg-overlay': '#363029',
      '--dsw-alias-bg-module-platform': '#332d26',
      '--dsw-alias-bg-multi-select': '#302a23',
      '--dsw-alias-bg-document-preview': '#221d18',
      '--dsw-alias-label-document-preview': '#bcb1a0',
      '--dsw-alias-bg-document-selection': '#b6a37a4d',
      '--dsw-alias-bg-skeleton': '#e2dacc1a',
      '--dsw-alias-bg-mask-drop': '#302a23b3',
      '--dsw-specific-sidebar-fill': '#1c1813',
      /* Same two card aliases in 墨夜: the shipped #212123 is a cool black that
         separates from the brown sheet as grey; keep it on the warm raised step. */
      '--dsw-alias-card-fill': '#302a23',
      '--dsw-alias-card-fill-hover': '#373129',
      '--dsw-alias-settings-card-fill': '#302a23',

      '--dsw-alias-border-l1': '#e2dacc14',
      '--dsw-alias-border-l2': '#e2dacc26',
      '--dsw-alias-border-l3': '#e2dacc30',
      '--dsw-alias-border-l4': '#e2dacc45',
      '--dsw-alias-border-l2-darkmode-thin': '#e2dacc14',

      /* type: pale ink on the sheet */
      '--dsw-alias-label-primary': '#e6dfd1',
      '--dsw-alias-label-secondary': '#bcb1a0',
      '--dsw-alias-label-tertiary': '#998f81',
      '--dsw-alias-label-caption': '#817568',
      '--dsw-alias-label-dimmed': '#413930',
      '--dsw-alias-label-primary-dimmed': '#efeade',
      '--dsw-alias-label-primary-bluish': '#efeade',
      '--dsw-alias-label-primary-foreground': '#221d18',
      '--dsw-alias-label-primary-inverted': '#302a23',
      '--dsw-alias-menu-icon': '#efeade',
      '--dsw-alias-label-shimmer': '#f0ece280',
      '--dsw-alias-label-deep-diving': '#beaa87',
      '--dsw-alias-label-deep-diving-shimmer': '#beaa8759',
      '--dsw-alias-markdown-placeholder': '#332d26',

      '--dsw-alias-brand-primary': '#e6dece',
      '--dsw-alias-brand-text': '#e6dece',
      '--dsw-alias-brand-primary-invert': '#221d18',
      '--dsw-alias-button-primary-fill': '#e6dece',
      '--dsw-alias-button-primary-hover': '#f2ede1',
      '--dsw-alias-button-primary-dimmed': '#413930',
      '--dsw-alias-button-contrast-fill': '#e6dfd1',
      '--dsw-alias-button-elevated-fill': '#332d26',
      '--dsw-alias-button-floating-fill': '#302a23',
      '--dsw-alias-button-floating-hover': '#373129',
      '--dsw-alias-button-ghost-active-fill': '#373129',
      '--dsw-alias-button-ghost-active-hover': '#403930',
      '--dsw-alias-button-ghost-active-border': '#948978',
      '--dsw-alias-button-info-fill': '#a58b68',
      '--dsw-alias-button-info-hover': '#b69c76',

      '--dsw-alias-interactive-bg-hover': '#e2dacc1a',
      '--dsw-alias-interactive-bg-active': '#e2dacc2e',
      '--dsw-alias-interactive-bg-hover-solid': '#373129',
      '--dsw-alias-interactive-bg-hover-accent': '#a58b6840',
      '--dsw-alias-interactive-bg-hover-danger': '#b67d7226',

      '--dsw-alias-state-business-primary': '#c4ae88',
      '--dsw-alias-state-business-tertiary': '#40372b',
      '--dsw-alias-state-success-primary': '#9da383',
      '--dsw-alias-state-success-secondary': '#b0b698',
      '--dsw-alias-state-success-tertiary': '#313427',
      '--dsw-alias-state-error-primary': '#d07d6b',
      '--dsw-alias-state-error-secondary': '#e09a8b',
      '--dsw-alias-state-warn-primary': '#d3aa68',
      '--dsw-alias-state-warn-secondary': '#e0c088',
      '--dsw-alias-state-warn-tertiary': '#40331f',
      '--dsw-alias-state-warn-label': '#d3aa68',
      '--dsw-alias-state-idle-primary': '#75684f',
      '--dsw-alias-state-done-primary': '#a695c2',

      '--dsw-alias-markdown-code-block': '#332c24',
      '--dsw-alias-markdown-code-block-banner': '#3a322a',
      '--dsw-alias-markdown-inline-code': '#2a241d',
      '--dsw-alias-markdown-citation': '#2a241d',
      '--dsw-alias-markdown-tag': '#302a23',
      '--dsw-alias-markdown-code-segment-selected': '#332d26',
      '--dsw-alias-markdown-code-segment-unselected': '#28231d',
      '--dsw-alias-link': '#a3b4bf',
      '--dsw-alias-turn-trigger-bg': '#332c24',
      '--dsw-alias-turn-trigger-bg-hover': '#3b342b',
      '--dsw-alias-code-diff-added': '#8ab9971f',
      '--dsw-alias-code-diff-deleted': '#d07d6b1f',
      '--dsw-alias-file-diff-added-bg': '#243028',
      '--dsw-alias-file-diff-added-gutter': '#1d2620',
      '--dsw-alias-file-diff-deleted-bg': '#3a2822',
      '--dsw-alias-file-diff-deleted-gutter': '#2c1f1a',

      '--dsw-specific-bubble': '#332d26',
      '--dsw-specific-bubble-highlight': '#3d362e',
      '--dsw-specific-input-major': '#302a23',
      '--dsw-specific-login-input': '#29241e',
      '--dsw-specific-menu': '#312b24f0',
      '--dsw-menu-surface-fill': '#312b24f0',
      '--dsw-alias-menu-group-header-fill': '#352f28f0',
      '--dsw-specific-sidebar-nav-item-active': '#332d26',
      '--dsw-specific-sidebar-nav-item-active-accent': '#413930',
      '--dsw-specific-selector': '#332d26',
      '--dsw-specific-tip': '#302a23',

      '--dsw-alias-tooltip-bg': '#5a4d3e',
      '--dsw-alias-toast-bg': '#39322a',
      '--dsw-alias-toast-label': '#f0ece2',
      '--dsw-alias-switch-thumb': '#948978',
      '--dsw-alias-scrollbar-bg-l1': '#413930',
      '--dsw-alias-scrollbar-bg-l2': '#413930',
      '--dsw-alias-scrollbar-hover-l1': '#4e4536',
      '--dsw-alias-scrollbar-hover-l2': '#4e4536',

      '--dsw-alias-illustration-background': '#29241e',
      '--dsw-alias-illustration-surface': '#332d26',
      '--dsw-alias-illustration-backing': '#413930',
      '--dsw-alias-illustration-detail': '#4e4536',
      '--dsw-alias-illustration-inset': '#302a23',
      '--dsw-alias-illustration-shadow': '#302a23',

      '--dsw-shadow-lv1': '0 2px 4px 0 #120c0666',
      '--dsw-shadow-lv1-blur': '0 4px 12px 0 #120c0640',
      '--dsw-shadow-lv2': '0 4px 12px 0 #120c0640, 0 2px 8px 0 #120c0666',
      '--dsw-shadow-lv3': '0 0 1px 0 #120c06aa, 0 0 4px 0 #120c0640, 0 12px 32px 0 #120c0680',
    };

    /**
     * Content text and the text font, shared by both palettes.
     *
     * The presenter writes `--dsh-content-font-size` and `--dsh-code-font-size`
     * from the Settings steppers, and gradient-shadow-text.css derives every
     * markdown step from them with `calc(var(--dsh-content-font-size, 14px) -
     * 14px)`. Writing those two here scales headings, body, tables, bubbles and
     * code as one ladder; `--dsh-terminal-font-size` does the same for the
     * sidebar terminal.
     *
     * Interface chrome is NOT handled here: the sidebar root carries a literal
     * `font-size: 14px`, so token overrides reach only the parts that happen to
     * read `--dsw-font-*`, and growing chrome that way produced mixed sizes in
     * one view. Chrome is therefore sized component by component, with the sidebar
 * root's literal `font-size` as the lever every label inside it inherits.
     *
     * The font stack is `var(--dsh-font-family-text, "思源宋体 CN Medium"), …` so a
     * list chosen in Settings → General still wins. The theme's body face is
     * 思源宋体 CN Medium (a real medium weight); the session title uses the
     * 寒蝉活宋体_復 Bold family in STYLE_CSS, so no synthetic bold is involved.
     */
    const TYPE = {
      /* The three --dsh-*-font-size variables belong to Settings → 字号大小
         (ui-theme writes them from FONT_SIZE_SPECS: text 10–22, code 10–16,
         terminal). Overriding them here pinned the transcript at 18px and made
         that control a dead knob that still displayed 14 — the theme rendered
         one size while Settings reported another. Left unset, the user's value
         wins and the derived deltas (--dsh-content-font-delta et al.) follow it.
         Recommended: text 17, code 13, terminal 15 (what the theme used to pin). */
      '--dsw-font-family':
        'var(--dsh-font-family-text, "思源宋体 CN Medium"), "思源宋体 CN Medium", "思源宋体 CN", "Source Han Serif CN", "Noto Serif SC", "Songti SC", "SimSun", serif',
    };

    /**
     * The stylesheet carries what a token layer cannot express: chrome sized by
     * component (sidebar, workspace rows, settings panel, account popup), the
     * grain overlay, and the few private fills that do not read alias tokens.
     */
    /**
     * Global scaling was tried twice and dropped. `zoom` on `html` leaves
     * `window.innerHeight` unscaled, so a popover that decides its flip from the
     * viewport (the account menu at the bottom-left) believes there is room below
     * and drops off the window. Putting the zoom on the app frame instead left the
     * frame at 90.9% of the window instead of filling it. So chrome is sized
     * component by component, starting from the sidebar root's literal
     * `font-size`, which every label inside it inherits.
     */
    /**
     * Grain, drawn by the browser instead of shipped as an image: two SVG
     * fractal-noise tiles (fine pulp grain + slow blotches) over the whole frame.
     * `soft-light` modulates light and shade around the mid-grey, so the paper
     * keeps its measured colour instead of darkening under a multiply layer.
     */
    /* One cover-sized tile, no repeat, so no seam can exist at any window size.
       The noise is finer (0.9) than a fixed-frequency tile would be, because the
       cover fill stretches it on large displays; the component transfer pulls the
       mean below mid-grey so `overlay`/`hard-light` land slightly darker than the
       bare paper instead of neutral. */
    const GRAIN_FINE =
      "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='2048' height='2048'%3E%3Cfilter id='f'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3CfeComponentTransfer%3E%3CfeFuncR type='linear' slope='1' intercept='-0.07'/%3E%3CfeFuncG type='linear' slope='1' intercept='-0.07'/%3E%3CfeFuncB type='linear' slope='1' intercept='-0.07'/%3E%3C/feComponentTransfer%3E%3C/filter%3E%3Crect width='2048' height='2048' filter='url(%23f)' opacity='0.85'/%3E%3C/svg%3E\")";
    const GRAIN_BLOTCH =
      "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='2048' height='2048'%3E%3Cfilter id='b'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.0078125' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3CfeComponentTransfer%3E%3CfeFuncR type='linear' slope='1' intercept='-0.04'/%3E%3CfeFuncG type='linear' slope='1' intercept='-0.04'/%3E%3CfeFuncB type='linear' slope='1' intercept='-0.04'/%3E%3C/feComponentTransfer%3E%3C/filter%3E%3Crect width='2048' height='2048' filter='url(%23b)' opacity='0.45'/%3E%3C/svg%3E\")";
    // Unlettered stamp frame and alpha grain; embedded like the seal for offline use.
    const UPDATE_FRAME = `url("data:image/webp;base64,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")`;
    const UPDATE_GRAIN = `url("data:image/webp;base64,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")`;
    /* The account avatar seal is the user's own artwork (assets/wax-seal.png),
       embedded as a PNG data URI so the bundle stays a single file. */
    const WAX_SEAL = `url("data:image/png;base64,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")`;
    /* New-session glyph artwork (assets/quill-icon.png), embedded as a PNG data
       URI and painted through a CSS mask so it takes the button's own ink colour
       in either palette. */
    const QUILL = `url("data:image/png;base64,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")`;

    /* 加载更早 glyph (assets/hourglass-icon.png): same mask trick as the quill, so
       the hourglass takes the button's ink colour in either palette. */
    const HOURGLASS = `url("data:image/png;base64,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")`;

    const sessionSlot = ':is([class*="_sessionRow"],[class*="_searchResultRow"]) [class$="_slot"]';
    const statusGlyph = (state, path, stroke) => `body ${sessionSlot}>[class$="_dot"][data-state="${state}"]::after{
  inset:50% auto auto 50%;transform:translate(-50%,-50%);width:14px;height:14px;border-radius:0;
  background:var(--parchment-${state});
  mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='black' stroke-width='${stroke}' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='${path}'/%3E%3C/svg%3E") center/contain no-repeat;
}`;
    // Rows and the portalled hover card share StateDot, but so do unrelated loaders.
    const sessionSpinner = `:is(${sessionSlot},[class$="_hoverContent"]>[class$="_hoverStatus"])>[class$="_spinner"][data-state="ongoing"]`;
    // The account row swaps the update button for a reconnect button or a
    // non-interactive recovery notice. Leave other ConnectionIndicators alone.
    const connection = '.AnXs9G_triggerRow>:is(button[data-phase="connecting"],button[data-phase="disconnected"],div[role="status"])[class*="_indicator"]';
    const stamp = `:is(button.VUhOWa_indicator,:where(${connection}))`;
    const reconnectSpinner = `${connection}[data-phase="connecting"]>[class$="_icon"]>[data-state="ongoing"]`;
    const busyHourglass = `:is(.VUhOWa_indicator .VUhOWa_icon:has(.VUhOWa_spinner),${sessionSpinner},${reconnectSpinner})`;
    // A full revolution avoids a 180° reset racing the sand's painted frame.
    // Hold the sand in the same bulb across each turn; drain in reverse local
    // coordinates for the second half. The two ends of the loop are identical.
    const invertSand = points => [5,4,3,2,1,0,7,6].map(i => [points[i][0], 100 - points[i][1]]);
    const sandShape = points => `polygon(${points.map(([x,y]) => `${x}% ${y}%`).join(',')})`;
    const fullBulb = [[33,20],[67,20],[50,45],[50,55],[50,55],[50,55],[50,55],[50,45]];
    const lowerFull = invertSand(fullBulb);
    const drain = [
      [0, fullBulb],
      [6, [[34,22],[66,22],[53,45],[53,78],[55,80],[45,80],[47,78],[47,45]]],
      [18, [[38,27],[62,27],[53,45],[53,66],[62,80],[38,80],[47,66],[47,45]]],
      [28, [[44,36],[56,36],[53,45],[53,58],[66,80],[34,80],[47,58],[47,45]]],
      [32, lowerFull],
    ];
    const sandFrames = [
      ...drain.map(([time, points]) => `${time}%{clip-path:${sandShape(points)}}`),
      `36%{clip-path:${sandShape(lowerFull)}}`,
      ...drain.map(([time, points]) => `${time + 50}%{clip-path:${sandShape(invertSand(points))}}`),
      `86%{clip-path:${sandShape(fullBulb)}}`,
      `100%{clip-path:${sandShape(fullBulb)}}`,
    ].join('\n');
    // CSS Modules changed prefixes in both 0.4.1 alphas. Alias exact class
    // selectors in place so :not(), :has() and the cascade keep their meaning.
    const moduleAliases = {
      VUhOWa: 'DOUpOa', AnXs9G: 'VOzbGW', wtg9ga: 'hHd-Xa',
      V4vHZW: 'EvIC1a', U4oBDW: 'CFlEEG', GRgSLq: 'uV2eYG',
    };
    // A repeatable dry brush, generated once. Stagger the bristles instead of
    // cutting regular gaps across the entire stroke. No layout reads or timers.
    function workspaceWash(ink) {
      let seed = 763;
      const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
      const paths = [];
      for (let i = 0; i < 245; i++) {
        const edge = i < 110;
        const y = i < 55 ? rand() * 1.3 : edge ? 32 - rand() * 2.2 : 2 + rand() * 28;
        const x = Math.round(rand() * 420 - 80);
        const length = Math.round(16 + rand() ** 2 * (edge ? 185 : 132));
        const opacity = rand() * (edge ? .25 : .075);
        paths.push(`<path opacity="${opacity.toFixed(3)}" d="M${x} ${y.toFixed(1)}l${length} ${(rand() - .5).toFixed(1)}"/>`);
      }
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 32" preserveAspectRatio="none" stroke="${ink}" stroke-width=".55">${paths.join('')}</svg>`;
      return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
    }
    const workspaceBar = '[data-sidebar-workspace-header]:has(>[class*="_searchSlot"])';
    const STYLE_CSS = `
body [class*="wtg9ga_root"]{font-size:17px}
body [class*="wtg9ga_panelTitle"]{font-size:18px;font-family:"寒蝉活宋体_復","寒蝉活宋体_復 Bold",serif;font-weight:500}
body [class*="wtg9ga_newSessionLabel"]{font-size:20px;line-height:1;font-family:"寒蝉活宋体_復",serif;font-weight:400}
body [class*="wtg9ga_newSessionContent"]{display:flex;align-items:center;line-height:1}
/* Keep the host's compact navigation density. The label and quill only
   belong to the button, not its row or the collapsed sidebar wrapper. */
body .wtg9ga_newSession{position:relative;display:flex;align-items:center;justify-content:center}
body .wtg9ga_root:not(.wtg9ga_collapsed) .wtg9ga_panelList{gap:0;margin-bottom:4px}
body .wtg9ga_root:not(.wtg9ga_collapsed) .GAkraW_root{--workspace-toolbar-height:32px}
body [class*="wtg9ga_newSessionShortcut"]{position:absolute;right:12px;top:50%;transform:translateY(-50%)}
body [class*="wtg9ga_newSessionLabelMask"]{display:flex;align-items:center;justify-content:center;height:auto;flex:none}
body [class*="wtg9ga_newSessionContent"]{align-items:center;height:auto}
[class*="wtg9ga_newSession"] svg{width:20px !important;height:20px !important;position:relative;top:-1px}
/* The shipped 新会话 glyph is a ⊕ icon in three places (sidebar button, wide
   sidebar, workspace row). Swap it for the user's quill drawing: hide the svg and
   paint the parent with the PNG as a mask, so the shape takes currentColor and
   stays dark ink on paper / pale ink at night. The mask value lives in a custom
   property so the data URI is carried once instead of four times. */
body{--dsh-quill-mask:${QUILL};--dsh-hourglass-mask:${HOURGLASS}}
body [class*="wtg9ga_newSessionContent"]>svg{display:none}
body [class*="wtg9ga_newSessionContent"]::before{content:"";display:block;flex:none;width:15px;height:22px;background-color:currentColor;-webkit-mask:var(--dsh-quill-mask) center/contain no-repeat;mask:var(--dsh-quill-mask) center/contain no-repeat}
body [class*="_projectRow"] [class*="_rowActions"] button:not([data-context-menu-trigger]) svg{display:none}
body [class*="_projectRow"] [class*="_rowActions"] button:not([data-context-menu-trigger])::before{content:"";display:inline-block;vertical-align:middle;width:13px;height:19px;background-color:currentColor;-webkit-mask:var(--dsh-quill-mask) center/contain no-repeat;mask:var(--dsh-quill-mask) center/contain no-repeat}
body::after{content:"";position:fixed;inset:0;pointer-events:none;z-index:2147483646;background-image:${GRAIN_FINE},${GRAIN_BLOTCH};background-size:cover,cover;background-repeat:no-repeat,no-repeat;mix-blend-mode:overlay;opacity:.92}
body[data-ds-dark-theme]::after{mix-blend-mode:hard-light;opacity:.2}
/* Diff rows in 羊皮纸: at body size the vivid marker (#01a241) plus thin serif
   strokes on the olive fill read as a green wash. Deepen both the marker and
   the row ink so the +/numbers stay green but legible; 墨夜 is unchanged. */
body:not([data-ds-dark-theme]){--dsw-alias-file-diff-added-marker:#2f6b3a;--dsw-alias-file-diff-deleted-marker:#8e2420}
body:not([data-ds-dark-theme]) [class*="0cITKW_text"]{color:#17110b}
/* Code fences: the shipped fill sat almost on the paper; use the raised card
   surface and a visible 1px frame in both palettes. The fence is keyed by its
   banner attribute rather than the CSS-module hash: only the fenced block
   carries [data-code-block-banner]. 0.2.3 renamed the app's CSS-module classes
   from _block_<hash>_<line> to <hash>_block; the local-name match is written
   without the trailing underscore so both spellings find the same block. */
body:not([data-ds-dark-theme]) [class*="_block"]:has([data-code-block-banner]){border:1px solid #9d8f79;box-sizing:border-box}
body[data-ds-dark-theme] [class*="_block"]:has([data-code-block-banner]){border:1px solid #665646;box-sizing:border-box}
/* Code fences use the user's serif pairing: 猫啃网故障宋 for the banner,
   寒蝉活宋体_復 for the body. Sizes are picked for the DSH scale (not PS pt).
   The banner wrapper carries the attribute, but its infostring/language/title
   children set their own code font, so style them through the attribute too;
   the old per-hash aliases no longer match 0.2.3. */
body [data-code-block-banner],
body [data-code-block-banner] [class*="infostring"],
body [data-code-block-banner] [class*="language"],
body [data-code-block-banner] [class*="title"]{font-family:"猫啃网故障宋","MaokenGlitchSerif","Maoken Glitch Serif","寒蝉活宋体_復",serif;font-size:20px;line-height:28px;font-weight:400;font-style:italic;letter-spacing:.02em}
body [class*="_block"]:has([data-code-block-banner]) :where(pre){font-family:var(--dsh-font-family-code, "寒蝉活宋体_復"),"寒蝉活宋体_復","思源宋体 CN",serif;font-size:16px;line-height:1.8;font-style:italic}
body [class*="_block"]:has([data-code-block-banner]) :where(pre) code{font:inherit}
/* Settings → 代码块斜体. The attribute is only written while the switch is off,
   so italic stays the shipped look and upright is the opt-out. */
html[data-parchment-upright-code] body [class*="_block"]:has([data-code-block-banner]) :where(pre){font-style:normal}
/* Leave both row heights to the host (32px); keep the larger type. */
[class*="_projectRow"]{background:#b1a791;border-radius:8px}
[class*="_projectRow"]:hover{background:#aaa18a}
[class*="_projectRow"] [class*="_title"]{font-size:18px;line-height:26px;font-family:"思源宋体 CN SemiBold","思源宋体 CN Medium",serif;font-weight:600}
[class*="_sessionRow"] [class*="_title"]{font-size:16px;line-height:24px}
body [class*="_sessionRow"] [class*="_time"]{font-size:13px;line-height:20px}
body[data-ds-dark-theme] [class*="_projectRow"]{background:#29231c}
body[data-ds-dark-theme] [class*="_projectRow"]:hover{background:#322b23}
/* One stationary paper strip for both the title and search. */
body [data-sidebar-workspace-header]{
  background:${workspaceWash('#344e59')} center / 100% 100% no-repeat;
  background-color:#8e979b66;color:#26333a;border-radius:0;
  --dsw-alias-label-secondary:#26333a;--dsw-alias-label-tertiary:#33424a;font-weight:600;font-family:"思源宋体 CN SemiBold","Parchment Song","思源宋体 CN",serif;letter-spacing:.04em
}
body[data-ds-dark-theme] [data-sidebar-workspace-header]{
  background-image:${workspaceWash('#e7c17b')};
  background-color:#5b4a2a66;color:#e7c17b;--dsw-alias-label-primary:#e7c17b;--dsw-alias-label-secondary:#e7c17b;--dsw-alias-label-tertiary:#e7c17b;--dsw-alias-menu-icon:#e7c17b
}
/* Override the host's -4px closed margin and horizontal flex transitions.
   Keep the hidden title/actions in flow, overlay only the expanded search. */
body ${workspaceBar}{
  position:relative;margin-right:0!important;padding-inline:var(--dsh-sidebar-row-padding,12px) 1px!important;
  gap:4px!important;transition:none!important
}
body ${workspaceBar}>[class*="_sectionLabel"]{text-overflow:ellipsis;max-width:45%;margin-right:0}
body ${workspaceBar}>[class*="_headerActionsHidden"]:not([class*="_headerActionList"]){max-width:60px}
body ${workspaceBar}>:is([class*="_sectionLabel"],[class*="_headerActions"]){
  transform:none;transition:opacity 80ms ease 70ms,transform 100ms ease-out 60ms,visibility 0s 60ms
}
body ${workspaceBar}>:is([class*="_sectionLabelHidden"],[class*="_headerActionsHidden"]){
  transform:translateY(3px);pointer-events:none;transition:opacity 65ms ease-out,transform 75ms ease-out,visibility 0s 75ms
}
body ${workspaceBar}>[class*="_searchSlot"],body ${workspaceBar} [class$="_searchInput"],body ${workspaceBar} [class*="_search"]:has(>[aria-expanded]){transition:none}
body ${workspaceBar}>[class*="_searchSlotExpanded"]{max-width:28px}
body ${workspaceBar} [class*="_searchExpanded"]{border:0;border-radius:0;background:transparent;height:100%;position:absolute;inset:0 4px;width:auto;z-index:1}
body ${workspaceBar} [class$="_searchInput"]{color:inherit;background:transparent}
@media (prefers-reduced-motion:no-preference){
  @keyframes parchment-search-drop{from{opacity:0;transform:translateY(-7px)}to{opacity:1;transform:none}}
  body ${workspaceBar} [class*="_searchExpanded"]{animation:parchment-search-drop 105ms ease-out 55ms backwards}
  body ${workspaceBar} [class*="_searchExpanded"] [class$="_searchInput"]{animation:parchment-search-drop 75ms ease-out 85ms backwards}
  /* The same search button moves between slots. Hide it during the jump
     back to the toolbar, then reveal it alongside the other controls. */
  @keyframes parchment-search-return{from{opacity:0;transform:translateY(3px)}to{opacity:1;transform:none}}
  body ${workspaceBar}>[class*="_searchSlot"]:not([class*="_searchSlotExpanded"]) [class$="_searchButton"]{animation:parchment-search-return 90ms ease-out 65ms backwards}
}
@media (prefers-reduced-motion:reduce){
  body ${workspaceBar}>:is([class*="_sectionLabel"],[class*="_headerActions"]){transition:none;transform:none}
}
body [class*="p2k40q_hero"]{color:#a7987f}
body[data-ds-dark-theme] [class*="p2k40q_hero"]{color:#6a5b46}
/* New-session hero: the headline takes the display face used by section
   titles, and the preview badge borrows the 工作区 bar's surface and ink. */
body [class*="WOwLGG_headline"]{font-family:"寒蝉活宋体_復","寒蝉活宋体_復 Bold",serif}
body [class*="WOwLGG_previewBadge"]{background:#8e979b;color:#26333a;border-color:#77848a;font-family:var(--ds-font-family-code)}
body[data-ds-dark-theme] [class*="WOwLGG_previewBadge"]{background:#5b4a2a;color:#e7c17b;border-color:#6d5834}
body [class*="an3WzG_crumb"]{max-width:420px}
body [class*="an3WzG_crumbCurrent"]{font-size:21px;line-height:32px;font-weight:600;font-family:"寒蝉活宋体_復 Bold","寒蝉活宋体_復",serif}
body [class*="dscfja_label"]{font-size:15px;height:26px;line-height:26px;max-width:220px}
body [class*="m2hUqa_seat"]{font-size:17px;line-height:24px}
body [class*="m2hUqa_seatLabel"]{font-size:17px;line-height:24px}
/* The preset dropdown's option names were 13px next to a 17px seat; they and
   their descriptions go one step up, and the description leaves the caption
   grey for the secondary ink so it stays readable. */
body [class*="m2hUqa_itemName"]{font-size:18px;line-height:26px}
body [class*="m2hUqa_itemDesc"]{font-size:14px;line-height:20px;color:var(--dsw-alias-label-secondary)}
/* New-session toolbar: the workspace picker, preset chip, permission trigger
   and model picker share one rank, one step above the old 15px preset chip. */
body [class*="_86kJGG_trigger"],
body [class*="_86kJGG_triggerLabel"],
body [class*="WOwLGG_workspace"],
body [class*="WOwLGG_workspaceLabel"]{font-size:17px;line-height:24px}
/* Two semantic accents, per the reference images: only the creator preset name
   (chip, menu row, session-header label) and only the full-access permission
   carry a colour of their own; every other label keeps the theme ink, and the
   chevrons stay neutral. CSS cannot match text, so the Client half marks the
   matching elements with data-dsh-accent (see paintAccents below). */
body{--dsh-creator-ink:#386b9a;--dsh-full-access-ink:#a85418}
body[data-ds-dark-theme]{--dsh-creator-ink:#e7c15c;--dsh-full-access-ink:#df8f3f}
body [data-dsh-accent="creator"] [class*="m2hUqa_seatIcon"],
body [data-dsh-accent="creator"] [class*="m2hUqa_seatLabel"],
body [class*="m2hUqa_itemName"][data-dsh-accent="creator"],
body [class*="dscfja_label"][data-dsh-accent="creator"]{color:var(--dsh-creator-ink)}
body [class*="dscfja_label"][data-dsh-accent="creator"] [class*="dscfja_icon"]{opacity:1}
body [class*="_86kJGG_trigger"][data-dsh-accent="full-access"]{color:var(--dsh-full-access-ink)}
body [role="menuitem"][data-dsh-accent="full-access"] [class*="_itemIcon"],
body [role="menuitem"][data-dsh-accent="full-access"] [class*="_itemLabel"],
body [role="menuitem"][data-dsh-accent="full-access"] [class*="_check"]{color:var(--dsh-full-access-ink)}
body [role="menuitem"][data-dsh-accent="creator"] [class*="_check"]{color:var(--dsh-creator-ink)}
/* 退出登录 is a plain menu row, not the shipped danger row: give it the same
   red as 删除工作区 (the primitives danger ink). */
body [role="menuitem"][data-dsh-accent="danger"],
body [role="menuitem"][data-dsh-accent="danger"] [class*="_itemIcon"],
body [role="menuitem"][data-dsh-accent="danger"] [class*="_itemLabel"]{color:var(--dsw-alias-state-error-primary)}
/* The market card's ⋯ menu holds a single row (屏蔽). The menu box keeps a fixed
   width and pins its label left, so the one row read as a left-aligned button.
   Centre that row, give it the 安装 button's rank (84×34, 16px) and the 退出登录
   red: it takes the plugin off the discover list. 取消屏蔽 keeps the normal ink —
   it puts it back. Only a menu whose sole item is 屏蔽 shrinks to the button; a
   menu that also holds 收藏 / 卸载 keeps its width. */
body [role="menu"]:has([role="menuitem"][data-dsh-accent="block"]):not(:has([role="menuitem"]:not([data-dsh-accent="block"]))){min-width:0;width:max-content}
body [role="menuitem"][data-dsh-accent="block"]{align-self:center;width:84px;height:34px;min-height:34px;padding:0;justify-content:center;font-size:16px;line-height:22px}
body [role="menuitem"][data-dsh-accent="block"] [class*="_itemLabel"]{flex:1;text-align:center;color:var(--dsw-alias-state-error-primary)}
body [class*="rQbmCW_status"]{font-size:14px}
body [class*="rezYhW_label"],
body [class*="rezYhW_secondaryLabel"]{font-size:14px;line-height:20px}
[class*="Ag-ohG_label"]{font-size:14px;line-height:21px}
[class*="Ag-ohG_count"]{font-size:14px;line-height:21px}
body .dsh-price-period{font-size:15px;height:33px;padding:0 12px}
[role="dialog"] [class*="_navTitle"],[aria-modal="true"] [class*="_navTitle"]{font-size:18px;line-height:26px}
[role="dialog"] [class*="_title"],[aria-modal="true"] [class*="_title"]{font-size:16px;line-height:22px}
[role="dialog"] [class*="_description"],[aria-modal="true"] [class*="_description"]{font-size:14px;line-height:20px}

body [class*="AnXs9G_panel"]{zoom:1.15}
/* One zoom for every Settings page. The plugin market used to opt out
   (zoom:1) because the zoom also scales a fixed-position tooltip, and its
   hover-to-read bubble then drifted from the card. Opting out made that page
   visibly smaller than the rest, which reads as the window shrinking when you
   switch sections. The page keeps the zoom now; a bubble that renders inside
   the zoomed panel cancels the scale locally, and one portaled outside the
   panel is untouched either way. Markers: dshmarket's page root (nUhMVa, a
   build hash of that plugin, still present in 1.73.19) and the core market
   page's tabs (data-plugin-tab, added in 0.2.2). */
body:has([class*="AnXs9G_panel"] :is([class*="nUhMVa_root"],[data-plugin-tab])) [class*="AnXs9G_panel"] [role="tooltip"]{zoom:0.8696}
body [class*="AnXs9G_triggerRow"]{font-size:18px}
body [class*="AnXs9G_triggerLabel"]{font-size:18px;line-height:26px}
/* Settings nav: the main sidebar's display face and rank. The panel's 1.15 zoom
   means 16px here reads at the sidebar's 18px. */
body [class*="AnXs9G_navTitle"]{font-family:"寒蝉活宋体_復","寒蝉活宋体_復 Bold",serif;font-size:18px;line-height:26px;font-weight:500}
body [class*="AnXs9G_navCell"]{font-family:"寒蝉活宋体_復","寒蝉活宋体_復 Bold",serif;font-size:16px;line-height:24px;font-weight:500}
body [class*="AnXs9G_navLabel"]{font-size:16px;line-height:24px}
/* The panel zoom scales layout, but components that pin their own px font do
   not grow with it. Form controls and their labels go one step up so they read
   at the sidebar's 17px instead of the shipped 13–14px chrome. */
body [class*="AnXs9G_panel"] button,
body [class*="AnXs9G_panel"] input,
body [class*="AnXs9G_panel"] select,
body [class*="AnXs9G_panel"] textarea{font-size:15px}
/* One row rank for the whole Settings column. The shipped rows arrive in two
   unrelated systems — schema-form fields (13px label + 12px tertiary hint) and
   hand-built rows (14px title + 12px descriptor) — plus the theme's own 16/14
   preference rows, so the same column read as three sizes and two inks. Every
   row title is lifted to the preference rows' 16/24 primary and every row hint
   to 14/20 secondary; form hints carry the field scope so an unrelated hint
   elsewhere in the panel keeps its size. */
/* Two class-name spellings ship in the same panel: the settings package emits
   "_field_181ew_3" (name first) while feature packages emit "_1jfq5W_title"
   (hash first), so every selector here matches on the name prefix only — a
   trailing underscore silently missed the permission row and the shortcut row. */
body [class*="AnXs9G_panel"] [class*="_field"] [class*="_label"]{font-size:16px;line-height:24px;font-weight:400}
body [class*="AnXs9G_panel"] [class*="_field"] [class*="_hint"]{font-size:14px;line-height:20px;color:var(--dsw-alias-label-secondary)}
body [class*="AnXs9G_panel"] [class*="_field"] [class*="_help"]{font-size:14px;line-height:22px;color:var(--dsw-alias-label-secondary)}
/* Hand-built rows: title directly above its descriptor. Two descriptor class
   spellings ship (desc in the permission row, description in the session-log and
   channel rows), and the sibling test keeps card titles — which have neither —
   on their shipped rank. */
body [class*="AnXs9G_panel"] [class*="_title"]:has(+ [class*="_desc"]),
body [class*="AnXs9G_panel"] [class*="_title"]:has(+ [class*="_description"]){font-size:16px;line-height:24px}
body [class*="AnXs9G_panel"] [class*="_desc"],
body [class*="AnXs9G_panel"] [class*="_description"]{font-size:14px;line-height:20px;color:var(--dsw-alias-label-secondary)}
/* Third spelling: the shortcut row names its parts settingTitle /
   settingDescription, with no underscore before the leaf name, so neither
   "_title" nor "_desc" matches it. */
body [class*="AnXs9G_panel"] [class*="_settingTitle"]{font-size:16px;line-height:24px;color:var(--dsw-alias-label-primary)}
body [class*="AnXs9G_panel"] [class*="_settingDescription"]{font-size:14px;line-height:20px;color:var(--dsw-alias-label-secondary)}
/* Section page headers. Each settings page draws its own title, and they ship at
   different ranks: 内置插件 uses an 18px/600 h2 with a 13px tertiary intro, 模型
   uses a 16px/500 title with a 14px tertiary intro. The page title takes the
   内置插件 rank (18/600) and every page intro takes the row-description rank
   (14/20 secondary), so the top of every section reads the same. */
body [class*="AnXs9G_panel"] [class*="_section"]>h2,
body [class*="AnXs9G_panel"] [class*="jrmgQW_title"]{margin:0;font-size:18px;font-weight:600;line-height:26px;color:var(--dsw-alias-label-primary)}
body [class*="AnXs9G_panel"] [class*="_section"]>p,
body [class*="AnXs9G_panel"] [class*="jrmgQW_intro"]{margin:0;font-size:14px;line-height:20px;color:var(--dsw-alias-label-secondary)}
body [class*="AnXs9G_panel"] [class*="_toggleRow"]{font-size:16px}
/* Settings controls and card strokes keep their own deeper rank. Light mode no
   longer overrides l2/l3 here — the palette carries those two at 26% / 30% for
   the whole app, so the panel inherits them instead of restating a second pair. */
body [class*="AnXs9G_panel"]{--dsw-alias-border-l4:#4a3b2a4d;--dsw-alias-settings-card-stroke:#4a3b2a59}
body[data-ds-dark-theme] [class*="AnXs9G_panel"]{--dsw-alias-border-l2:#e2dacc40;--dsw-alias-border-l3:#e2dacc4d;--dsw-alias-border-l4:#e2dacc59;--dsw-alias-settings-card-stroke:#e2dacc66}
/* Inactive controls in the settings panel and plugin market follow the
   composer input: raised-paper fill plus its soft outer elevation. Hover,
   open and disabled states keep their own treatment. */
body [class*="AnXs9G_panel"] button[aria-haspopup]:not(:disabled),
body [class*="AnXs9G_panel"] button[class*="_outline"]:not(:disabled),
body [class*="AnXs9G_panel"] button[class*="themeCube"]:not([class*="selected"]):not(:disabled){box-shadow:var(--dsw-elevation-soft);--dsw-elevation-stroke-color:var(--dsw-alias-border-l2)}
body [class*="AnXs9G_panel"] button[aria-haspopup]:not(:disabled):not(:hover):not(:active):not([aria-expanded="true"]),
body [class*="AnXs9G_panel"] button[class*="_outline"]:not(:disabled):not(:hover):not(:active),
body [class*="AnXs9G_panel"] button[class*="themeCube"]:not([class*="selected"]):not(:disabled):not(:hover):not(:active){background:var(--dsw-specific-input-major);border-color:transparent}
/* Custom action buttons (e.g. 编辑快捷键) and the font-size stepper do not use
   the primitives outline/haspopup classes; give them the same raised surface.
   0.2.3 renamed the primitives button classes to <hash>_button/_primary/_ghost/
   _toolbar/_icon/_outline, so these exclusions match the local name only. */
body [class*="AnXs9G_panel"] button[class*="_button"]:not([class*="_primary"]):not([class*="_ghost"]):not([class*="_toolbar"]):not([class*="_icon"]):not([class*="_outline"]):not([class*="navCell"]):not([class*="close"]):not(:disabled){box-shadow:var(--dsw-elevation-soft);--dsw-elevation-stroke-color:var(--dsw-alias-border-l2)}
body [class*="AnXs9G_panel"] button[class*="_button"]:not([class*="_primary"]):not([class*="_ghost"]):not([class*="_toolbar"]):not([class*="_icon"]):not([class*="_outline"]):not([class*="navCell"]):not([class*="close"]):not(:disabled):not(:hover):not(:active):not([aria-expanded="true"]){background:var(--dsw-specific-input-major);border-color:transparent}
body [class*="AnXs9G_panel"] [class*="_stepper"]{background:var(--dsw-specific-input-major);box-shadow:var(--dsw-elevation-soft);--dsw-elevation-stroke-color:var(--dsw-alias-border-l2)}
/* The font-size control wraps stepper + unit + expander; paint the wrapper so
   the whole control reads as one input instead of only the number box. */
body [class*="AnXs9G_panel"] [class$="_control"]{background:var(--dsw-specific-input-major);box-shadow:var(--dsw-elevation-soft);--dsw-elevation-stroke-color:var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-md)}
body [class*="AnXs9G_panel"] [class$="_control"] [class*="_stepper"]{background:transparent;box-shadow:none}
/* Dark Settings follow the user's fig3: lighter warm control surfaces, no glow. */
body[data-ds-dark-theme] [class*="AnXs9G_panel"]{--dsw-specific-input-major:#554c44}
body[data-ds-dark-theme] [class*="AnXs9G_panel"] button[aria-haspopup]:not(:disabled),
body[data-ds-dark-theme] [class*="AnXs9G_panel"] button[class*="_outline"]:not(:disabled),
body[data-ds-dark-theme] [class*="AnXs9G_panel"] button[class*="themeCube"]:not([class*="selected"]):not(:disabled),
body[data-ds-dark-theme] [class*="AnXs9G_panel"] button[class*="_button"]:not([class*="_primary"]):not([class*="_ghost"]):not([class*="_toolbar"]):not([class*="_icon"]):not([class*="_outline"]):not([class*="navCell"]):not([class*="close"]):not(:disabled),
body[data-ds-dark-theme] [class*="AnXs9G_panel"] [class*="_stepper"],
body[data-ds-dark-theme] [class*="AnXs9G_panel"] [class$="_control"],
body[data-ds-dark-theme] [class*="AnXs9G_panel"] [class~="Wsg8iW_card"]:not([class~="Wsg8iW_cardActive"]):not([class~="Wsg8iW_cardBroken"]),
body[data-ds-dark-theme] [class*="AnXs9G_panel"] [class~="Wsg8iW_creatorButton"]{box-shadow:none;border-color:#6a5f54}
body[data-ds-dark-theme] [class*="AnXs9G_panel"] button[class*="themeCube"][class*="selected"],
body[data-ds-dark-theme] [class*="AnXs9G_panel"] [class~="Wsg8iW_card"][class~="Wsg8iW_cardActive"]{background:#72664f;border-color:#8a7a5a;box-shadow:none}
/* Plugin inventory cards use the same control surface as the buttons, except
   the disabled card (its state tag is the only tone=neutral tag in the grid). */
body [class*="AnXs9G_panel"] [class~="qgYWUG_card"]:not(:has([data-tone="neutral"])){background:var(--dsw-specific-input-major)}
body[data-ds-dark-theme] [class*="AnXs9G_panel"] [class~="qgYWUG_card"]:not(:has([data-tone="neutral"])){background:#302a23}
body[data-ds-dark-theme] [class*="AnXs9G_panel"] [class~="qgYWUG_card"]:has([data-tone="neutral"]){background:var(--dsw-alias-bg-layer-1)}
/* Keep the host's translated label, progress, tooltip and click handling. */
body[data-ds-dark-theme] .VUhOWa_badge{--dsw-alias-brand-primary-new-colorprimary-new-color:var(--dsw-alias-state-business-primary)}
@media (forced-colors:none){
  @font-face{font-family:ParchmentStamp;src:local('MaokenGlitchSerif-Regular');font-display:swap}
  body ${stamp}{
    --stamp-ink:#563315;--stamp-error:#923c2f;--stamp-sand:#975819;
    position:relative;isolation:isolate;background:transparent;border:0;border-radius:0;box-shadow:none;
    min-width:82px;max-width:calc(100% - 82px);height:auto;min-height:28px;padding:5px 12px;
    grid-template-columns:minmax(0,1fr);column-gap:5px;transform:rotate(-3deg);
    color:var(--stamp-ink);font:600 13px/1.25 ParchmentStamp,Georgia,'Yu Mincho',SimSun,serif;
    text-align:center;white-space:normal;overflow-wrap:anywhere;text-wrap:balance;
  }
  body[data-ds-dark-theme] ${stamp}{--stamp-ink:#ffda98;--stamp-error:#efa48e;--stamp-sand:#eeb557}
  body ${stamp}::before{
    content:'';position:absolute;inset:2px 0;pointer-events:none;z-index:-1;
    border:5px solid transparent;border-image:${UPDATE_FRAME} 30 fill / 5px stretch;opacity:.58;
  }
  body[data-ds-dark-theme] ${stamp}::before{filter:brightness(.49) sepia(.35) invert(.08);opacity:.86}
  body ${stamp}>span:last-child{mask:${UPDATE_GRAIN} repeat;mask-size:210px 46px;text-shadow:0 0 .5px currentColor}
  body ${connection}{grid-template-columns:auto minmax(0,1fr);background:transparent}
  body ${connection}>[class$="_label"]{text-align:center;min-width:0}
  body ${connection}[data-phase="disconnected"]{color:var(--stamp-error)}
  body ${connection}[role="status"]{color:#205332}
  body[data-ds-dark-theme] ${connection}[role="status"]{color:#b8d5a3}
  body ${connection}[data-phase]:hover::before{opacity:.95}
  body button.VUhOWa_indicator>.VUhOWa_icon:not(:has(.VUhOWa_spinner,.VUhOWa_errorDot)){display:none}
  body button.VUhOWa_indicator:has(.VUhOWa_spinner,.VUhOWa_errorDot){grid-template-columns:auto minmax(0,1fr)}
  body button.VUhOWa_indicator:has(.VUhOWa_errorDot){color:var(--stamp-error)}
  body button.VUhOWa_indicator[aria-disabled=true]{opacity:.88}
  body button.VUhOWa_indicator[aria-disabled=false]:hover::before{opacity:.9}
  body button.VUhOWa_indicator:focus-visible{outline:2px solid var(--dsw-alias-state-business-primary);outline-offset:2px}
  /* Keep the session's 14px box and the update button's 16px box. */
  body .VUhOWa_indicator .VUhOWa_icon:has(.VUhOWa_spinner){width:16px;height:16px}
  body ${sessionSpinner}{color:inherit;--stamp-sand:#975819}
  body[data-ds-dark-theme] ${sessionSpinner}{--stamp-sand:#eeb557}
  body .VUhOWa_indicator .VUhOWa_spinner,
  body :is(${sessionSpinner},${reconnectSpinner})>:is([class$="_spinnerTrack"],[class$="_spinnerRotor"]){display:none;animation:none}
  body ${busyHourglass}{position:relative;--parchment-cycle:4s;animation:parchment-flip var(--parchment-cycle) cubic-bezier(.55,0,.35,1) infinite}
  body ${busyHourglass}::before,
  body ${busyHourglass}::after{content:'';position:absolute;inset:0;pointer-events:none;background:currentColor}
  body ${busyHourglass}::before{
    mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='none' stroke='black'%3E%3Cpath d='M4 1.7H16M4 18.3H16' stroke-width='2.1' stroke-linecap='round'/%3E%3Cpath d='M5.3 2Q5.3 7 9.4 10Q5.3 13 5.3 18M14.7 2Q14.7 7 10.6 10Q14.7 13 14.7 18' stroke-width='1.5'/%3E%3C/svg%3E") center/contain no-repeat;
  }
  body ${busyHourglass}::after{
    background:var(--stamp-sand);clip-path:${sandShape(fullBulb)};
    animation:parchment-sand var(--parchment-cycle) linear infinite;
  }
  @keyframes parchment-flip{
    0%,36%{transform:rotate(0deg)}
    50%,86%{transform:rotate(180deg)}
    100%{transform:rotate(360deg)}
  }
  @keyframes parchment-sand{
    ${sandFrames}
  }
  @media(prefers-reduced-motion:reduce){
    body ${busyHourglass},body ${busyHourglass}::after{animation:none}
  }
}
/* Keep status text clearer than large pigment fills. Scope overrides to the
   meter so that warning, blocked and pending segments keep their own colors. */
body[data-ds-dark-theme] .timeline-progress{--dsw-alias-state-success-primary:#858b6b;--dsw-alias-state-business-primary:#b49a70}
body[data-ds-dark-theme] [data-status="done"] .timeline-progress:not([data-segmented]){--timeline-status:var(--dsw-alias-state-success-primary)}
body[data-ds-dark-theme] .timeline-tabs>button[aria-selected="true"]{--dsw-alias-link:var(--dsw-alias-state-business-primary)}
/* Keep the host's 10px box, screen-reader labels and separate spinner intact.
   Only the painted mark expands to 14px within the 16px leading slot. */
@supports (mask: url("") center/contain no-repeat){
  body ${sessionSlot}{--parchment-done:#205332;--parchment-warning:#704407;--parchment-error:#94251e;}
  body[data-ds-dark-theme] ${sessionSlot}{
    --parchment-done:var(--dsw-alias-state-success-primary);
    --parchment-warning:var(--dsw-alias-state-warn-primary);
    --parchment-error:var(--dsw-alias-state-error-primary);
  }
  ${statusGlyph('done', 'M2 8.3 6.1 12.3 14 3.7', 2.6)}
  ${statusGlyph('warning', 'M3 1.6H13M3 14.4H13M4 2V4.3Q4 5.4 8 8Q12 10.6 12 11.7V14M12 2V4.3Q12 5.4 8 8Q4 10.6 4 11.7V14', 1.9)}
  ${statusGlyph('error', 'M8 2.3V9M8 13.4V13.5', 3.2)}
  @media (forced-colors:active){
    body ${sessionSlot}>[class$="_dot"]:is([data-state="done"],[data-state="warning"],[data-state="error"])::after{forced-color-adjust:none;background:CanvasText}
  }
}
body[data-ds-dark-theme] .AU5B6G_tab[aria-selected="true"]::after{background:#a68c62}
/* Account avatar: the user's wax-seal artwork is the whole icon; the DSH glyph
   underneath is hidden so the PNG's own cream user mark is the only mark. */
body [class*="_5Qcc8a_avatar"],
body [class*="_identity"] [class*="_avatar"]{border-radius:0;background-color:transparent;background-image:${WAX_SEAL};background-position:center;background-size:contain;background-repeat:no-repeat}
body [class*="_5Qcc8a_avatar"]{width:32px;height:32px}
body [class*="_identity"] [class*="_avatar"]{width:40px;height:40px}
body [class*="_5Qcc8a_avatar"]>*,body [class*="_identity"] [class*="_avatar"]>*{display:none}
/* The trigger clips its label with overflow:hidden; the label already ellipsizes,
   so let the avatar's soft shadow breathe past the row. */
body [class*="_5Qcc8a_trigger"]{overflow:visible}
/* drop-shadow follows the PNG's scalloped alpha, unlike a box shadow. */
body [class*="_5Qcc8a_avatar"],
body [class*="_identity"] [class*="_avatar"]{filter:drop-shadow(0 2px 4px #3a1c1847) drop-shadow(0 5px 10px #3a1c1826)}
body [class*="_identity"] [class*="_avatar"]{filter:drop-shadow(0 3px 6px #3a1c184d) drop-shadow(0 7px 16px #3a1c182b)}
body[data-ds-dark-theme] [class*="_5Qcc8a_avatar"],
body[data-ds-dark-theme] [class*="_identity"] [class*="_avatar"]{filter:drop-shadow(0 2px 4px #00000080) drop-shadow(0 6px 14px #00000059)}
/* Account labels follow the user's mockup: 寒蝉活宋体 regular with a brown-gold
   gradient overlay. Sidebar phone and the Settings account name share it. */
body [class*="_5Qcc8a_trigger"][data-signed-out="false"] [class*="_5Qcc8a_label"],
body [class*="_6qcDqa_identity"] [class*="_6qcDqa_name"]{font-family:"寒蝉活宋体_復 Bold","寒蝉活宋体_復","思源宋体 CN",serif;font-weight:400;font-style:italic;letter-spacing:.02em;background-image:linear-gradient(90deg,#7e6447 0%,#5f4223 50%,#413432 100%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:transparent}
body[data-ds-dark-theme] [class*="_5Qcc8a_trigger"][data-signed-out="false"] [class*="_5Qcc8a_label"],
body[data-ds-dark-theme] [class*="_6qcDqa_identity"] [class*="_6qcDqa_name"]{background-image:linear-gradient(90deg,#b78472 0%,#af804a 50%,#bb956c 90%,#bb956c 100%)}
body [class*="_5Qcc8a_trigger"][data-signed-out="false"] [class*="_5Qcc8a_label"]{font-size:24px;line-height:32px}
body [class*="_6qcDqa_identity"] [class*="_6qcDqa_name"]{font-size:22px;line-height:28px}
/* Settings → 账号与余额: the masked phone, 更多账号信息, the balance row label and
   更多 all inherit the section's 13px, which the panel's 1.15 zoom only brings to
   ~15px — fine print beside the 22px account name and the 18px amount. Two steps
   up (+4px) puts them on the panel's 17px body rank. */
body [class*="_6qcDqa_status"],
body [class*="_6qcDqa_accountInfo"],
body [class*="_6qcDqa_balanceCard"] [class*="_6qcDqa_row"]>span:first-child,
body [class*="_6qcDqa_secondary"]{font-size:17px;line-height:26px}
body [class*="_6qcDqa_accountInfo"] svg{width:14px;height:14px}
/* 查询用量 borrows the selected Appearance cube's surface — warm bubble fill, a
   warm ink hairline and the card's ink — so the secondary action reads as a
   chosen sheet instead of another outline chip. 充值 keeps the ink primary. */
body [class*="_6qcDqa_balanceCard"] a[class*="_6qcDqa_linkButton"]:not([class*="_6qcDqa_primary"]){background:var(--dsw-specific-bubble);border:1px solid var(--dsw-alias-button-ghost-active-border);color:var(--dsw-alias-label-primary)}
@media (hover:hover){body [class*="_6qcDqa_balanceCard"] a[class*="_6qcDqa_linkButton"]:not([class*="_6qcDqa_primary"]):hover{background:var(--dsw-specific-bubble-highlight)}}
body[data-ds-dark-theme] [class*="_6qcDqa_balanceCard"] a[class*="_6qcDqa_linkButton"]:not([class*="_6qcDqa_primary"]){background:#72664f;border-color:#8a7a5a}
@media (hover:hover){body[data-ds-dark-theme] [class*="_6qcDqa_balanceCard"] a[class*="_6qcDqa_linkButton"]:not([class*="_6qcDqa_primary"]):hover{background:#7b6f57}}
/* The active appearance cube needs to read as chosen, not disabled: use the
   user-bubble fill and a warm ink edge instead of the pale module surface. */
body [class*="AnXs9G_panel"] button[class*="themeCube"][class*="selected"]{background:var(--dsw-specific-bubble);border-color:var(--dsw-alias-button-ghost-active-border)}
/* Agent preset cards + the custom-preset button mirror the Appearance cubes:
   unselected = raised input surface, selected = bubble fill + warm edge. */
body [class*="AnXs9G_panel"] [class~="Wsg8iW_card"]:not([class~="Wsg8iW_cardActive"]):not([class~="Wsg8iW_cardBroken"]):not(:hover){background:var(--dsw-specific-input-major);border-color:transparent}
body [class*="AnXs9G_panel"] [class~="Wsg8iW_card"]:not([class~="Wsg8iW_cardActive"]):not([class~="Wsg8iW_cardBroken"]){box-shadow:var(--dsw-elevation-soft);--dsw-elevation-stroke-color:var(--dsw-alias-border-l2)}
body [class*="AnXs9G_panel"] [class~="Wsg8iW_card"][class~="Wsg8iW_cardActive"]{background:var(--dsw-specific-bubble);border-color:var(--dsw-alias-button-ghost-active-border);box-shadow:none}
/* The active preset card is the lightest surface in the grid (#72664f), where the
   shipped ink ranks fall to 2.7:1 (description) and 1.8:1 (id / footer). Lift the
   card's own ranks one step so they clear 4.5:1 on that fill; the other cards
   keep their shipped ink, which sits fine on #2a231c. */
body[data-ds-dark-theme] [class*="AnXs9G_panel"] [class~="Wsg8iW_card"][class~="Wsg8iW_cardActive"] [class~="Wsg8iW_cardName"]{color:#f8f4ea}
body[data-ds-dark-theme] [class*="AnXs9G_panel"] [class~="Wsg8iW_card"][class~="Wsg8iW_cardActive"] [class~="Wsg8iW_cardDesc"]{color:#f4efe4}
body[data-ds-dark-theme] [class*="AnXs9G_panel"] [class~="Wsg8iW_card"][class~="Wsg8iW_cardActive"] [class~="Wsg8iW_cardId"]{color:#ded4c1}
body[data-ds-dark-theme] [class*="AnXs9G_panel"] [class~="Wsg8iW_card"][class~="Wsg8iW_cardActive"] [class~="Wsg8iW_helpButton"],
body[data-ds-dark-theme] [class*="AnXs9G_panel"] [class~="Wsg8iW_card"][class~="Wsg8iW_cardActive"] [class~="Wsg8iW_iconButton"]{color:#eee6d7}
body [class*="AnXs9G_panel"] [class~="Wsg8iW_creatorButton"]:not(:disabled){box-shadow:var(--dsw-elevation-soft);--dsw-elevation-stroke-color:var(--dsw-alias-border-l2);border:.5px solid transparent;border-radius:var(--dsw-radius-xl)}
body [class*="AnXs9G_panel"] [class~="Wsg8iW_creatorButton"]:not(:disabled):not(:hover){background:var(--dsw-specific-input-major)}
/* Menus opened from Settings are portaled to body, so the panel zoom never
   reaches them. Match the panel's effective 17px instead of the shipped 13px. */
body:has([class*="AnXs9G_panel"]) [role="menuitem"]{font-size:17px;line-height:25px;min-height:40px}
body:has([class*="AnXs9G_panel"]) [role="menuitem"] svg{width:16px;height:16px}

/* Account popup. Its list is the shared primitives Menu (13px) and carries no
   account-specific class, so key it off the trigger's expanded state: only the
   open account menu grows, not every menu in the app. */
body [class*="_5Qcc8a_trigger"]{font-size:18px}
body:has([class*="_5Qcc8a_trigger"][aria-expanded="true"]) [role="menuitem"]{font-size:16px;line-height:24px;min-height:40px}
body:has([class*="_5Qcc8a_trigger"][aria-expanded="true"]) [role="menuitem"]>span[aria-hidden="true"]:first-child{width:16px;height:16px}
body:has([class*="_5Qcc8a_trigger"][aria-expanded="true"]) [role="menuitem"]>span[aria-hidden="true"]:first-child svg{width:16px;height:16px}
/* Dark tooltips float over brown panels; a hairline edge and a deeper shadow
   keep the bubble from melting into the card behind it. */
body[data-ds-dark-theme] [role="tooltip"]{border:1px solid #e2dacc40;box-shadow:0 8px 24px #00000066}
/* An unpositioned primitives tooltip (JS never wrote its left/top, so the bubble
   stays at the viewport origin over the sidebar's 新会话 button) is a DSH bug,
   not a styling one. A CSS guard keyed on left/top being exactly 0px used to
   live here; 0.2.2 renders the stuck bubble at coordinates that are not 0, so
   the guard stopped matching anything and only suggested the case was covered.
   Removed deliberately: the fix belongs upstream, in the tooltip component. */
/* Open With: contextMenu.icon may wrap the image in a display:contents slot.
   Match the Explorer directory route only, regardless of wrapper depth. */
body [role=menuitem] [class$="_itemIcon"]:has(img:is([src="open-in-app/icon/explorer"],[src$="/open-in-app/icon/explorer"])){
  background:currentColor;
  mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none'%3E%3Cpath d='M2 4.6A1.6 1.6 0 0 1 3.6 3h2.06c.42 0 .82.17 1.12.47l.74.74c.3.3.7.47 1.12.47h3.76A1.6 1.6 0 0 1 14 6.28v5.12A1.6 1.6 0 0 1 12.4 13H3.6A1.6 1.6 0 0 1 2 11.4V4.6Z' stroke='black' stroke-width='1.2'/%3E%3C/svg%3E") center/contain no-repeat;
}
body [role=menuitem] [class$="_itemIcon"] img:is([src="open-in-app/icon/explorer"],[src$="/open-in-app/icon/explorer"]){opacity:0}
body [data-parchment-presets]{width:min(310px,calc(100vw - 40px));max-width:100%}
body [data-parchment-group]::before{display:block;content:attr(data-parchment-group);padding:5px 9px;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px;background:#91673110}
body [data-parchment-group]:not(:first-child)::before{margin-top:5px;border-top:1px solid #92765140}
body [data-parchment-presets] .i9XceG_item{min-height:35px}
body [data-parchment-presets] .i9XceG_itemLabel{flex:1;min-width:0;display:flex;align-items:center;gap:8px}
body [data-parchment-presets] .i9XceG_itemLabel[data-parchment-default]::after{content:attr(data-parchment-default);font-size:11px;line-height:17px;color:var(--dsw-alias-label-secondary);border:1px solid #96704344;border-radius:4px;padding:0 4px}
body [data-parchment-presets] .i9XceG_item{column-gap:6px}
body [data-parchment-presets] .i9XceG_item:not(:has(.i9XceG_check)){padding-inline-end:28px}
body [data-parchment-presets] .i9XceG_item:has(.i9XceG_check){background-color:#a17a4124}
body [data-parchment-presets] ._1k1NUG_item{flex:1;min-width:0;display:grid;grid-template-columns:18px minmax(4em,1fr) minmax(0,max-content);align-items:center;gap:7px;max-width:none}
body [data-parchment-presets] ._1k1NUG_item::before{content:'';width:17px;height:17px;background:currentColor;mask:var(--parchment-whale) center/contain no-repeat}
body [data-parchment-presets] [data-parchment-scroll]::before{mask-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='none' stroke='black' stroke-width='1.55' stroke-linecap='round'%3E%3Crect x='2' y='2' width='16' height='3' rx='1.5'/%3E%3Crect x='2' y='15' width='16' height='3' rx='1.5'/%3E%3Cpath d='M4.5 5v10M15.5 5v10M8 8.5h4M8 11.5h2.5'/%3E%3C/svg%3E")}
body [data-parchment-presets] ._1k1NUG_itemName{font-size:15px;white-space:normal;overflow-wrap:anywhere}
body [data-parchment-presets] ._1k1NUG_itemDesc{position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden}
body [data-parchment-presets] ._1k1NUG_item::after{content:attr(data-parchment-id);font:12px/18px Consolas,monospace;color:var(--dsw-alias-label-secondary);max-width:10em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
body [data-parchment-tip]{position:fixed;pointer-events:none;z-index:2147483646;max-width:min(300px,90vw);max-height:90vh;overflow:hidden;box-sizing:border-box;overflow-wrap:anywhere;background:#eee6d7;color:#392d22;padding:10px 14px;border:1px solid #94764b66;border-radius:9px;box-shadow:0 5px 16px #392d2226;font-size:14px;line-height:1.65}
body[data-ds-dark-theme] [data-parchment-tip]{background:#39322b;color:#f2e3cb}
/* Sidebar row menus (workspace ⋯, session ⋯) are the shared primitives list the
   account popup uses, but ship at 13px — fine print on a 17px sidebar. Size
   them only while the row's own trigger is open, so menus elsewhere keep the
   shipped scale; data-row-key is a business attribute, not a build hash. */
body:has([data-row-key] button[aria-haspopup="menu"][aria-expanded="true"]) [role="menuitem"]{font-size:16px;line-height:24px;min-height:40px}
body:has([data-row-key] button[aria-haspopup="menu"][aria-expanded="true"]) [role="menuitem"] [class*="_itemIcon"]{width:16px;height:16px}
body:has([data-row-key] button[aria-haspopup="menu"][aria-expanded="true"]) [role="menuitem"] [class*="_itemIcon"] svg{width:16px;height:16px}
/* The sidebar's 更多 list (SidebarRoot's PanelMoreMenu: unpinned panel entries,
   then 浏览更多插件 / 创建你的插件) is not a row menu, so the gate above never
   reached it and it kept the primitives' 13px. The menu list carries its own
   moreMenu class, which only exists while the list is open. */
body [class*="wtg9ga_moreMenu"] [role="menuitem"]{font-size:16px;line-height:24px;min-height:40px}
body [class*="wtg9ga_moreMenu"] [role="menuitem"] [class*="EWdd3W_entryIcon"]{width:16px;height:16px}
body [class*="wtg9ga_moreMenu"] [role="menuitem"] [class*="_itemIcon"] svg{width:16px;height:16px}
/* The sidebar path/creation hover card is a HoverCard whose surface and ink were
   hardcoded neutral dark (#2C2C2E on #fff), so light mode showed the same dark
   bubble as dark mode. It borrows the 工作区 section bar's palette instead of a
   warm tint: a beige card collided with the idle-status dot and read as noise
   next to the paper. Light = grey-blue bar with navy ink, dark = brown bar with
   gold ink. 0.2.2 replaced the card's own --dsw-hovercard-bg with the palette
   variable --dsw-alias-hovercard-bg. 0.2.3 then renamed the wrapper from
   _card_<hash>_<line> to <hash>_card, which killed the old hashed-wrapper
   match and dropped the surface back to the stock dark bubble while the ink
   rules below still applied — dark navy on dark. Key the surface off the element
   the card wraps instead: HoverCard puts its content div directly inside the
   card, so the hashed wrapper class is not needed at all. */
body:not([data-ds-dark-theme]) div:has(> [class*="hoverContent"]){--dsw-alias-hovercard-bg:#8e979b;--dsw-alias-hovercard-label-primary:#26333a;--dsw-alias-hovercard-label-secondary:#2f3d45;--dsw-alias-hovercard-label-tertiary:#2f3d45;border:1px solid #77848a}
body:not([data-ds-dark-theme]) [class*="hoverContent"] [class*="hoverTitle"]{color:#26333a}
body:not([data-ds-dark-theme]) [class*="hoverContent"] [class*="hoverPath"],
body:not([data-ds-dark-theme]) [class*="hoverContent"] [class*="hoverTime"],
body:not([data-ds-dark-theme]) [class*="hoverContent"] [class*="hoverStatus"]{color:#2f3d45}
body[data-ds-dark-theme] div:has(> [class*="hoverContent"]){--dsw-alias-hovercard-bg:#5b4a2a;--dsw-alias-hovercard-label-primary:#e7c17b;--dsw-alias-hovercard-label-secondary:#d3ad6b;--dsw-alias-hovercard-label-tertiary:#d3ad6b;border:1px solid #6d5834}
body[data-ds-dark-theme] [class*="hoverContent"] [class*="hoverTitle"]{color:#e7c17b}
body[data-ds-dark-theme] [class*="hoverContent"] [class*="hoverPath"],
body[data-ds-dark-theme] [class*="hoverContent"] [class*="hoverTime"],
body[data-ds-dark-theme] [class*="hoverContent"] [class*="hoverStatus"]{color:#d3ad6b}
/* The schedule plugin's hover rows (clock + task name + timing) hardcode the
   shipped dark card's #fff / #cfd3d6; they follow the parchment hover ink. */
body:not([data-ds-dark-theme]) [class*="hoverContent"] [class*="DBgHeW_taskName"]{color:#26333a}
body:not([data-ds-dark-theme]) [class*="hoverContent"] [class*="DBgHeW_taskIcon"],
body:not([data-ds-dark-theme]) [class*="hoverContent"] [class*="DBgHeW_taskTiming"],
body:not([data-ds-dark-theme]) [class*="hoverContent"] [class*="DBgHeW_taskRelative"],
body:not([data-ds-dark-theme]) [class*="hoverContent"] [class*="DBgHeW_omitted"]{color:#2f3d45}
body[data-ds-dark-theme] [class*="hoverContent"] [class*="DBgHeW_taskName"]{color:#e7c17b}
body[data-ds-dark-theme] [class*="hoverContent"] [class*="DBgHeW_taskIcon"],
body[data-ds-dark-theme] [class*="hoverContent"] [class*="DBgHeW_taskTiming"],
body[data-ds-dark-theme] [class*="hoverContent"] [class*="DBgHeW_taskRelative"],
body[data-ds-dark-theme] [class*="hoverContent"] [class*="DBgHeW_omitted"]{color:#d3ad6b}
/* Selection → 引用文本. The shipped action is a 13px pill on
   --dsw-alias-button-floating-fill, which the theme keeps at the paper tone
   (#c7c1b2 light / #302a23 dark), so it read as body copy with a hairline and
   was easy to miss until you hovered. It now borrows the 工作区 section bar's
   palette (blue-grey bar when light, gold-on-brown bar when dark) and the
   permissions dropdown's size (44px tall, 17px type, 10px corners), which floats
   it off the paragraph it sits on. The class is message-quotes' build hash;
   after a DSH upgrade find it again through "QuoteSelection.module.css" in the
   app bundle — the button always carries aria-label 引用文本. */
body [class*="U4oBDW_action"]{display:inline-flex;align-items:center;justify-content:center;height:44px;padding:0 24px;font:600 17px/24px "思源宋体 CN SemiBold","Parchment Song","思源宋体 CN",serif;letter-spacing:.04em;background:#8e979b;color:#26333a;border:1px solid #77848a;border-radius:10px;box-shadow:0 8px 20px -6px #2a22195c,inset 0 1px 0 #ffffff3d}
@media (hover:hover){body [class*="U4oBDW_action"]:hover{background:#7f898d}}
body [class*="U4oBDW_action"]:focus-visible{background:#7f898d}
body[data-ds-dark-theme] [class*="U4oBDW_action"]{background:#5b4a2a;color:#e7c17b;border-color:#6d5834;box-shadow:0 8px 20px -6px #000000a6,inset 0 1px 0 #e7c17b2b}
@media (hover:hover){body[data-ds-dark-theme] [class*="U4oBDW_action"]:hover{background:#6b5731}}
body[data-ds-dark-theme] [class*="U4oBDW_action"]:focus-visible{background:#6b5731}
/* Composer chrome ships at 12-13px beside 18px content; lift the tool row, the
   hero chips and the + command palette one step so they read with the input. */
body [class*="GRgSLq_add"]{width:32px;height:32px}
body [class*="GRgSLq_add"] svg{width:18px;height:18px}
body [class*="GRgSLq_select"]{font-size:17px;line-height:24px;height:32px;padding-right:24px;background-size:14px 14px;background-position:right 6px center}
body [class*="GRgSLq_primary"]{width:38px;height:38px}
body [class*="GRgSLq_primary"] svg{width:20px;height:20px}
body [class*="GRgSLq_accessory"] button{font-size:17px;min-height:32px}
body [class*="GRgSLq_accessory"] button svg{width:18px;height:18px}
body [class*="j99sVW_row"]{font-size:15px;gap:8px;padding:7px 9px}
body [class*="j99sVW_badge"]{font-size:10px;line-height:12px}
body [class*="j99sVW_detail"]{font-size:13px}
body [class*="j99sVW_status"],body [class*="j99sVW_search"]{font-size:14px}
body:has([class*="GRgSLq_add"][aria-expanded="true"]) [role="menuitem"]{font-size:15px;line-height:22px;min-height:36px}
body:has([class*="GRgSLq_add"][aria-expanded="true"]) [role="menuitem"] [class*="_itemIcon"]{width:18px;height:18px}
[class*="V4vHZW_toBottom"]:not([class*="Slot"]){width:42px;height:42px;background:#8d5f5b;color:#fff}
[class*="V4vHZW_toBottom"]:not([class*="Slot"]):hover{background:#7d514d}
[class*="V4vHZW_toBottom"]:not([class*="Slot"]) svg{width:20px !important;height:20px !important;color:#fff}
/* 加载更早 ships as a bare <button> with no class of its own, so it renders as a
   UA control (13px, browser button face). Give it the sidebar 新会话 button's
   shape and type scale: 46px tall, 20px 寒蝉活宋体 on the raised button fill.
   It shares the sidebar's display face on purpose: 京華老宋体 was dropped in
   0.1.28 — a 35 MB face that licenses no subsetting, kept alive for two labels.
   0.2.2 stacks every state's label in one grid cell and hides the inactive ones
   with visibility, so a flex row must drop those spans itself: invisible spans
   still take their width, which pushed the visible label right and left a gap
   where the hourglass sat. The hourglass only marks a load that can start; the
   disabled 「已到会话开头」 state is a plain centred label. */
body [class*="V4vHZW_older"] button{display:inline-flex;align-items:center;justify-content:center;gap:10px;height:46px;min-height:46px;padding:0 24px;font-size:20px;line-height:26px;font-family:"寒蝉活宋体_復",serif;font-weight:400;color:var(--dsw-alias-label-primary);background:var(--dsw-alias-button-elevated-fill);border:.5px solid var(--dsw-alias-border-l3);border-radius:var(--dsw-radius-md);cursor:pointer}
body [class*="V4vHZW_older"] button [class*="historyHidden"]{display:none}
body [class*="V4vHZW_older"] button:not(:disabled)::before{content:"";display:inline-block;flex:none;width:16px;height:24px;background-color:currentColor;-webkit-mask:var(--dsh-hourglass-mask) center/contain no-repeat;mask:var(--dsh-hourglass-mask) center/contain no-repeat}
body [class*="V4vHZW_older"] button:hover{background:var(--dsw-alias-button-floating-hover)}
body [class*="V4vHZW_older"] button:disabled{opacity:.6;cursor:default}
[class*="_projectRow"] [class*="_title"]{letter-spacing:.02em}
body [class*="K5rwea_root"]{--deliverable-fill:#c8c1b4;--deliverable-hover:#bbb3a1}
body[data-ds-dark-theme] [class*="K5rwea_root"]{--deliverable-fill:#2c241b;--deliverable-hover:#332a1f}
/* The delivered-file card ships 13px title + 10px summary; the summary was
   unreadable next to the 18px transcript. One step up, card grows to fit. */
body [class~="K5rwea_file"]{height:auto;min-height:66px;padding:10px 12px}
body [class~="K5rwea_fileName"]{font-size:17px;line-height:24px}
body [class~="K5rwea_description"]{font-size:14px;line-height:20px}
body [class*="HOHHba_card"]{--changes-fill:#d2ccc2;--changes-hover:#c8c1b4;background:#d2ccc2;border-color:#a89a84}
body[data-ds-dark-theme] [class*="HOHHba_card"]{--changes-fill:#332c24;--changes-hover:#3a322a;background:#332c24;border-color:#5f5142}
body [class*="HOHHba_preview"],
body [class*="_0cITKW_root"]{background:#d2ccc2}
body[data-ds-dark-theme] [class*="HOHHba_preview"],
body[data-ds-dark-theme] [class*="_0cITKW_root"]{background:#332c24}
/* The expanded diff is a HoverCard preview, not the card itself: its own
   _preview_* surface used bg-layer-1 and stayed grey in light mode. 0.2.2
   renamed the hashed class to l6gf9 and 0.2.3 changed the module naming to
   <hash>_preview, which made [class*="_preview_"] miss again. The business
   attribute (data-changes-hover-preview, added by the app and not a build
   hash) sits on the preview content; HoverCard puts that content directly
   inside its card, so the card is the direct parent and needs no wrapper class.
   The preview content does not always carry [data-changed-files], so style
   the preview surface directly instead of gating on the card attribute. */
body div:has(> [data-changes-hover-preview]){background:#d2ccc2}
body[data-ds-dark-theme] div:has(> [data-changes-hover-preview]){background:#332c24}
/* Changed-files card: the shipped 10–13px ranks read as fine print next to the
   18px content, so every rank inside the card goes up one step. */
body [class*="HOHHba_card"] [class*="HOHHba_title"]{font-size:15px;line-height:22px}
body [class*="HOHHba_card"] [class*="HOHHba_stat"]{font-size:12px;line-height:18px}
body [class*="HOHHba_card"] [class*="HOHHba_row"]{font-size:13px;line-height:20px}
body [class*="HOHHba_card"] [class*="HOHHba_path"]{font-size:14px}
body [class*="HOHHba_card"] [class*="HOHHba_toggle"]{font-size:13px;line-height:20px}
body [class*="HOHHba_card"] [class*="HOHHba_previewPath"]{font-size:14px;line-height:20px}
body [class*="lLdGaq_card"]{--plan-card-fill:#c8c1b4;--plan-card-hover:#bbb3a1}
body[data-ds-dark-theme] [class*="lLdGaq_card"]{--plan-card-fill:#2c241b;--plan-card-hover:#332a1f}
/* The schedule_create transcript card (检查 CI 运行结果 / 仅一次 / 打开) shipped on
   the stock near-white neutral-50 sheet; layer-1 was still only three levels off
   the paper, so the card read as a pale patch instead of a sheet. Drop it to the
   well tone so it separates, and lift its 13/10/12px ranks one step. */
body [class*="oT5lKa_card"]{--card-fill:var(--dsw-alias-bg-layer-3);--card-hover:var(--dsw-alias-bg-layer-2)}
body[data-ds-dark-theme] [class*="oT5lKa_card"]{--card-fill:#2c241b;--card-hover:#332a1f}
body [class*="oT5lKa_title"]{font-size:15px;line-height:22px}
/* 仅一次 sits at tertiary ink, which disappears on the darker card; one rank up. */
body [class*="oT5lKa_frequency"]{font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary)}
/* 打开 is the card's only affordance. A bright cream chip read as a sticker on the
   taupe sheet, so both modes take a chip one step off their own card: warm greige
   with ink type when light, the same taupe family with cream type when dark. */
body [class*="oT5lKa_openButton"],
body [class*="oT5lKa_openButton"] button{font-size:14px;line-height:20px;height:32px;padding:0 12px;background:#d2ccc3;border-color:#b7ada0;color:#2a2219}
body[data-ds-dark-theme] [class*="oT5lKa_openButton"],
body[data-ds-dark-theme] [class*="oT5lKa_openButton"] button{background:#564f47;border-color:#6b6156;color:#f4edde}
@media (hover:hover){body [class*="oT5lKa_openButton"]:hover,body [class*="oT5lKa_openButton"] button:hover{background:#c6c0b7}}
@media (hover:hover){body[data-ds-dark-theme] [class*="oT5lKa_openButton"]:hover,body[data-ds-dark-theme] [class*="oT5lKa_openButton"] button:hover{background:#615a51}}
/* ---- 自动化任务 (task-manager page) --------------------------------------- */
/* PARCHMENT-TASKMANAGER-START */
/* The task-manager page is a first-level page of its own, but it shipped its own
   type scale — 14px body, 13px row summaries, a 20/500 heading — so on paper it
   read a step below every other page. It takes the Settings column's ranks: page
   heading = 模型/内置插件 header, task rows = 栏目名 over its 摘要, status filters
   = the same 栏目名 rank, so the four of them read as the list's headings instead
   of as chips (inactive keeps the secondary ink, the pressed one the primary —
   that is what still separates the state).

   The sizes are the Settings ranks multiplied by the panel's 1.15 zoom, because
   the Settings column is the only place in the app that renders inside the
   settings panel's own zoom:1.15 rule: 16px there lands on ~18.4 device px, and
   this page has no zoom of its own. Matching the literal CSS numbers instead
   would render 13% smaller than the column it is being matched to. So:
   heading 18→21 (26→30), 栏目名 16→18 (24→27), 摘要 14→16 (20→22). */
body [class*="olCj9W_pageHeading"] h1{font-size:21px;line-height:30px;font-weight:600;color:var(--dsw-alias-label-primary)}
body [class*="olCj9W_filterTab"]{height:36px;padding:0 13px;font-size:18px;line-height:27px;color:var(--dsw-alias-label-secondary)}
body [class*="olCj9W_filterTabActive"]{color:var(--dsw-alias-label-primary)}
body [class*="olCj9W_rowTitle"]{font-size:18px;line-height:27px;font-weight:400}
body [class*="olCj9W_rowSummary"],
body [class*="olCj9W_metadata"]{font-size:16px;line-height:22px;color:var(--dsw-alias-label-secondary)}
/* The search box was a hairline-outlined well while every other input on paper
   is a raised sheet. It takes the composer's material — the input-major fill and
   the elevation hairline drawn in border-l2 (via --dsw-elevation-stroke-color, so
   the stroke costs no layout) — and its 14px inset. Not the composer's 28px
   radius though: on a 40px-tall field that clamps to the half height and reads as
   a capsule, while the composer's own 28 on a ~100px sheet reads as a rounded
   rectangle. 16px (radius-lg) keeps that corner family at this height. The box
   grows from 36 to 40 so the 16px type inside has room, and the trailing ⋯
   button grows with it (both read --task-search-height). Focus keeps the shipped
   business stroke, which is otherwise invisible on a borderless sheet. */
body [class*="olCj9W_searchTools"]{--task-search-height:40px}
body [class*="olCj9W_searchField"]{padding:0 14px;border:.5px solid transparent;border-radius:var(--dsw-radius-lg);background:var(--dsw-specific-input-major);box-shadow:var(--dsw-elevation-soft);--dsw-elevation-stroke-color:var(--dsw-alias-border-l2)}
/* The atom inside the field ships 14px text and a 14px glyph; the field now sits
   on the same 16px rank as the rows it filters. */
body [class*="olCj9W_searchField"] input{font-size:16px;line-height:24px}
body [class*="olCj9W_searchField"] > :first-child svg{width:16px;height:16px}
body [class*="olCj9W_searchField"] [class*="searchClear"] svg{width:16px;height:16px}
body [class*="olCj9W_searchField"]:hover{border-color:transparent}
body [class*="olCj9W_searchField"]:focus-within{border-color:var(--dsw-alias-state-business-primary)}
/* Rows: the list shipped a 2px gap and no rule, so on paper eleven identical blocks
   read as one wall. Every row takes a hairline (the markdown-table border-l2 tone)
   drawn 8px in from both ends so it lines up with the row's content box, the last
   row drops it, and the flex gap goes to 0 so the rule is the only separator. The
   line is a pseudo-element, not a border: the row keeps its 12px hover radius, and
   a border-bottom would curve up along that radius at both ends. */
body [class~="olCj9W_listRows"]{gap:0}
body [class~="olCj9W_row"]{position:relative}
body [class~="olCj9W_row"]::after{content:"";position:absolute;left:8px;right:8px;bottom:0;height:1px;background:var(--dsw-alias-border-l2);pointer-events:none}
/* The row is the <li>'s only child, so :last-child on the row itself would hide
   every rule; the last item is matched on the list instead. */
body [class~="olCj9W_listRows"] > :last-child [class~="olCj9W_row"]::after,
body [class~="olCj9W_listRows"] > [class~="olCj9W_row"]:last-child::after{display:none}
/* PARCHMENT-TASKMANAGER-END */
/* ---- 插件 (plugin manager panel) ----------------------------------------- */
/* PARCHMENT-PLUGINPAGE-START */
/* The Plugins panel is a first-level page of the main column, not a Settings
   page, so it carries no 1.15 zoom and takes the same device-pixel ranks as
   自动化任务: the page title on the Settings page-title step, the group heading
   and every card name on the 栏目名 step, the card one-liners on the 摘要 step.
   It shipped 20/13/14/13 — one line of small print under a 20px title. */
body [data-plugin-panel] [data-plugin-header-part="title"],
body [data-plugin-panel] [class*="V7pFBG_pageTitle"]{font-size:21px;line-height:30px;font-weight:600;color:var(--dsw-alias-label-primary)}
body [data-plugin-panel] [data-plugin-header-part="intro"],
body [data-plugin-panel] [class*="V7pFBG_pageIntro"]{font-size:16px;line-height:22px;color:var(--dsw-alias-label-secondary)}
body [data-plugin-panel] [data-plugin-group] h3{font-size:18px;line-height:27px}
/* 更多 at the group's trailing edge is the same row as that heading. */
body [data-plugin-panel] [class*="V7pFBG_groupMore"]{font-size:16px;line-height:22px}
/* The 已安装 / 插件市场 switch is a primitives SegmentedTabs, shared app-wide, so
   it is scoped to this page's own tab row (data-plugin-header-part is the app's
   own attribute, no build hash). Same rank as 自动化任务's status filters. */
body [data-plugin-panel] [data-plugin-header-part="tabs"] button{height:34px;padding:0 18px;font-size:18px;line-height:27px}
body [data-plugin-panel] [class*="V7pFBG_cardTitle"]{font-size:18px;line-height:27px;font-weight:400}
body [data-plugin-panel] [class*="V7pFBG_cardDesc"]{font-size:16px;line-height:22px;color:var(--dsw-alias-label-secondary)}
/* PARCHMENT-PLUGINPAGE-END */
/* ---- 插件市场 (dshmarket, opened from the sidebar) ------------------------ */
/* PARCHMENT-MARKET-START */
/* The market page entered from the sidebar renders in the main column, outside
   the Settings panel, so it carries no 1.15 zoom and read a step below the
   插件 page beside it (15/12/13 against 21/18/16). It now takes the same ranks
   as 插件: title on the page-title step, tabs and card names on the 栏目名 step,
   each card's one-liner on the 摘要 step — and the summaries move from the
   tertiary ink to the secondary ink the 插件 page's descriptions use.
   Gated on "no Settings panel on screen": the panel's own copy of the market is
   a different entry point, inherits the panel's zoom and is deliberately left at
   its shipped scale. */
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_title"]{font-size:21px;line-height:30px;font-weight:600}
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_sub"],
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_submitLink"],
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_hostFilterNote"],
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_reassure"]{font-size:16px;line-height:22px;color:var(--dsw-alias-label-secondary)}
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_tab"],
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_nm"],
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_cardMore"],
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_favoritesSectionHead"]{font-size:18px;line-height:27px}
/* Summaries: the 摘要 rank, and the secondary ink instead of tertiary. */
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_desc"],
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_recentDesc"]{font-size:16px;line-height:22px;color:var(--dsw-alias-label-secondary)}
/* 最近收录 rail. Upstream pins each tile to height:80px with overflow:hidden,
   which fits its shipped 14/20 name + 2×12/16 description. The main-column
   scale lifts those to 18/27 + 2×16/22, so the tile needed 93px and the second
   description line was clipped away inside the card (scrollHeight 91 against
   clientHeight 79). Let the tile size to its content; 94px also clears the
   rail's 6px scrollbar. The Settings copy of the market is untouched: its zoom
   scales the fixed 80px box and the shipped type together. */
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_recentTile"]{height:auto;min-height:94px}
/* The 任务 popover (top-right of the market) ships its own 11–12.5px type:
   the panel title 12.5px/600, the empty line 12px and its hint 11px tertiary —
   fine print next to the 16–18px card copy it sits between. It takes the card
   ranks: title on the card-name step, the empty line and its hint on the 摘要
   step, and a running job's verb / name / status on the same step. */
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_opPanelTitle"]{font-size:18px;line-height:27px;font-weight:600}
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_opEmpty"]{font-size:16px;line-height:22px;color:var(--dsw-alias-label-secondary)}
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_opEmptyHint"]{font-size:16px;line-height:22px}
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_opVerb"],
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_opName"],
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_opStatus"],
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_opQueuedIcon"]{font-size:16px;line-height:22px}
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_recentShow"],
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_sect"],
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_sectAction"],
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_empty"],
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_loading"],
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_searchInput"]{font-size:16px;line-height:22px}
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_meta"],
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_metaInline"],
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_src"],
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_act"],
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_tag"],
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_hostRequirement"],
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_owner"],
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_star"],
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_noteToggle"],
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_noteCount"],
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_version"],
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_progress"],
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_descMore"],
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_repoLink"]{font-size:14px;line-height:20px}
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_av"]{font-size:10px}
/* Browse cards (发现 / 主题 / 收藏): 安装 and the 评论 / ⋯ row are primitives at
   their small default — ~25px tall and 13.3px type — sitting beside an 18px card
   name, so they read as fine print and are hard to hit. They take the 高级 page's
   card-button rank (16px type, 34px button) and the comment row gets a 30px hit
   box. Scoped to the card, so the 最近收录 tiles keep their compact 24px action —
   that card is only 94px tall. */
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_card"] [class~="nUhMVa_installBtn"]{height:34px;min-height:34px;padding:0 16px;min-width:84px;font-size:16px;line-height:22px}
/* The card's foot row — 收藏 / 评论 / ⋯ — is a 12–16px strip under 16px copy:
   评论 shipped 12/18, the bookmark an unpainted 16px svg and ⋯ 14/16, so all
   three read as fine print under the 18px name and the bookmark was hard to
   hit. They take the 16px rank with a 28px hit box, and the bookmark glyph
   grows with them. Scoped to the row: the 最近收录 tiles have their own. */
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_footActions"]{gap:10px}
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_footActions"] [class~="nUhMVa_favoriteBtn"]{min-width:28px;min-height:28px;justify-content:center}
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_footActions"] [class~="nUhMVa_favoriteMark"]{width:20px;height:20px}
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_footActions"] [class~="nUhMVa_commentsLink"]{font-size:16px;line-height:22px;min-height:28px;padding:0 4px}
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_footActions"] [class~="nUhMVa_cardMore"]{font-size:18px;line-height:22px;min-height:28px;padding:0 4px;letter-spacing:1px}
/* The header's own controls: 任务 / 筛选 / 导出日志 and the category pills are
   primitives that pin 13px, so they need stating by hand. The tabs are excluded
   (they have their own 18px rank above) and the pills carry data-chip. */
/* The header's own controls — 导出日志 / 任务 / 筛选 — sit beside the 18px tabs,
   so the whole row takes the 栏目名 rank on a 34px control. The tabs are excluded
   (they own the 18px rank above) and the category pills carry data-chip. The sort
   dropdown behind 筛选 is a primitives menu at 13/20 with 10–11px group labels, a
   step below every card it filters: a menu that carries a group label (what 筛选
   is — the row menus and the single-row 屏蔽 menu have none) takes 16/22 rows,
   14/20 labels and an 18px check. */
body:not(:has([class*="AnXs9G_panel"])) [class*="nUhMVa_head"] button:not([class~="nUhMVa_tab"]):not([data-chip]){font-size:18px;line-height:27px;min-height:34px}
/* 筛选 sits in the sticky head's search row, not in nUhMVa_head. The Menu wrapper
   (a <hash>_root box) sits between the row and the button, so a direct-child
   selector misses it; the trigger is reached by aria-haspopup or through that
   wrapper. The search box's own clear button is neither, so it keeps its size. */
body:not(:has([class*="AnXs9G_panel"])) [class*="nUhMVa_tabSearchRow"] button[aria-haspopup],
body:not(:has([class*="AnXs9G_panel"])) [class*="nUhMVa_tabSearchRow"] > [class*="_root"] > button,
body:not(:has([class*="AnXs9G_panel"])) [class*="nUhMVa_tabSearchRow"] > button:not([data-chip]){font-size:18px;line-height:27px;min-height:34px}
/* 主题 / 收藏 mount the same FilterMenu in their own toolbar, next to the fullscreen
   toggle, so both pages need the statement against that container too. */
body:not(:has([class*="AnXs9G_panel"])) [class*="nUhMVa_themeToolbarActions"] button{font-size:18px;line-height:27px;min-height:34px}
body:not(:has([class*="AnXs9G_panel"])) [data-chip="1"]{font-size:16px;line-height:22px}
body:not(:has([class*="AnXs9G_panel"])) [role="menu"]:has([class*="_label"]:not([class*="itemLabel"])) [role="menuitem"]{font-size:16px;line-height:22px;min-height:38px}
body:not(:has([class*="AnXs9G_panel"])) [role="menu"]:has([class*="_label"]:not([class*="itemLabel"])) [class*="_label"]:not([class*="itemLabel"]){font-size:14px;line-height:20px;color:var(--dsw-alias-label-secondary)}
body:not(:has([class*="AnXs9G_panel"])) [role="menu"]:has([class*="_label"]:not([class*="itemLabel"])) [class*="_check"]:not([class*="checkbox"]){width:18px;height:18px}
/* 高级 (备份与恢复 / 诊断): the same two ranks inside the cards, and the card
   grows to hold them. The fields were on bg-layer-3, which is DARKER than the
   card fill — on paper that reads as one muddy block, so the input surface moves
   above the card instead of below it. */
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_backupCard"]{padding:18px 20px;gap:12px}
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_backupCard"] h3,
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_diagSection"] h3{font-size:18px;line-height:27px}
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_backupCard"] p,
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_setHint"],
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_backupMessage"],
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_diagRow"]{font-size:16px;line-height:22px}
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_setHint"],
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_backupMessage"]{color:var(--dsw-alias-label-secondary)}
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_setLabel"],
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_backupCheck"]{font-size:16px;line-height:22px}
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_backupCard"] button,
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_diagSection"] button,
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_setSegBtn"]{font-size:16px;line-height:22px;min-height:34px}
/* Fields. Every card on this page (本地文件 / WebDAV / GitHub Gist / 诊断) uses
   the primitives Input, whose shipped box is bg-layer-1 — the same tone as the
   card it sits on — with a 10% hairline and a label-dimmed placeholder, so on
   paper the field and its hint melted into the card. The box now sits one step
   above the card, with a real hairline, 40px height, 12px inset and the soft
   elevation; the hint ink moves from dimmed to secondary. Checkbox/radio rows
   keep their own drawing. */
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_backupInput"]{height:40px;padding:0 12px;border:1px solid var(--dsw-alias-border-l3);border-radius:var(--dsw-radius-md);background:var(--dsw-alias-markdown-code-block);box-shadow:var(--dsw-elevation-soft);--dsw-elevation-stroke-color:var(--dsw-alias-border-l2)}
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_backupInput"] input{font-size:16px;line-height:22px}
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_backupInput"] input::placeholder{color:var(--dsw-alias-label-secondary)}
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_backupInput"] svg{width:16px;height:16px}
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_setProxyInput"],
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_groupRenameField"],
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_backupCard"] select{font-size:16px;line-height:22px;padding:9px 12px;border:1px solid var(--dsw-alias-border-l3);border-radius:var(--dsw-radius-md);background:var(--dsw-alias-markdown-code-block)}
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_setProxyInput"]::placeholder,
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_groupRenameField"]::placeholder,
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_backupInput"] input::placeholder{color:var(--dsw-alias-label-secondary)}
body[data-ds-dark-theme]:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_backupInput"],
body[data-ds-dark-theme]:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_setProxyInput"],
body[data-ds-dark-theme]:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_groupRenameField"],
body[data-ds-dark-theme]:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_backupCard"] select{background:#3a332b}
/* Pager and 加载更多. Both ship on the primitives caption rank — 13–14px type, a
   0 8px inset, and 「第 x / y 页」 at 12px — so under a wall of 16–18px cards the
   whole strip read as small print. They take one control rank: 16px type on a
   34px button, page numbers as 36px-wide targets, the page-count / per-page pair
   on the same 16/22 line, and 加载更多 a step taller (38px) because it is the only
   call to action at the end of the list. */
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_pagerPages"] button,
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_pagerMeta"] button{font-size:16px;line-height:22px;min-width:36px;height:34px;min-height:34px;padding:0 12px}
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_pageInfo"],
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_pageEllipsis"]{font-size:16px;line-height:22px}
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_loadMore"] button{font-size:16px;line-height:22px;min-height:38px;padding:0 24px}
/* 已安装 → 分组视图. This view shipped its own small scale — 12px view buttons on a
   26px pill, 13px group names, 11px counts, 12px member rows — under the same 18px
   tabs and 18px card names as the rest of the market. It takes the card ranks:
   group name on the 栏目名 step, member name with it, counts / hints / member rows
   on the 摘要 step, and every button in the view (列表-分组, 新建分组, 全部展开, 分配
   到, 重命名) on the 16px / 34px control rank. */
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_viewBtn"]{font-size:16px;line-height:22px;height:34px;padding:0 14px}
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_groupName"]{font-size:18px;line-height:27px;font-weight:600}
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_groupMeta"],
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_groupHint"],
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_groupOrgHint"],
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_ungroupedDesc"],
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_ungroupedState"]{font-size:16px;line-height:22px}
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_groupMember"]{font-size:16px;line-height:22px;padding:8px 10px}
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_groupMember"] [class~="nUhMVa_nm"],
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_ungroupedRow"] > [class~="nUhMVa_nm"]{font-size:18px;line-height:27px}
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_groupBulkActions"] button,
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_groupActions"] button,
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_groupMemberAction"] button{font-size:16px;line-height:22px;min-height:34px;padding:0 16px}
/* 收藏 / 主题 result bar (共 8 个收藏, 387 款主题), the empty theme cover (暂无预览),
   the 启用中 / 已最新 state tag and the 展开全部 link all ship at 11–12px under the
   same 18px card names. They take the 摘要 rank; the state tag grows its box with
   the type so the dot + label still sit on one line, and 展开全部 takes the 工作区
   bar's ink (#26333a on paper, #e7c17b on 墨夜) instead of the grey caption ink. */
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_themeResultBar"],
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_themeCoverEmpty"]{font-size:16px;line-height:22px}
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_stateTag"]{font-size:16px;line-height:22px;min-height:26px;padding:2px 9px;border-radius:6px}
/* 已最新 / 已安装 are metaTag, a different pill from the 启用中 stateTag above —
   same 11px type, so it takes the same 16/22 box. */
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_metaTag"]{font-size:16px;line-height:22px;min-height:26px;padding:2px 9px;border-radius:6px}
body:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_descMore"]{font-size:16px;line-height:22px;color:#26333a}
body[data-ds-dark-theme]:not(:has([class*="AnXs9G_panel"])) [class~="nUhMVa_descMore"]{color:#e7c17b}
/* PARCHMENT-MARKET-END */
/* ---- 右侧栏起始页 + 链接右键菜单 ------------------------------------------ */
/* PARCHMENT-RIGHTPANE-START */
/* The right sidebar's start page lists its entries (工作区文件 / 代码审查和变更 /
   新建终端 / 浏览器 / 更多工具) as 380px cards with a 14px title and an 11px
   description — the same caption step the market pages used to carry. The entry
   carries its own business attribute (data-sidebar-right-guide-entry), so this
   rule does not depend on the module hash; the type takes the 摘要 rank and the
   icon grows with it. */
body [data-sidebar-right-guide-entry]{min-height:64px;padding:16px 22px;gap:16px}
body [class*="p2k40q_entryTitle"]{font-size:16px;line-height:22px}
/* 新建终端's title arrives as a node that carries its own smaller size, so the
   entry-title rank is enforced on whatever the plugin renders inside it. */
body [class*="p2k40q_entryTitle"] *{font-size:inherit !important;line-height:inherit !important;font-weight:inherit !important}
body [class*="p2k40q_entryDescription"]{font-size:14px;line-height:20px}
body [class*="p2k40q_entryIcon"]{width:28px;height:28px}
/* The entry icons are full-colour SVGs from four packages (yellow folder, blue
   terminal, blue globe, pale grid) next to a monochrome line icon. A filter pulls
   them to one ink — desaturate, darken, then warm it onto the brown-grey the 代码审查
   stroke icon already uses. */
body [class*="p2k40q_entryIcon"] svg{width:28px;height:28px;filter:grayscale(1) brightness(.46) sepia(.55) saturate(2.2)}
/* The terminal entry is not built from the start page's own module: it is the
   terminal package's card (its own hash, a <div> root carrying the guide-entry
   attribute around a --ghost-- button), so the rules above never reach its type.
   Scoped by the entry attribute and by the generic *_text / *_title spellings of
   that module; the description-level size goes on the text container first and the
   title rule follows, so the title wins at equal specificity. */
body [data-sidebar-right-guide-entry="terminal"] [class*="_text"]{font-size:14px;line-height:20px}
body [data-sidebar-right-guide-entry="terminal"] [class*="_desc"]{font-size:14px;line-height:20px}
body [data-sidebar-right-guide-entry="terminal"] [class*="_title"]{font-size:16px;line-height:22px}
body [data-sidebar-right-guide-entry="terminal"] [class*="_icon"],
body [data-sidebar-right-guide-entry="terminal"] [class*="_icon"] svg{width:28px;height:28px}
body [data-sidebar-right-guide-entry="terminal"] [class*="_icon"] svg{filter:grayscale(1) brightness(.46) sepia(.55) saturate(2.2)}
/* Its shortcut chip sits outside _text and keeps its own small size; the entry
   gets a base size so anything without an explicit one inherits the 摘要 rank.
   The chip is then pinned to the card's right edge (margin-left:auto) and both
   families are forced to one 13px so no entry's shortcut reads larger. */
body [data-sidebar-right-guide-entry="terminal"]{font-size:14px;line-height:20px}
body [data-sidebar-right-guide-entry] [class*="_keys_"],
body [data-sidebar-right-guide-entry] [class*="_shortcut"],
body [data-sidebar-right-guide-entry] [class*="_shortcutKeys"],
body [data-sidebar-right-guide-entry] kbd{font-size:13px;line-height:20px}
/* The chip is a sibling of icon/text, not a child of the button, and the card's own
   flex box does not hand it the leftover space (auto margins no-op there). It is
   absolutely positioned against the card's right padding instead, the same way the
   sidebar's 新会话 shortcut is pinned. */
body [data-sidebar-right-guide-entry="terminal"]{position:relative}
body [data-sidebar-right-guide-entry="terminal"] [class*="_shortcut"]{position:absolute;right:22px;top:50%;transform:translateY(-50%);margin:0}
/* The Platform overlay's back bar (用量 / 充值 pages) ships 14px system UI type on
   the secondary ink. It takes the sidebar entry's face — the display serif at 17px
   on the primary ink — so leaving a platform page reads like every other nav row. */
body [class*="MKE-pW_back"]{font-family:"寒蝉活宋体_復","思源宋体 CN SemiBold","思源宋体 CN",serif;font-size:17px;line-height:24px;height:32px;padding:0 10px;color:var(--dsw-alias-label-primary)}
/* Link / file context menus are primitives menus at 13/20 with an 11px shortcut.
   Every context menu on a page marks itself with data-context-menu; the menus the
   theme already sizes (the market's single-row 屏蔽, the filter dropdown) are not
   context menus, so they keep their own rules. Gated off the Settings panel for
   the same reason as the rest: that column owns a different scale. */
body:not(:has([class*="AnXs9G_panel"])) [role="menu"][data-context-menu] [role="menuitem"]{font-size:16px;line-height:22px;min-height:36px}
body:not(:has([class*="AnXs9G_panel"])) [role="menu"][data-context-menu] [class*="_itemIcon"]{width:18px;height:18px}
body:not(:has([class*="AnXs9G_panel"])) [role="menu"][data-context-menu] [class*="_itemIcon"] svg{width:18px;height:18px}
/* PARCHMENT-RIGHTPANE-END */
/* ---- 会话轨迹 (Trajectory) ------------------------------------------------ */
/* PARCHMENT-TRAJECTORY-START */
/* The timeline's three lane labels (输入 / 模型 / 工具) ship at 10px in
   label-caption — the faintest ink in the palette — on a 50px plot, so next to
   16px chat copy they read as a smudge. They take 12px on the secondary ink; the
   8px label boxes grow to 14px and re-centre on the three 14px-spaced lanes
   (their centres sit at 11 / 25 / 39 inside the plot). */
body [class*="tzG23a_labels"]{font-size:12px;line-height:1;color:var(--dsw-alias-label-secondary)}
body [class*="tzG23a_labels"] span{height:14px;line-height:14px}
body [class*="tzG23a_labels"] span:first-child{top:4px}
body [class*="tzG23a_labels"] span:nth-child(2){top:18px}
body [class*="tzG23a_labels"] span:nth-child(3){top:32px}
/* The trajectory page's search field is the only search box in the app whose
   placeholder is a bare 搜索 (the market's is 搜索插件，例如…, the task list's is
   搜索自动化任务), so the placeholder itself is the locator. */
body:not(:has([class*="AnXs9G_panel"])) input[placeholder="搜索"]{font-size:16px;line-height:22px}
body:not(:has([class*="AnXs9G_panel"])) input[placeholder="搜索"]::placeholder{color:var(--dsw-alias-label-secondary)}
/* The rest of the trajectory page ships one size step below the chat copy it shows:
   the table's base face is 12px, event kind tags 10px, turn labels 8px, the toolbar
   toggles 12px on 20px pills, detail-panel headings 13px. The whole view — except
   the search field, which the block above already sized — moves up one step:
   12→14, 13→15, 11→13, 10→12, 8→10, and the toolbar pills grow to 24px so 14px type
   has room. Monospace payloads (JSON, diffs, tool output) deliberately keep their
   size: they are width-bounded already and would start scrolling sideways first. */
body [class*="eciBTa_root"]{--dsh-trajectory-toolbar-height:36px;font-size:14px}
body [class*="Wd4N7W_toggle"],
body [class*="Wd4N7W_control"],
body [class*="Wd4N7W_action"]{font-size:14px;line-height:20px;height:24px;color:var(--dsw-alias-label-secondary)}
/* The toolbar's three collapse glyphs are characters (⊟ / ⊞) while 时长 is a 12px
   SVG drawn with stroke-width 1.25 — no font can make a text glyph match that line
   weight or baseline, and in a serif face the box reads as a missing-glyph tofu.
   They are replaced by masks drawn with the same viewBox, size, stroke weight and
   round caps as the clock, so the four read as one icon set. aria-pressed marks
   the fully-expanded state, which gets the boxed plus. */
body [class*="Wd4N7W_actionIcon"]{display:inline-block;width:12px;height:12px;flex:none;font-size:0;line-height:0;background-color:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='black' stroke-width='1.25' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='3' y='3' width='10' height='10' rx='2'/%3E%3Cpath d='M5.5 8h5'/%3E%3C/svg%3E") center/12px 12px no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='black' stroke-width='1.25' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='3' y='3' width='10' height='10' rx='2'/%3E%3Cpath d='M5.5 8h5'/%3E%3C/svg%3E") center/12px 12px no-repeat}
body [class*="Wd4N7W_action"][aria-pressed="true"] [class*="Wd4N7W_actionIcon"]{-webkit-mask-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='black' stroke-width='1.25' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='3' y='3' width='10' height='10' rx='2'/%3E%3Cpath d='M5.5 8h5M8 5.5v5'/%3E%3C/svg%3E");mask-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='black' stroke-width='1.25' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='3' y='3' width='10' height='10' rx='2'/%3E%3Cpath d='M5.5 8h5M8 5.5v5'/%3E%3C/svg%3E")}
body [class~="xeixwq_table"]{font-size:14px}
body [class*="xeixwq_turnLabel"]{font-size:10px;line-height:12px}
body [class*="xeixwq_kindTag"]{font-size:12px}
body [class*="xeixwq_historyLoadButton"],
body [class*="xeixwq_collapsedTurnContent"],
body [class*="xeixwq_resultPreview"],
body [class*="xeixwq_requestDetailsName"],
body [class*="xeixwq_attachmentName"],
body [class*="xeixwq_thinkingToggle"]{font-size:14px;line-height:20px}
body [class*="xeixwq_compactedSummary"],
body [class*="xeixwq_detailTab"],
body [class*="xeixwq_overview"],
body [class*="xeixwq_usageHeading"],
body [class*="xeixwq_overviewHeading"],
body [class*="xeixwq_programDescription"],
body [class*="xeixwq_schemaDescription"],
body [class*="xeixwq_toolCatalogDescription"],
body [class*="xeixwq_toolCatalogFullDescription"],
body [class*="xeixwq_noPayload"]{font-size:15px;line-height:22px}
body [class*="xeixwq_attachmentMetadata"],
body [class*="xeixwq_detailsLocation"],
body [class*="xeixwq_sourceBlockLabel"],
body [class*="xeixwq_programLanguage"]{font-size:13px;line-height:18px}
body [class*="tzG23a_earlierHistory"],
body [class*="tzG23a_empty"]{font-size:14px}
/* Monospace payloads inherit the 14px table base, which is a step too far for
   width-bounded JSON/diff bodies: they take 13px instead (still one step up from
   the shipped 12px) so they do not start scrolling sideways. */
body [class*="xeixwq_payload"],
body [class*="xeixwq_resultBlockText"],
body [class*="xeixwq_programOutput"],
body [class*="xeixwq_promptDiff"],
body [class*="xeixwq_toolUpdatePayload"]{font-size:13px;line-height:20px}
/* Turn labels. The row ships two stacked labels in one grid cell: turnLabelFull
   (第 18 轮) shown and turnLabelCompact (#18) hidden at opacity 0 / max-width 0.
   The 36px gutter the label sits in cannot hold 第 18 轮 at a readable size, so the
   compact form is the visible one — it takes 14px on the secondary ink, in a warm
   paper chip instead of the shipped cool grey-blue, and keeps the active row's own
   accent through a :not() so selection still reads. */
body [class*="xeixwq_turnLabelFull"]{display:none}
body [class*="xeixwq_turnLabelCompact"]{opacity:1;max-width:none}
body [class*="xeixwq_turnLabel"]{font-size:14px;line-height:18px;padding:1px 4px;border-radius:0 0 4px}
body [class*="xeixwq_turnLabel"]:not([class*="turnLabelActive"]){color:var(--dsw-alias-label-secondary);background:var(--dsw-alias-bg-layer-3)}
/* PARCHMENT-TRAJECTORY-END */
/* ---- 会话底栏浮层（上下文已用） ------------------------------------------ */
/* PARCHMENT-CTXMETER-START */
/* The context panel ships 12px type and three stock tints (bluish grey / violet /
   blue) for its composition bar, which sit cold against parchment. Type goes to the
   摘要 rank and the three segments take the ink–leather–gold ramp already used
   elsewhere in the theme, so the bar reads as part of the paper. */
body [class*="A6Bq1a_panel"]{width:min(300px,100vw - 24px);font-size:14px;line-height:20px}
body [class*="A6Bq1a_headline"]{font-size:15px;line-height:22px}
body [class*="A6Bq1a_figures"]{font-size:14px}
body [class*="A6Bq1a_row"]{padding:3px 0}
body [class*="A6Bq1a_bar"]{height:6px;margin:12px 0 14px}
body [class*="A6Bq1a_swatch"]{width:10px;height:10px;border-radius:3px}
body [class*="A6Bq1a_colorSystem"]{--meter-tint:#6b4426}
body [class*="A6Bq1a_colorTools"]{--meter-tint:#c9862f}
body [class*="A6Bq1a_colorMessages"]{--meter-tint:#b99a5e}
body[data-ds-dark-theme] [class*="A6Bq1a_colorSystem"]{--meter-tint:#a06a42}
body[data-ds-dark-theme] [class*="A6Bq1a_colorTools"]{--meter-tint:#e8a33d}
body[data-ds-dark-theme] [class*="A6Bq1a_colorMessages"]{--meter-tint:#e7c17b}
/* PARCHMENT-CTXMETER-END */
/* ---- 会话统计 / Token 用量 卡片（stat-dialog） ---------------------------- */
/* Same story as the context panel: the dialog ships 12px rows on tertiary ink. It
   takes the 摘要 rank, and its two-column dt/dd grid gets a little more air. */
body [class*="xXe6ja_panel"]{font-size:14px;line-height:20px}
body [class~="xXe6ja_title"]{font-size:15px;line-height:22px}
body [class~="xXe6ja_details"]{gap:8px 16px}
body [class~="xXe6ja_details"] dt,
body [class~="xXe6ja_details"] dd{font-size:14px;line-height:20px}/* An expanded turn-trigger body prints the raw notice at 12px. On paper that is
   fine print under a 14px header, so the quoted copy runs two steps up (16px) in
   italic — the slant separates the notice's own words from the card's chrome. */
body [class*="hSzSIW_content"]{font-size:16px;line-height:26px;font-style:italic}
/* 0.2.2 paints a decorative whale on the blank home as a canvas below the
   transcript. Hiding it is an opt-in preference, so the attribute is only
   written when the switch is off and the shipped home is untouched otherwise. */
html[data-parchment-hide-whale] [data-home-whale]{display:none}
/* Preference rows reuse the shipped Enter-behavior row geometry, so the General
   column keeps one rhythm; the switch is drawn here because the settings shell
   ships no switch primitive. */
/* Preference rows match the settings panel's own ranks, measured in the live
   panel rather than taken from UploadRow's module CSS: compared side by side with
   性能与用量 / 在上传 Session Log / 更新渠道, a 14/12 block rendered ~14% small
   while the primitives Switch beside it matched exactly — so the shipped rows
   draw their type from the panel's content scale (16/14 here), not from the 14/12
   in their own stylesheet. Both switches being identical is what pins the gap to
   the type scale rather than to the panel zoom. */
.dsh-parchment-page{display:grid;gap:20px;min-width:0;padding-bottom:24px;overflow-wrap:anywhere}
.dsh-parchment-page h3{font-size:17px;line-height:24px;margin:0 0 8px;color:var(--dsw-alias-label-primary)}
.dsh-parchment-card{background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l2);border-radius:14px;padding:0 16px}
.dsh-parchment-card .dsh-parchment-setting:last-child{border-bottom:0}
.dsh-parchment-card a{color:var(--dsw-alias-link);text-decoration:underline;text-underline-offset:3px}
.dsh-parchment-setting{display:flex;align-items:center;justify-content:space-between;gap:24px;padding:16px 0;border-bottom:.5px solid var(--dsw-alias-border-l2)}
.dsh-parchment-settingText{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px}
.dsh-parchment-settingTitle{font-size:16px;font-weight:400;line-height:24px;color:var(--dsw-alias-label-primary)}
.dsh-parchment-settingDesc{font-size:14px;font-weight:400;line-height:20px;color:var(--dsw-alias-label-secondary)}
/* Drawn fallback for a module table without primitives — sized to the shipped
   Switch so the column still reads as one control family. */
.dsh-parchment-switch{position:relative;flex:none;width:36px;height:20px;padding:0;border:1px solid var(--dsw-alias-border-l3);border-radius:999px;background:var(--dsw-alias-bg-layer-2);cursor:pointer;transition:background-color .16s ease,border-color .16s ease}
.dsh-parchment-switch[data-on]{background:#8a7a5a;border-color:#8a7a5a}
body[data-ds-dark-theme] .dsh-parchment-switch[data-on]{background:#a08c62;border-color:#a08c62}
.dsh-parchment-switchThumb{position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;background:var(--dsw-alias-label-tertiary);transition:transform .16s ease,background-color .16s ease}
.dsh-parchment-switch[data-on] .dsh-parchment-switchThumb{transform:translateX(16px);background:#fdf9f0}
.dsh-parchment-switch:focus-visible{outline:2px solid var(--dsw-alias-label-primary);outline-offset:2px}
/* Session header: the folder shortcut that 0.2.2 moved into the ⋯ menu. It sits
   in the utilities seat beside the price chip and keeps the shipped icon-button
   metrics (26px hit area, label ink secondary until hover). */
.dsh-parchment-openFolder{display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;margin:0 2px;padding:0;border:none;border-radius:6px;background:transparent;color:var(--dsw-alias-label-secondary);cursor:pointer}
@media (hover:hover){.dsh-parchment-openFolder:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}}
.dsh-parchment-openFolder svg{display:block;width:16px;height:16px}
`.replace(/\.([\w-]{6})_[\w-]+|\[class\*="([\w-]{6})_[\w-]+"\]/g, (selector, direct, attribute) => {
      const prefix = direct ?? attribute;
      const alias = moduleAliases[prefix];
      return alias ? `:is(${selector},${selector.replace(prefix, alias)})` : selector;
    });

    /**
     * Fold the palettes into the `{ light, dark }` pairs overrideTokens wants.
     * A name present in only one palette would go unreadable when the user flips
     * color scheme, so gaps are reported instead of silently filled.
     */
    function toPairs(light, dark) {
      const names = new Set([...Object.keys(light), ...Object.keys(dark)]);
      const pairs = {};
      const gaps = [];
      for (const name of names) {
        const l = light[name];
        const d = dark[name];
        if (l === undefined || d === undefined) {
          gaps.push(name);
          continue;
        }
        pairs[name] = { light: l, dark: d };
      }
      if (gaps.length > 0) console.warn(`[${SOURCE}] tokens missing one palette: ${gaps.join(', ')}`);
      return pairs;
    }

    const TOKENS = toPairs({ ...LIGHT, ...TYPE }, { ...DARK, ...TYPE });

    /* ---- preferences: two opt-in switches in Settings → General --------------
       Both are interface choices that have nothing to do with the palette, so
       they live in the General column as their own rows instead of a page.
       Defaults mirror the shipped app: the home whale stays on (0.2.2 paints
       it) and the folder shortcut stays off (0.2.2 does not, so a fresh install
       gains no button it did not have). Only the Client half exists, so the
       store is localStorage — no Host call, nothing to keep in sync. */

    /** localStorage key; a missing or corrupt value falls back to defaults. */
    const PREF_KEY = 'dsh-parchment-theme.preferences';
    const PREF_DEFAULTS = Object.freeze({ homeWhale: true, openFolder: false, codeItalic: true, copyMenu: false, composerMenu: false });
    /** Written on <html> only while the whale is hidden, so the shipped home is untouched. */
    const HIDE_WHALE_ATTR = 'data-parchment-hide-whale';
    /** Written on <html> only while code blocks are upright; italic stays the shipped look. */
    const UPRIGHT_CODE_ATTR = 'data-parchment-upright-code';

    let prefs = PREF_DEFAULTS;
    let prefsLoaded = false;
    const prefListeners = new Set();
    /** The lazily-injected UI context; the folder button lives at module scope, so it cannot close over apply's ctx. */
    let folderSeat = null;

    const snapshotPrefs = () => prefs;
    const subscribePrefs = (listener) => {
      prefListeners.add(listener);
      return () => prefListeners.delete(listener);
    };

    function loadPrefs(force = false) {
      if (prefsLoaded && !force) return;
      prefsLoaded = true;
      try {
        const raw = globalThis.localStorage?.getItem(PREF_KEY);
        if (raw === null || raw === undefined) return;
        const parsed = JSON.parse(raw);
        if (parsed !== null && typeof parsed === 'object') {
          prefs = {
            homeWhale: parsed.homeWhale === undefined ? PREF_DEFAULTS.homeWhale : parsed.homeWhale === true,
            openFolder: parsed.openFolder === undefined ? PREF_DEFAULTS.openFolder : parsed.openFolder === true,
            codeItalic: parsed.codeItalic === undefined ? PREF_DEFAULTS.codeItalic : parsed.codeItalic === true,
            copyMenu: parsed.copyMenu === true,
            composerMenu: parsed.composerMenu === true,
          };
        }
      } catch {
        // Storage disabled or the value is not JSON: keep the shipped defaults.
      }
    }

    function writePrefs() {
      try {
        globalThis.localStorage?.setItem(PREF_KEY, JSON.stringify(prefs));
      } catch {
        // Private mode or a full quota: the switch still applies for this page life.
      }
    }

    /** Mirror the two markup choices onto <html>; an absent attribute restores the shipped look. */
    function applyPrefs() {
      const root = globalThis.document?.documentElement;
      if (root === null || root === undefined) return;
      if (prefs.homeWhale) root.removeAttribute(HIDE_WHALE_ATTR);
      else root.setAttribute(HIDE_WHALE_ATTR, '');
      if (prefs.codeItalic) root.removeAttribute(UPRIGHT_CODE_ATTR);
      else root.setAttribute(UPRIGHT_CODE_ATTR, '');
    }

    function setPref(name, value) {
      if (prefs[name] === value) return;
      prefs = { ...prefs, [name]: value };
      writePrefs();
      applyPrefs();
      for (const listener of prefListeners) listener();
    }

    /** Subscribe a component to the preference snapshot. */
    function usePrefs() {
      return React.useSyncExternalStore(subscribePrefs, snapshotPrefs, snapshotPrefs);
    }

    const h = React.createElement;

    /** The shipped switch; null only when the module table does not expose primitives. */
    let PrimitivesSwitch = null;
    let CopyMenu = null;
    let CopyIcon = null;
    let whalePath;
    try {
      const primitives = require('@deepseek-ai/dsh-client-ui-primitives');
      PrimitivesSwitch = primitives?.Switch ?? null;
      CopyMenu = primitives?.Menu ?? null;
      CopyIcon = primitives?.IconCopyOutlineRegular ?? null;
      whalePath = primitives?.FISH_LOGO_PATH;
    } catch {
      PrimitivesSwitch = null;
    }

    /**
     * One preference row. The shipped General rows pair a 14/12px label block
     * with the primitives `Switch`, so this row uses the same component when the
     * module table exposes it — a drawn stand-in would be a different size and
     * read as a foreign control next to 在上传 Session Log / 更新渠道. The drawn
     * fallback only exists for a module table without primitives.
     */
    function PreferenceRow({ title, description, checked, onChange }) {
      const control = PrimitivesSwitch
        ? h(PrimitivesSwitch, { checked, label: title, onChange })
        : h('button', {
          type: 'button',
          role: 'switch',
          'aria-checked': checked ? 'true' : 'false',
          className: 'dsh-parchment-switch',
          'data-on': checked ? '' : undefined,
          onClick: () => { onChange(!checked); },
        }, h('span', { className: 'dsh-parchment-switchThumb', 'aria-hidden': 'true' }));
      return h('div', { className: 'dsh-parchment-setting' },
        h('div', { className: 'dsh-parchment-settingText' },
          h('div', { className: 'dsh-parchment-settingTitle' }, title),
          h('div', { className: 'dsh-parchment-settingDesc' }, description)),
        control);
    }

    // Persist only the opt-ins, never selections or clipboard data.
    const setTrial = value => setPref('copyMenu', value === true);
    const trialSnapshot = () => prefs.copyMenu;
    const useTrial = () => usePrefs().copyMenu;
    function TrialSetting({ t }) {
      const checked = useTrial();
      return !CopyMenu ? null : h(PreferenceRow, {
        title: t('copy.title'), description: t('copy.desc'), checked, onChange: setTrial,
      });
    }
    const excluded = [
      'a','button','input','select','textarea','[contenteditable]','[role="textbox"]','[role="link"]',
      '[role="button"]','[role="menu"]','[data-context-menu-trigger]','[data-text-interaction-exclude]',
      'pre','code','img','picture','canvas','svg','video','audio','iframe','object','embed','webview',
      'table','math','.katex','[data-streaming]','[data-variant="think"]','[data-step-process-body]',
      '[data-turn-process-inline]','[data-code-block-banner]','[hidden]','[inert]','[aria-hidden="true"]',
    ].join(',');
    function copyTarget(event) {
      if (!prefs.copyMenu || !event.isTrusted || event.defaultPrevented || !event.cancelable || event.button !== 2 ||
          event.shiftKey || event.ctrlKey || event.altKey || event.metaKey || event.pointerType === 'touch' ||
          !(event.target instanceof HTMLElement) || event.target.closest(excluded) ||
          document.querySelector('[role="menu"], [aria-modal="true"]')) return null;
      const source = event.target.closest('[data-text-interaction-source]');
      const row = source?.closest('[data-chat-flow-kind]');
      if (!row?.closest('[data-chat-flow]') || !row.hasAttribute('data-chat-turn') ||
          !(row.dataset.chatFlowKind === 'assistant-step' ||
            (row.dataset.chatFlowKind === 'user' && source.hasAttribute('data-message-bubble')))) return null;
      const selection = document.getSelection();
      if (!selection || selection.rangeCount !== 1 || selection.isCollapsed) return null;
      const range = selection.getRangeAt(0);
      if (![range.startContainer, range.endContainer].every(node => node.nodeType === Node.TEXT_NODE &&
          node.parentElement?.closest('[data-text-interaction-source]') === source && !node.parentElement.closest(excluded))) return null;
      for (const el of source.querySelectorAll(excluded + ',[data-text-interaction-source]')) {
        if (range.intersectsNode(el)) return null;
      }
      const x = event.clientX, y = event.clientY;
      if (![...range.getClientRects()].some(r => x >= r.left && x < r.right && y >= r.top && y < r.bottom)) return null;
      const caret = document.caretPositionFromPoint?.(x, y);
      if (!caret || caret.offsetNode.nodeType !== Node.TEXT_NODE || !range.isPointInRange(caret.offsetNode, caret.offset)) return null;
      const focus = document.activeElement;
      if (!focus || focus.closest('input,textarea,select,[contenteditable],[role="textbox"],iframe') ||
          !document.queryCommandEnabled?.('copy') || typeof document.execCommand !== 'function') return null;
      // Store endpoints, not a live Range that could silently follow replacement text.
      const { anchorNode, anchorOffset, focusNode, focusOffset } = selection;
      const current = () => {
        const s = document.getSelection();
        return prefs.copyMenu && source.isConnected && source.getClientRects().length > 0 && s?.rangeCount === 1 &&
          !s.isCollapsed && s.anchorNode === anchorNode && s.anchorOffset === anchorOffset &&
          s.focusNode === focusNode && s.focusOffset === focusOffset;
      };
      return { source, focus, current, point: { x, y } };
    }
    const useComposerTrial = () => usePrefs().composerMenu;
    const setComposerTrial = value => setPref('composerMenu', value === true);
    function ComposerTrialSetting({ t }) {
      const checked = useComposerTrial();
      return !CopyMenu ? null : h(PreferenceRow, {
        title: t('edit.title'), description: t('edit.desc'), checked, onChange: setComposerTrial,
      });
    }
    const editCommands = [
      ['undo', 'Z', 'M9 4 4 9l5 5M4 9h10a6 6 0 0 1 0 12h-4'],
      ['redo', 'Y', 'M15 4l5 5-5 5M20 9H10a6 6 0 0 0 0 12h4'],
      ['cut', 'X', 'M9 6a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM9 18a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM8 8l13 12M8 16 21 4'],
      ['copy', 'C', 'M9 9h12v12H9ZM15 6V3H3v12h3'],
      ['paste', 'V', 'M8 5H5v16h14V5h-3M8 3h8v4H8ZM9 12h6M9 16h4'],
      ['selectAll', 'A', 'M3 7V3h4M10 3h4M17 3h4v4M21 10v4M21 17v4h-4M14 21h-4M7 21H3v-4M3 14v-4M8 8h8v8H8Z'],
    ];
    async function pasteDraft(clipboard, valid, insert) {
      if (!valid()) return false;
      const text = await clipboard.readText();
      return Boolean(text && valid() && insert(text));
    }
    // Browser undo state does not reflect Lexical's history. Ask the focused editor
    // once via beforeinput; never replay through execCommand or keep a draft copy.
    async function requestHistory(source, id) {
      const inputType = id === 'undo' ? 'historyUndo' : 'historyRedo';
      const event = new InputEvent('beforeinput', { inputType, bubbles: true, cancelable: true });
      if (event.inputType !== inputType) return false;
      let changed = false;
      const changes = new MutationObserver(() => { changed = true; });
      changes.observe(source, { childList: true, characterData: true, subtree: true });
      try {
        source.dispatchEvent(event);
        // A consumed event alone does not imply a history entry existed.
        await Promise.resolve();
        return changed || changes.takeRecords().length > 0;
      } finally { changes.disconnect(); }
    }
    function editItems(t, available, clipboard, editorHistory = false) {
      if (editorHistory) { available.add('undo'); available.add('redo'); }
      if (typeof clipboard?.readText === 'function') available.add('paste');
      if (!available.size) return null;
      const items = [];
      for (const [id, key, d] of editCommands) {
        if (id === 'cut' || id === 'selectAll') items.push({ type: 'separator', id: 'before-' + id });
        const icon = id === 'copy' && CopyIcon ? h(CopyIcon, { size: 18, 'aria-hidden': true }) :
          h('svg', { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
            strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }, h('path', { d }));
        items.push({ id, label: t('edit.' + id), icon, disabled: !available.has(id),
          shortcut: { keys: ['Ctrl', '+', key], aria: 'Control+' + key } });
      }
      if (!available.has('paste')) items.push({ type: 'label', id: 'native', text: t('edit.native') });
      return items;
    }
    function composerGesture(e) {
      return prefs.composerMenu && e.isTrusted && e.cancelable && !e.defaultPrevented && e.button === 2 &&
        !e.shiftKey && !e.ctrlKey && !e.altKey && !e.metaKey && (!e.pointerType || e.pointerType === 'mouse');
    }
    function composerTarget(e, t) {
      if (!composerGesture(e) || !(e.target instanceof HTMLElement)) return null;
      const source = e.target.closest('[data-composer-input][role="textbox"][contenteditable="true"]');
      if (!source || source !== document.activeElement || !source.closest('[data-composer-seat]') ||
          e.target.closest('button,a,input,textarea,[contenteditable="false"],[data-context-menu-trigger]') ||
          source.querySelector('[contenteditable="false"],[data-lexical-decorator],img,video') ||
          document.querySelector('[role="menu"],[aria-modal="true"]') || typeof document.execCommand !== 'function') return null;
      const s = document.getSelection();
      if (s?.rangeCount !== 1 || !source.contains(s.anchorNode) || !source.contains(s.focusNode)) return null;
      const { anchorNode, anchorOffset, focusNode, focusOffset } = s;
      const current = () => {
        const live = document.getSelection();
        return prefs.composerMenu && source.isConnected && source.isContentEditable && source.getClientRects().length > 0 &&
          live?.rangeCount === 1 && live.anchorNode === anchorNode && live.anchorOffset === anchorOffset &&
          live.focusNode === focusNode && live.focusOffset === focusOffset;
      };
      const can = id => {
        if ((id === 'copy' || id === 'cut') && s.isCollapsed) return false;
        if (id === 'selectAll' && !source.textContent.length) return false;
        try { return document.queryCommandEnabled(id); } catch { return false; }
      };
      const available = new Set(editCommands.map(([id]) => id).filter(can));
      // Capability check only. Read plain text strictly on explicit Paste activation.
      const clipboard = typeof DataTransfer === 'function' && typeof ClipboardEvent === 'function'
        ? navigator.clipboard : null;
      const editorHistory = source.matches('[data-lexical-editor="true"]') && typeof InputEvent === 'function';
      const items = editItems(t, available, clipboard, editorHistory);
      if (!items) return null;
      return { source, focus: source, current, items, point: { x: e.clientX, y: e.clientY },
        run(id) {
          if (!available.has(id) || !current()) return false;
          if (document.activeElement?.closest('.parchment-copy-menu')) source.focus({ preventScroll: true });
          const valid = () => document.activeElement === source && document.hasFocus() && current() &&
            !source.querySelector('[contenteditable="false"],[data-lexical-decorator],img,video');
          if (!valid()) return false;
          if (editorHistory && (id === 'undo' || id === 'redo')) return requestHistory(source, id);
          if (id !== 'paste' || can('paste')) return can(id) && document.execCommand(id);
          // Route through the composer’s normal paste handler, not innerHTML or direct DOM edits.
          return pasteDraft(clipboard, valid, text => {
            const data = new DataTransfer();
            data.setData('text/plain', text);
            const paste = new ClipboardEvent('paste', { clipboardData: data, bubbles: true, cancelable: true });
            source.dispatchEvent(paste);
            return paste.defaultPrevented;
          });
        } };
    }
    function TrialOverlay({ t }) {
      const prose = useTrial();
      const composer = useComposerTrial();
      const enabled = prose || composer;
      const [target, show] = React.useState(null);
      const [failed, fail] = React.useState(false);
      const close = React.useCallback(() => show(null), []);
      React.useEffect(() => {
        if (!enabled || !CopyMenu) { close(); fail(false); return; }
        close(); fail(false);
        let composing = false;
        const start = () => { composing = true; };
        const end = () => { composing = false; };
        const open = event => {
          close(); fail(false);
          if (composing || event.shiftKey) return;
          let next;
          try { next = composerTarget(event, t) ?? copyTarget(event); } catch { return; }
          if (!next) return;
          event.preventDefault();
          show(next);
        };
        window.addEventListener('contextmenu', open);
        window.addEventListener('compositionstart', start, true);
        window.addEventListener('compositionend', end, true);
        return () => {
          window.removeEventListener('contextmenu', open);
          window.removeEventListener('compositionstart', start, true);
          window.removeEventListener('compositionend', end, true);
        };
      }, [enabled, prose, composer, close, t]);
      React.useEffect(() => {
        if (!failed) return;
        const id = setTimeout(() => fail(false), 4500);
        return () => clearTimeout(id);
      }, [failed]);
      React.useLayoutEffect(() => {
        if (!enabled || !target) return;
        const controller = new AbortController();
        const options = { signal: controller.signal, capture: true };
        const check = () => { if (!target.current()) close(); };
        const observer = new MutationObserver(close);
        observer.observe(target.source, { childList: true, subtree: true, characterData: true });
        const visibility = new IntersectionObserver(entries => {
          if (entries.some(entry => !entry.isIntersecting)) close();
        });
        visibility.observe(target.source);
        window.addEventListener('pointerdown', e => {
          if (!e.target.closest?.('.parchment-copy-menu')) close();
        }, options);
        document.addEventListener('selectionchange', check, options);
        window.addEventListener('blur', close, { signal: controller.signal });
        window.addEventListener('resize', close, options);
        window.addEventListener('scroll', close, options);
        // The stock menu activates a focused item on Tab. Here Tab only dismisses.
        window.addEventListener('keydown', e => {
          if (e.key === 'Tab') { e.preventDefault(); e.stopPropagation(); close(); }
        }, options);
        document.addEventListener('mousedown', e => {
          if (e.target.closest?.('.parchment-copy-menu')) e.preventDefault();
        }, options);
        return () => {
          controller.abort(); observer.disconnect(); visibility.disconnect();
          if (document.activeElement?.closest('.parchment-copy-menu') && target.focus.isConnected)
            target.focus.focus({ preventScroll: true });
        };
      }, [enabled, target, close]);
      if (!enabled || !CopyMenu) return null;
      if (failed) return h('div', { role: 'alert', style: { position: 'fixed', bottom: 32, left: '25%',
        background: 'var(--dsw-alias-bg-layer-1)', color: 'var(--dsw-alias-label-primary)', padding: 12, zIndex: 9999 } }, t(failed));
      if (!target) return null;
      if (target.items) {
        const select = async id => {
          close();
          try { if (await target.run(id)) return; } catch { /* Clipboard access may be denied. */ }
          if (!prefs.composerMenu) return;
          if (id === 'undo' || id === 'redo') fail('edit.historyUnchanged');
          else fail(id === 'paste' ? 'edit.pasteFailed' : 'edit.failed');
        };
        return h(CopyMenu, { open: true, anchor: null, portal: true, contextual: true, autoFocus: true,
          anchorPoint: target.point, listClassName: 'parchment-copy-menu', onClose: close,
          items: target.items, onSelect: select });
      }
      const copy = () => {
        let ok = false;
        try { ok = target.current() && document.queryCommandEnabled('copy') && document.execCommand('copy'); }
        catch { /* Never replace rich clipboard content with a plain-text approximation. */ }
        close(); if (!ok) fail('copy.failed');
      };
      return h(CopyMenu, { open: true, anchor: null, portal: true, contextual: true, autoFocus: true,
        anchorPoint: target.point, listClassName: 'parchment-copy-menu', onClose: close,
        items: [{
          id: 'copy', label: t('copy.action'),
          icon: CopyIcon ? h(CopyIcon, { size: 18, 'aria-hidden': true }) : undefined,
          shortcut: { keys: ['Ctrl', '+', 'C'], aria: 'Control+C' },
        }], onSelect: copy });
    }

    /** General → the home whale decoration. */
    function HomeWhaleSetting({ t }) {
      const state = usePrefs();
      return h(PreferenceRow, {
        title: t('setting.whale.title'),
        description: t('setting.whale.desc'),
        checked: state.homeWhale,
        onChange: (next) => { setPref('homeWhale', next); },
      });
    }

    /** General → the session-header folder shortcut. */
    function OpenFolderSetting({ t }) {
      const state = usePrefs();
      return h(PreferenceRow, {
        title: t('setting.folder.title'),
        description: t('setting.folder.desc'),
        checked: state.openFolder,
        onChange: (next) => { setPref('openFolder', next); },
      });
    }

    function CodeItalicSetting({ t }) {
      return h(PreferenceRow, {
        title: t('setting.codeItalic.title'), description: t('setting.codeItalic.desc'),
        checked: usePrefs().codeItalic, onChange: next => setPref('codeItalic', next),
      });
    }

    function ScrollIcon({ size = 20 }) {
      return h('svg', { width: size, height: size, viewBox: '0 0 24 24', 'aria-hidden': true,
        fill: 'none', stroke: 'currentColor', strokeWidth: 1.65, strokeLinecap: 'round', strokeLinejoin: 'round' },
        h('rect', { x: 4, y: 2.5, width: 16, height: 4, rx: 2 }),
        h('rect', { x: 4, y: 17.5, width: 16, height: 4, rx: 2 }),
        h('path', { d: 'M2 4.5h2m16 0h2M2 19.5h2m16 0h2M6 6.5v11M18 6.5v11M9 10h6M9 14h4' }));
    }
    // Match the registry's display rule: a named override owns its copy even
    // when it reuses a shipped id. Never infer identity from a translated name alone.
    function presetPlan(presets, visible, t) {
      const keys = new Map([['standard','Standard'],['chat','Chat'],['ptc','Ptc'],['minimal','Minimal'],['cordis','Cordis']]);
      const rows = presets.filter(p => p.broken === undefined).map(p => {
        const key = p.name === undefined && keys.get(p.id);
        return { id: p.id, built: !!key, default: p.isDefault,
          name: key ? t('preset' + key + 'Name') : p.name ?? p.id,
          desc: key ? t('preset' + key + 'Description') : p.description ?? t('noDescription') };
      });
      const options = rows.length === visible.length ? rows : rows.filter(p => !(p.built && ['ptc','minimal'].includes(p.id)));
      if (options.length !== visible.length || options.some((p,i) => p.name !== visible[i].name || p.desc !== visible[i].desc)) return null;
      return options;
    }

    function presetMenus(seat) {
      if (!whalePath || typeof MutationObserver === 'undefined' || !document.body) return;
      const trigger = 'button.m2hUqa_seat[aria-expanded=true]';
      const item = '._1k1NUG_item';
      let active, disposed = false;
      const labels = {
        zh:['自定义','内置','默认'], en:['Custom','Built-in','Default'], ja:['カスタム','組み込み','既定'],
        es:['Personalizados','Integrados','Predeterminado'], fr:['Personnalisés','Intégrés','Par défaut'],
        de:['Eigene','Integriert','Standard'], ru:['Пользовательские','Встроенные','По умолчанию'], pt:['Personalizados','Integrados','Padrão'],
      };
      function enhance(view, rows, plan) {
        const copy = labels[document.documentElement.lang.split('-')[0]] ?? labels.en;
        const tip = document.createElement('div');
        tip.dataset.parchmentTip = ''; tip.setAttribute('aria-hidden','true');
        const hide = () => tip.remove();
        const show = e => {
          const row = e.target.closest('button[role=menuitem]');
          if (!row || !view.contains(row)) return hide();
          const desc = row.querySelector('._1k1NUG_itemDesc');
          if (!desc) return;
          tip.textContent = desc.textContent;
          document.body.append(tip);
          const box = view.closest('[role=menu]').getBoundingClientRect(), rect = row.getBoundingClientRect();
          const w = tip.offsetWidth, h = tip.offsetHeight;
          let x = box.right + 8, y = rect.top + (rect.height - h) / 2;
          if (x + w > innerWidth - 8) x = box.left - w - 8;
          if (x < 8) {
            x = Math.max(8, Math.min(rect.left, innerWidth - w - 8));
            y = rect.bottom + h + 12 < innerHeight ? rect.bottom + 6 : rect.top - h - 6;
          }
          tip.style.left = x + 'px'; tip.style.top = Math.max(8, Math.min(y, innerHeight - h - 8)) + 'px';
        };
        const ordered = rows.map((wrap,i) => ({wrap, p:plan[i]})).sort((a,b) => Number(a.p.built)-Number(b.p.built));
        const focused = document.activeElement;
        view.dataset.parchmentPresets = '';
        view.style.setProperty('--parchment-whale', `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 23.16 17.04"><path fill-rule="evenodd" d="${whalePath}"/></svg>`)}")`);
        // Native Menu enumerates buttons in DOM order for arrows, Home/End and Tab.
        // Move only sibling wrappers; do not clone buttons or replace their handlers.
        ordered.forEach(({wrap,p},i) => {
          const cell = wrap.querySelector(item);
          if (!i || ordered[i-1].p.built !== p.built) wrap.dataset.parchmentGroup = copy[Number(p.built)];
          cell.toggleAttribute('data-parchment-scroll',!p.built);
          cell.dataset.parchmentId = p.id;
          if (p.default) cell.parentElement.dataset.parchmentDefault = copy[2];
          if (view.children[i] !== wrap) view.insertBefore(wrap,view.children[i]);
        });
        const events = [['pointerover',show],['focusin',show],['pointerleave',hide],['focusout',hide],['scroll',hide]];
        for (const [name,fn] of events) view.addEventListener(name,fn);
        window.addEventListener('resize',hide);
        if (view.contains(focused)) { focused.focus({preventScroll:true}); show({target:focused}); }
        return () => {
          hide(); window.removeEventListener('resize',hide);
          for (const [name,fn] of events) view.removeEventListener(name,fn);
          delete view.dataset.parchmentPresets; view.style.removeProperty('--parchment-whale');
          rows.forEach((wrap,i) => {
            delete wrap.dataset.parchmentGroup;
            const cell = wrap.querySelector(item);
            if (cell) { delete cell.dataset.parchmentScroll; delete cell.dataset.parchmentId; delete cell.parentElement.dataset.parchmentDefault; }
            if (view.isConnected && wrap.parentNode === view && view.children[i] !== wrap) view.insertBefore(wrap,view.children[i]);
          });
        };
      }
      // Never reorder an already painted popup under the pointer. Warm the
      // roster before opening; a cold or mismatched open stays native throughout.
      let roster, pending, generation = 0;
      function warm() {
        if (disposed || pending) return;
        const version = generation;
        pending = Promise.resolve().then(() => seat.remote.agentPresets.list()).then(result => {
          if (!disposed && version === generation && result.ok) roster = result.value.presets;
        }).catch(() => {}).finally(() => { if (version === generation) pending = null; });
      }
      function invalidate() {
        generation++; roster = pending = null; warm();
      }
      const offSettings = seat.remote.$on?.('settings/document-updated', ns => {
        if (ns === 'agent-preset-registry') invalidate();
      });
      const offReset = seat.on?.('connection/reset', invalidate);
      warm();
      function scan() {
        const anchor = document.querySelector(trigger);
        const menus = anchor ? document.querySelectorAll('[role=menu] .i9XceG_viewport:has(._1k1NUG_item)') : [];
        const view = menus.length === 1 ? menus[0] : null;
        if (active && active.view === view && active.anchor === anchor) return;
        active?.undo?.(); active = null;
        if (!view) return;
        const token = active = {view,anchor};
        try {
          if (!roster) return;
          const rows = Array.from(view.children);
          if (!rows.length || rows.some(r => !r.matches('.i9XceG_itemWrap') || !r.querySelector('button[role=menuitem] ._1k1NUG_item'))) return;
          const visible = rows.map(r => ({name:r.querySelector('._1k1NUG_itemName')?.textContent,desc:r.querySelector('._1k1NUG_itemDesc')?.textContent}));
          const plan = presetPlan(roster,visible,seat.locale.bind('settings.agentPreset'));
          if (plan) token.undo = enhance(view,rows,plan);
        } catch { /* A missing dictionary must not break native selection. */ }
        finally { warm(); }
      }
      const observer = new MutationObserver(records => {
        if (active && (!active.view.isConnected || !active.anchor.matches(trigger))) return scan();
        for (const r of records) {
          if (r.type === 'attributes' && r.target.matches('.m2hUqa_seat,.i9XceG_list')) return scan();
          for (const n of r.addedNodes) if (n.nodeType === 1 && (n.matches(item) || n.querySelector(item))) return scan();
        }
      });
      observer.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-expanded','role']});
      scan();
      return () => { disposed = true; observer.disconnect(); offSettings?.(); offReset?.(); active?.undo?.(); };
    }

    function ParchmentSettings({ t }) {
      const group = (key, ...rows) => h('section', null, h('h3', null, t(key)),
        h('div', { className: 'dsh-parchment-card' }, ...rows));
      return h('div', { className: 'dsh-parchment-page' },
        group('page.appearance', h(HomeWhaleSetting, { t }), h(CodeItalicSetting, { t })),
        group('page.interaction', h(OpenFolderSetting, { t }), h(TrialSetting, { t }), h(ComposerTrialSetting, { t }),
          h('div', { className: 'dsh-parchment-setting' }, h('div', { className: 'dsh-parchment-settingDesc' }, t('page.nativeHint')))),
        group('page.about', h(RuntimeVersion, { t }),
          h('div', { className: 'dsh-parchment-setting' },
            h('div', { className: 'dsh-parchment-settingDesc' }, t('page.fonts'), ' ',
              h('a', { href: 'https://github.com/nacivageer/dsh-parchment-theme#字体',
                target: '_blank', rel: 'noopener noreferrer', style: { display: 'inline-block' },
              }, t('page.github'))))));
    }

    /** Outlined folder, drawn inline so the button never depends on a primitive build hash. */
    function FolderIcon() {
      return h('svg', { viewBox: '0 0 16 16', width: 16, height: 16, fill: 'none', 'aria-hidden': 'true' },
        h('path', {
          d: 'M2 4.6A1.6 1.6 0 0 1 3.6 3h2.06c.42 0 .82.17 1.12.47l.74.74c.3.3.7.47 1.12.47h3.76A1.6 1.6 0 0 1 14 6.28v5.12A1.6 1.6 0 0 1 12.4 13H3.6A1.6 1.6 0 0 1 2 11.4V4.6Z',
          stroke: 'currentColor',
          strokeWidth: 1.2,
          strokeLinejoin: 'round',
        }));
    }

    /** Ask the Host desktop to reveal the folder; silently does nothing without a desktop bridge. */
    function revealWorkspace(path) {
      const remote = folderSeat?.remote?.session;
      const open = remote?.openWorkspacePath;
      if (typeof open !== 'function') return;
      try {
        const result = open.call(remote, { path, action: 'reveal' });
        if (result !== null && typeof result?.catch === 'function') result.catch(() => {});
      } catch {
        // The Host refused the call; the menu entry in ⋯ remains the fallback.
      }
    }

    /**
     * Session-header folder shortcut. Registered unconditionally and renders
     * null while the preference is off — re-registering the slot on every
     * toggle would churn the header's registration ledger.
     */
    function OpenFolderButton({ sessionId, useSessions, t }) {
      const state = usePrefs();
      const cwd = useSessions((sessions) => (
        sessionId === undefined ? undefined : sessions.byId[sessionId]?.cwd
      ));
      if (!state.openFolder || cwd === undefined || cwd === null || cwd === '') return null;
      const label = t('openFolder.hint');
      return h('button', {
        type: 'button',
        className: 'dsh-parchment-openFolder',
        title: label,
        'aria-label': label,
        onClick: () => { revealWorkspace(cwd); },
      }, h(FolderIcon));
    }

    /** Shop copy lives in locale/*.json; runtime copy is carried here like the accent labels. */
    const NS = 'parchment';
    const PREF_COPY = {
      en: {
        'page.title': 'Parchment', 'page.appearance': 'Appearance & typography',
        'page.interaction': 'Interface & interaction', 'page.about': 'About Parchment',
        'page.fonts': 'Recommended fonts: Source Han Serif CN, 寒蝉活宋体_復 and 猫啃网故障宋. Reload after installing.',
        'page.github': 'Font guide on GitHub ↗',
        'edit.title': 'Chat input menu',
        'runtime.label': 'Parchment loaded:',
        'edit.desc': 'Use the Parchment menu to edit plain text drafts.',
        'page.nativeHint': 'Shift + right-click opens the native menu. Use Ctrl+V to paste images or files into the chat input.',
        'edit.native': 'Native menu: Shift + right-click',
        'edit.pasteFailed': 'Could not paste text. Press Ctrl+V or Shift + right-click for the native menu.',
        'edit.historyUnchanged': 'No text change detected. The history may be empty.',
        'edit.failed': 'Command unavailable. Use Shift + right-click for the native menu.',
        'edit.undo': 'Undo', 'edit.redo': 'Redo', 'edit.cut': 'Cut', 'edit.copy': 'Copy',
        'edit.paste': 'Paste', 'edit.selectAll': 'Select all',
        'copy.title': 'Selected text copy menu',
        'copy.desc': 'Right-click selected chat text to show the Parchment copy menu.',
        'copy.action': 'Copy',
        'copy.failed': 'Copy failed. Check the selection and press Ctrl+C.',
        'setting.whale.title': 'Home whale animation',
        'setting.whale.desc': 'Click empty space on the New Session page to animate a whale made of code.',
        'setting.folder.title': 'Open workspace folder button',
        'setting.folder.desc': 'Show a title bar button that opens the current workspace in your file manager.',
        'setting.codeItalic.title': 'Italic code blocks',
        'setting.codeItalic.desc': 'Use italics in code blocks. Turn off for upright text.',
        'openFolder.hint': 'Open workspace folder',
      },
      zh: {
        'page.title': '羊皮纸主题', 'page.appearance': '外观与排版',
        'page.interaction': '界面与交互', 'page.about': '关于主题',
        'page.fonts': '推荐字体：思源宋体 CN、寒蝉活宋体_復、猫啃网故障宋。安装后请刷新页面。',
        'page.github': '查看字体说明（GitHub）↗',
        'edit.title': '聊天输入栏右键菜单',
        'runtime.label': '羊皮纸当前加载版本：',
        'edit.desc': '在输入栏中使用羊皮纸右键菜单编辑纯文字草稿。',
        'page.nativeHint': '按住 Shift 右键可打开原生菜单。在输入栏粘贴图片或文件时也可用 Ctrl+V。',
        'edit.native': '原生菜单：Shift + 右键',
        'edit.pasteFailed': '未能粘贴文字，请按 Ctrl+V 或用 Shift + 右键打开原生菜单。',
        'edit.historyUnchanged': '未检测到文字变化，可能没有可用的编辑记录。',
        'edit.failed': '命令未执行，请按住 Shift 右键使用原生菜单。',
        'edit.undo': '撤销', 'edit.redo': '重做', 'edit.cut': '剪切', 'edit.copy': '复制',
        'edit.paste': '粘贴', 'edit.selectAll': '全选',
        'copy.title': '正文选区复制菜单',
        'copy.desc': '选中聊天正文后，右键显示羊皮纸样式的「复制」菜单。',
        'copy.action': '复制',
        'copy.failed': '复制未成功，请检查选区后按 Ctrl+C。',
        'setting.whale.title': '首页鲸鱼动画',
        'setting.whale.desc': '点击新会话页的空白处，播放由代码字符组成的鲸鱼动画。',
        'setting.folder.title': '打开工作区文件夹按钮',
        'setting.folder.desc': '在会话标题栏显示按钮，点击可在文件资源管理器中打开当前工作区。',
        'setting.codeItalic.title': '代码块斜体',
        'setting.codeItalic.desc': '用斜体显示代码块正文，关闭后恢复正体。',
        'openFolder.hint': '在文件资源管理器中打开工作区',
      },
    };

    /** The labels that carry an accent ink, in the app's zh and en copy. */
    const squash = (value) => value.replace(/\s+/g, '');
    const CREATOR_LABELS = new Set(['创造模式', 'Creator mode'].map(squash));
    const FULL_ACCESS_LABELS = new Set(['完全权限', 'Full access'].map(squash));
    const DANGER_LABELS = new Set(['退出登录', 'Sign out', 'Log out'].map(squash));
    /** The market card's single-row menu: blocking removes the plugin from 发现. */
    const BLOCK_LABELS = new Set(['屏蔽', 'Hide'].map(squash));
    const ACCENT_ATTR = 'data-dsh-accent';
    /** Classes worth rescanning for; a mutation elsewhere never schedules a pass. */
    const ACCENT_SCOPE = '[class*="m2hUqa_"], [class*="dscfja_"], [class*="_86kJGG_trigger"], [role="menuitem"]';

    /**
     * Mark the elements whose *text* is one of the accent labels. The document
     * stylesheet then colours them, so the rule stays independent of build
     * hashes for the value it paints.
     */
    function paintAccents(root) {
      const mark = (element, matches, value) => {
        if (matches) element.setAttribute(ACCENT_ATTR, value);
        else element.removeAttribute(ACCENT_ATTR);
      };
      const text = (element) => squash(element.textContent);
      for (const seat of root.querySelectorAll('[class*="m2hUqa_seat"]')) {
        if (seat.tagName !== 'BUTTON') continue;
        const label = seat.querySelector('[class*="m2hUqa_seatLabel"]');
        mark(seat, label !== null && CREATOR_LABELS.has(text(label)), 'creator');
      }
      for (const name of root.querySelectorAll('[class*="m2hUqa_itemName"]')) {
        mark(name, CREATOR_LABELS.has(text(name)), 'creator');
      }
      for (const label of root.querySelectorAll('[class*="dscfja_label"]')) {
        mark(label, CREATOR_LABELS.has(text(label)), 'creator');
      }
      for (const trigger of root.querySelectorAll('button[class*="_86kJGG_trigger"]')) {
        const label = trigger.querySelector('[class*="_86kJGG_triggerLabel"]');
        mark(trigger, label !== null && FULL_ACCESS_LABELS.has(text(label)), 'full-access');
      }
      // The permission menu repeats the same names as plain primitives items.
      // Tagging the row itself lets its check mark follow the same ink.
      for (const item of root.querySelectorAll('[role="menuitem"]')) {
        const name = item.querySelector('[class*="m2hUqa_itemName"]');
        const label = item.querySelector('[class*="_itemLabel"]');
        const labelText = label === null ? '' : text(label);
        if (name !== null && CREATOR_LABELS.has(text(name))) {
          mark(item, true, 'creator');
        } else if (label !== null && FULL_ACCESS_LABELS.has(labelText)) {
          mark(item, true, 'full-access');
        } else if (label !== null && DANGER_LABELS.has(labelText)) {
          mark(item, true, 'danger');
        } else if (label !== null && BLOCK_LABELS.has(labelText)) {
          mark(item, true, 'block');
        } else {
          mark(item, false, '');
        }
      }
    }

    return {
      inject: ['theme'],
      apply(ctx) {
        // The palette is the product; the two preference switches are extras.
        // Anything that can fail here must not take the token layer with it, so
        // the store and the lazily-injected seats are both fault-isolated.
        try {
          loadPrefs();
          applyPrefs();
        } catch (error) {
          console.warn(`[${SOURCE}] preferences unavailable; theme continues`, error);
        }
        ctx.effect(
          () => ctx.theme.overrideTokens(SOURCE, TOKENS),
          'parchment: token layer',
        );
        ctx.effect(() => {
          const style = document.createElement('style');
          style.dataset.parchmentStyle = '';
          style.textContent = STYLE_CSS;
          document.head.append(style);
          return () => style.remove();
        }, 'parchment: document style');
        // CSS cannot match text, so the accent labels are tagged in the DOM and
        // repainted as the chip, the preset menu and the session header change.
        ctx.effect(() => {
          if (typeof MutationObserver === 'undefined' || document.body === null) return;
          paintAccents(document);
          let queued = false;
          const schedule = () => {
            if (queued) return;
            queued = true;
            const run = () => {
              queued = false;
              paintAccents(document);
            };
            if (typeof requestAnimationFrame === 'function') requestAnimationFrame(run);
            else setTimeout(run, 50);
          };
          const relevantClass = (element) => /(?:m2hUqa_|dscfja_|_86kJGG_trigger)/.test(
            element.getAttribute('class') ?? '',
          );
          const relevant = (node) => {
            const element = node !== null && node.nodeType === 3 ? node.parentElement : node;
            if (element === null || element === undefined || element.nodeType !== 1) return false;
            if (relevantClass(element)) return true;
            return element.querySelector?.(ACCENT_SCOPE) != null;
          };
          const observer = new MutationObserver((records) => {
            for (const record of records) {
              if (record.type === 'characterData' ? relevant(record.target) : (
                relevant(record.target) || [...record.addedNodes].some(relevant)
              )) {
                schedule();
                return;
              }
            }
          });
          observer.observe(document.body, { childList: true, subtree: true, characterData: true });
          return () => observer.disconnect();
        }, 'parchment: accent marks');
        if (whalePath && typeof MutationObserver !== 'undefined') ctx.effect(() => {
          const fiber = ctx.inject(['remote','remote:agentPresets','locale'], seat => {
            seat.effect(() => presetMenus(seat), 'parchment: new session presets');
          });
          return () => fiber?.dispose?.();
        }, 'parchment: preset service');
        // The settings and header seats arrive with the UI services. They are
        // requested lazily instead of in `inject` because this bundle is
        // `immediately: true` (stage-one prefetch): a hard dependency on a
        // service that materializes later would hold the whole plugin, and a
        // throw inside apply would take the token layer down with it. The theme
        // must survive whichever of those services is missing.
        ctx.effect(() => {
          let fiber = null;
          try {
            fiber = ctx.inject(['slots', 'locale'], (seat) => {
              folderSeat = seat;
              seat.effect(() => seat.locale.register(NS, PREF_COPY), 'parchment: preference copy');
              const title = () => seat.locale.bind(NS)('page.title');
              for (const [name, component] of [['settings.section', ParchmentSettings], ['settings.section.icon', ScrollIcon]]) {
                seat.effect(() => seat.slots.inject(name, () => seat.slots.register({
                  name, id: SOURCE, order: 60, label: title, locale: NS,
                }, component)), 'parchment: ' + name);
              }
              seat.effect(() => seat.slots.inject('shell.overlay', () => seat.slots.register({
                name: 'shell.overlay', id: 'parchment-selection-copy', order: 0, locale: NS,
              }, TrialOverlay)), 'parchment: chat menus');
              // The shortcut rides the session utilities seat next to the price
              // chip; it renders nothing while the preference is off.
              seat.effect(() => seat.slots.inject('conversation.session.header.utilities', () => seat.slots.register({
                name: 'conversation.session.header.utilities',
                id: 'parchment-open-folder',
                order: -10,
                locale: NS,
              }, OpenFolderButton)), 'parchment: open-folder button');
            });
          } catch (error) {
            console.warn(`[${SOURCE}] settings seats unavailable; theme continues`, error);
          }
          return () => {
            const done = fiber?.dispose?.();
            if (done !== null && typeof done?.catch === 'function') done.catch(() => {});
            folderSeat = null;
          };
        }, 'parchment: preference seats');
      },
      /** Test seam: palettes, pair builder, layer id, stylesheet, the accent painter and the preference store. */
      __parchment: {
        SOURCE, LIGHT, DARK, TYPE, TOKENS, STYLE_CSS, toPairs, paintAccents, presetPlan,
        PREF_KEY, PREF_DEFAULTS, HIDE_WHALE_ATTR, UPRIGHT_CODE_ATTR,
        snapshotPrefs, subscribePrefs, loadPrefs, setPref, applyPrefs,
        composerGesture, editItems, pasteDraft, setComposerTrial, setTrial, trialSnapshot,
      },
    };
  },
});
