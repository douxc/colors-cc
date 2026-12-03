export const sharedStyles = `
  :root {
    color-scheme: light;
    --paper: #f7f6f2;
    --paper-elevated: #fffefa;
    --ink: #1d1d1f;
    --ink-muted: #5f5f63;
    --accent-cyan: #087f8c;
    --accent-violet: #7157c6;
    --accent-coral: #d45d4c;
    --state-success: #127a4c;
    --state-danger: #b93e50;
    --surface-canvas: #eceae4;
    --surface-panel: #fffefa;
    --surface-muted: #efede7;
    --radius-control: 8px;
    --radius-panel: 12px;
    --radius-2xl: 20px;
    --radius-pill: 999px;
    --space-1: 4px;
    --space-2: 8px;
    --space-3: 12px;
    --space-4: 16px;
    --space-5: 24px;
    --space-6: 32px;
    --duration-sm: 160ms;
    --duration-md: 220ms;
    --ease-out: cubic-bezier(0, 0, .58, 1);
    --ease-out-strong: cubic-bezier(.22, 1, .36, 1);
    --ease-in: cubic-bezier(.42, 0, 1, 1);
    --ease-in-out: cubic-bezier(.42, 0, .58, 1);
    --theme-sun-active: #9a6700;
    --text-3xs: .68rem;
    --text-2xs: .72rem;
    --text-xs: .78rem;
    --text-sm: .82rem;
    --text-md: .94rem;
    --text-lg: 1.05rem;
    --text-xl: 1.18rem;
    --text-control: .86rem;
    --text-title: 1.15rem;
    --text-display-sm: 1.65rem;
    --shadow-panel: 0 1px 2px rgba(29, 29, 31, 0.06);
    --shadow-popover: 0 8px 24px rgba(29, 29, 31, 0.08);
    --bg: var(--paper);
    --bg-elevated: var(--paper-elevated);
    --surface: var(--surface-panel);
    --surface-strong: var(--paper-elevated);
    --surface-soft: rgba(29, 29, 31, 0.045);
    --line: rgba(29, 29, 31, 0.12);
    --line-strong: rgba(29, 29, 31, 0.22);
    --text: var(--ink);
    --text-muted: var(--ink-muted);
    --text-subtle: #68686c;
    --violet: var(--accent-violet);
    --cyan: var(--accent-cyan);
    --pink: var(--accent-coral);
    --green: var(--state-success);
    --danger: var(--state-danger);
    --focus-ring: var(--accent-violet);
    --radius-sm: var(--radius-control);
    --radius-md: 10px;
    --radius-lg: var(--radius-panel);
    --radius-xl: 16px;
    --shadow: var(--shadow-panel);
    --font-sans: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
    --font-mono: "SFMono-Regular", Consolas, "Liberation Mono", monospace;
    --leading-body: 1.62;
    --leading-copy: 1.68;
    --leading-heading: 1.22;
    --leading-display: 1.12;
    --leading-hero: 1.08;
    --leading-control: 1.42;
    --tracking-display: -.055em;
    --nav-bg: rgba(247, 246, 242, 0.96);
    --brand-border: rgba(29, 29, 31, 0.24);
    --brand-inset: var(--paper-elevated);
    --hover-border: rgba(29, 29, 31, 0.28);
    --hover-bg: rgba(29, 29, 31, 0.07);
    --field-label: #354055;
    --input-bg: rgba(255, 255, 255, 0.88);
    --input-focus-bg: #ffffff;
    --code-bg: #111827;
    --code-text: #d8f7fa;
    --preview-bg: var(--surface-muted);
    --workspace-bg: #efede8;
    --canvas-bg: var(--surface-canvas);
    --canvas-tile: rgba(255, 255, 255, 0.6);
    --primary-bg: #087f8c;
    --primary-hover-bg: #066a75;
    --primary-text: #ffffff;
    --primary-gradient: var(--primary-bg);
    --primary-gradient-hover: var(--primary-hover-bg);
  }

  html[lang="zh-CN"] {
    --font-sans: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
    --leading-body: 1.75;
    --leading-copy: 1.8;
    --leading-heading: 1.35;
    --leading-display: 1.2;
    --leading-hero: 1.18;
    --leading-control: 1.55;
    --tracking-display: -.025em;
    text-autospace: normal;
  }

  html[lang="zh-CN"] h1,
  html[lang="zh-CN"] h2,
  html[lang="zh-CN"] h3 {
    word-break: keep-all;
    overflow-wrap: anywhere;
  }

  html[lang="ja"] {
    --font-sans: -apple-system, BlinkMacSystemFont, "Hiragino Kaku Gothic ProN", "Yu Gothic", "Meiryo", "Noto Sans JP", sans-serif;
    --leading-body: 1.8;
    --leading-copy: 1.85;
    --leading-heading: 1.4;
    --leading-display: 1.3;
    --leading-hero: 1.25;
    --leading-control: 1.6;
    --tracking-display: -.015em;
    line-break: strict;
  }

  /* Dark tokens are defined once. The theme scripts resolve "system" to a
     concrete light/dark data-theme before first paint. */
  :root[data-theme='dark'] {
    color-scheme: dark;
    --paper: #101011;
    --paper-elevated: #1c1c1e;
    --ink: #f5f5f7;
    --ink-muted: #a1a1a6;
    --accent-cyan: #62d5df;
    --accent-violet: #aa96ef;
    --accent-coral: #ef8b78;
    --state-success: #62d39b;
    --state-danger: #f37f91;
    --surface-canvas: #0d0e10;
    --surface-panel: #1c1c1e;
    --surface-muted: #252527;
    --shadow-panel: 0 1px 2px rgba(0, 0, 0, 0.32);
    --shadow-popover: 0 8px 24px rgba(0, 0, 0, 0.4);
    --bg: var(--paper);
    --bg-elevated: var(--paper-elevated);
    --surface: var(--surface-panel);
    --surface-strong: var(--paper-elevated);
    --surface-soft: rgba(255, 255, 255, 0.05);
    --line: rgba(255, 255, 255, 0.12);
    --line-strong: rgba(255, 255, 255, 0.2);
    --text: var(--ink);
    --text-muted: var(--ink-muted);
    --text-subtle: #8e8e93;
    --theme-sun-active: #f0c36b;
    --violet: var(--accent-violet);
    --cyan: var(--accent-cyan);
    --pink: var(--accent-coral);
    --green: var(--state-success);
    --danger: var(--state-danger);
    --focus-ring: var(--accent-cyan);
    --shadow: var(--shadow-panel);
    --nav-bg: rgba(16, 16, 17, 0.96);
    --brand-border: rgba(255, 255, 255, 0.16);
    --brand-inset: rgba(7, 8, 12, 0.68);
    --hover-border: rgba(255, 255, 255, 0.3);
    --hover-bg: rgba(255, 255, 255, 0.08);
    --field-label: #d9deea;
    --input-bg: #1c1c1e;
    --input-focus-bg: #242426;
    --code-bg: #07090e;
    --code-text: #bdeff5;
    --preview-bg: var(--surface-muted);
    --workspace-bg: #151516;
    --canvas-bg: var(--surface-canvas);
    --canvas-tile: rgba(255, 255, 255, 0.025);
    --primary-bg: #62d5df;
    --primary-hover-bg: #8de1e8;
    --primary-text: #071016;
  }

  *, *::before, *::after { box-sizing: border-box; }
  [hidden] { display: none !important; }

  html {
    scroll-behavior: smooth;
    -webkit-tap-highlight-color: transparent;
  }

  body {
    min-width: 320px;
    margin: 0;
    color: var(--text);
    background: var(--bg);
    font-family: var(--font-sans);
    line-height: var(--leading-body);
    -webkit-font-smoothing: antialiased;
  }

  a { color: inherit; }
  p, li { text-wrap: pretty; }
  h1, h2, h3 { text-wrap: balance; }
  button, input, select, textarea { font: inherit; line-height: var(--leading-control); }
  summary { min-height: 44px; min-width: 44px; cursor: pointer; padding-block: var(--space-2); }
  button, summary { overflow-wrap: anywhere; }
  button:disabled { opacity: .55; cursor: not-allowed; }
  button { color: inherit; }
  img, svg { display: block; }

  :focus-visible {
    outline: 3px solid var(--focus-ring);
    outline-offset: 3px;
  }

  .skip-link {
    position: fixed;
    top: 12px;
    left: 12px;
    z-index: 100;
    padding: var(--space-2) var(--space-3);
    border-radius: var(--radius-pill);
    background: var(--text);
    color: var(--bg);
    transform: translateY(-180%);
    transition: transform var(--duration-sm) var(--ease-out);
  }
  .skip-link:focus { transform: translateY(0); }

  .app-shell {
    --shell-inline-padding: 28px;
    width: 100%;
    margin: 0 auto;
    padding: 0 28px 56px;
  }

  .site-chrome-slot { display: contents; }

  .app-shell > main,
  .app-shell > .site-footer,
  .site-chrome-slot > .site-footer {
    width: min(1384px, 100%);
    margin-inline: auto;
  }

  .site-nav {
    position: sticky;
    top: 0;
    z-index: 40;
    min-height: 60px;
    display: flex;
    align-items: center;
    gap: 24px;
    width: calc(100% + (2 * var(--shell-inline-padding)));
    margin-left: calc(-1 * var(--shell-inline-padding));
    padding-inline: var(--shell-inline-padding);
    border-bottom: 1px solid var(--line);
    background: var(--nav-bg);
    backdrop-filter: blur(10px);
  }

  .brand {
    min-height: 44px;
    display: inline-flex;
    align-items: center;
    gap: var(--space-2);
    flex: 0 0 auto;
    text-decoration: none;
    font-size: 1rem;
    font-weight: 700;
    letter-spacing: -0.02em;
  }

  .brand-mark {
    position: relative;
    width: 30px;
    height: 26px;
    flex: 0 0 auto;
  }
  .brand-mark-generate,
  .brand-mark-prepare {
    position: absolute;
    width: 19px;
    height: 19px;
    border-radius: 5px;
  }
  .brand-mark-generate {
    top: 1px;
    left: 1px;
    background: var(--accent-cyan);
  }
  .brand-mark-prepare {
    right: 1px;
    bottom: 1px;
    border: 2px solid var(--text);
    background: var(--brand-inset);
    box-shadow: inset 0 0 0 3px var(--brand-inset);
  }
  .brand-mark-prepare::before,
  .brand-mark-prepare::after {
    position: absolute;
    background: var(--text);
    content: '';
  }
  .brand-mark-prepare::before {
    top: 4px;
    right: -3px;
    width: 7px;
    height: 2px;
  }
  .brand-mark-prepare::after {
    right: 4px;
    bottom: -3px;
    width: 2px;
    height: 7px;
  }

  .nav-menu {
    min-width: 0;
    flex: 1;
  }
  .nav-menu-toggle { display: none; }
  .nav-menu-panel,
  .nav-menu:not([open]) > .nav-menu-panel {
    display: flex;
    align-items: center;
    gap: var(--space-4);
  }

  .nav-links {
    display: flex;
    align-items: center;
    gap: 2px;
    flex: 1;
  }

  .nav-link {
    min-height: 36px;
    min-width: 44px;
    display: inline-flex;
    align-items: center;
    padding: var(--space-1) var(--space-2);
    border-radius: var(--radius-control);
    color: var(--text-muted);
    font-size: var(--text-sm);
    line-height: var(--leading-control);
    text-decoration: none;
    transition: color var(--duration-sm) var(--ease-out), background var(--duration-sm) var(--ease-out);
  }
  .nav-link[aria-current="page"] { color: var(--text); background: var(--surface-soft); }
  .nav-link[data-external]::after { margin-left: 4px; color: var(--text-subtle); content: '↗'; font-size: .8em; }

  .nav-actions { display: flex; align-items: center; gap: 16px; }
  .nav-preferences { display: flex; align-items: center; }

  .nav-utility-group {
    display: inline-flex;
    align-items: center;
    gap: 16px;
  }
  .nav-preference-control {
    display: inline-flex;
    align-items: center;
    gap: var(--space-2);
  }
  .nav-segmented {
    display: inline-flex;
    align-items: center;
    gap: 2px;
    height: 36px;
    padding: 2px;
    border: 1px solid var(--line);
    border-radius: var(--radius-md);
    background: var(--surface-soft);
  }
  .nav-switch-option {
    width: 36px;
    height: 30px;
    min-height: 30px;
    display: inline-flex;
    flex: 0 0 auto;
    align-items: center;
    justify-content: center;
    padding: 0;
    border: 0;
    border-radius: var(--radius-control);
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;
    font-size: var(--text-2xs);
    font-weight: 720;
    line-height: 1;
    text-decoration: none;
    white-space: nowrap;
    transition: color var(--duration-sm) var(--ease-out), background var(--duration-sm) var(--ease-out);
  }
  .nav-actions .language-control .nav-switch-option {
    width: auto;
    padding-inline: var(--space-2);
  }
  .nav-switch-option[aria-current='page'],
  .nav-switch-option[aria-pressed='true'] {
    background: var(--surface-strong);
    color: var(--text);
    box-shadow: var(--shadow-panel);
  }
  .language-option[aria-current='page'] { color: var(--cyan); }
  .theme-option-icon { width: 17px; height: 17px; }
  .theme-option-light[aria-pressed='true'] { color: var(--theme-sun-active); }
  .theme-option-dark[aria-pressed='true'] { color: var(--violet); }

  .button {
    min-height: 44px;
    min-width: 44px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--space-2);
    padding: 0 var(--space-4);
    border: 1px solid var(--line-strong);
    border-radius: var(--radius-control);
    background: var(--surface-soft);
    color: var(--text);
    cursor: pointer;
    font-size: var(--text-control);
    font-weight: 680;
    line-height: var(--leading-control);
    text-decoration: none;
    transition: border-color var(--duration-sm) var(--ease-out), background var(--duration-sm) var(--ease-out);
  }
  .button-primary {
    border-color: transparent;
    background: var(--primary-bg);
    color: var(--primary-text);
    box-shadow: none;
  }
  .button-quiet { background: transparent; }
  .button-small { min-height: 44px; padding: 0 var(--space-3); border-radius: var(--radius-control); font-size: var(--text-xs); }
  .copy-feedback-compact { min-width: 6rem; }
  .copy-feedback-medium { min-width: 8rem; }
  .copy-feedback-wide { min-width: 10.5rem; }
  .nav-actions > .button-quiet {
    min-height: 36px;
    border: 0;
    background: transparent;
    color: var(--text-muted);
  }
  .button-block { width: 100%; }

  .eyebrow {
    display: inline-flex;
    align-items: center;
    margin: 0 0 var(--space-4);
    color: var(--text-muted);
    font-size: var(--text-xs);
    font-weight: 620;
    line-height: var(--leading-control);
    letter-spacing: .01em;
  }

  .page-heading {
    max-width: 780px;
    padding: 40px 0 24px;
  }
  .breadcrumb {
    max-width: 100%;
    display: flex;
    align-items: center;
    gap: var(--space-2);
    margin-bottom: var(--space-4);
    color: var(--text-subtle);
    font-size: var(--text-2xs);
    line-height: var(--leading-control);
  }
  .breadcrumb a { min-width: 44px; min-height: 44px; display: inline-flex; align-items: center; color: var(--text-muted); text-decoration: none; }
  .breadcrumb span[aria-current='page'] {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .page-heading h1 {
    margin: 0;
    font-size: clamp(2rem, 4vw, 3.35rem);
    line-height: var(--leading-display);
    letter-spacing: var(--tracking-display);
  }
  .page-heading p { max-width: 680px; margin: 20px 0 0; color: var(--text-muted); font-size: var(--text-lg); line-height: var(--leading-copy); }

  .gradient-text {
    background: none;
    color: var(--text);
  }

  .panel {
    border: 1px solid var(--line);
    border-radius: var(--radius-lg);
    background: var(--surface);
    box-shadow: var(--shadow);
  }

  .panel-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: var(--space-4);
    padding: var(--space-5);
    border-bottom: 1px solid var(--line);
  }
  .panel-header h2, .panel-header h3 { margin: 0; font-size: 1rem; line-height: var(--leading-heading); letter-spacing: -.01em; }
  .panel-header p { margin: var(--space-1) 0 0; color: var(--text-muted); font-size: var(--text-sm); line-height: var(--leading-copy); }
  .panel-body { padding: var(--space-5); }

  .signal-pill {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 28px;
    min-height: 28px;
    padding: 0 var(--space-2);
    border: 1px solid var(--line);
    border-radius: var(--radius-pill);
    background: var(--surface-soft);
    color: var(--text-muted);
    font: 700 var(--text-2xs)/1 var(--font-mono);
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
  .signal-pill-on-color {
    border-color: transparent;
    background: rgba(0, 0, 0, .62);
    color: #fff;
  }

  .section-label {
    display: block;
    margin: 0 0 var(--space-2);
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: var(--text-2xs);
    font-weight: 700;
    line-height: var(--leading-control);
    letter-spacing: .09em;
    text-transform: uppercase;
  }

  .field { display: grid; gap: var(--space-2); }
  .field + .field { margin-top: var(--space-4); }
  .field + .field-actions { margin-top: var(--space-4); }
  .field label, .field-label { color: var(--field-label); font-size: var(--text-sm); font-weight: 640; line-height: var(--leading-control); }
  .field-hint { color: var(--text-subtle); font-size: var(--text-2xs); line-height: var(--leading-control); }
  .preset-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
  .preset { min-width: 44px; min-height: 44px; padding: 0; overflow: hidden; border: 1px solid var(--line); border-radius: var(--radius-md); background: transparent; cursor: pointer; text-align: left; }
  .preset[aria-pressed='true'] { border-color: var(--cyan); box-shadow: 0 0 0 1px var(--cyan); }
  .preset-color { height: 42px; }
  .preset-name { display: block; padding: var(--space-2); color: var(--text-muted); font-size: var(--text-sm); line-height: var(--leading-control); overflow-wrap: anywhere; }

  .segment {
    min-width: 44px;
    min-height: 44px;
    padding: 0 var(--space-3);
    border: 1px solid var(--line);
    border-radius: var(--radius-md);
    background: var(--surface-soft);
    color: var(--text-muted);
    cursor: pointer;
    font-size: var(--text-2xs);
    line-height: var(--leading-control);
  }
  .segment[aria-pressed='true'] {
    border-color: var(--cyan);
    background: color-mix(in srgb, var(--cyan) 10%, transparent);
    color: var(--cyan);
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--cyan) 10%, transparent);
  }
  .theme-segments {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
  }

  .input, .select {
    width: 100%;
    min-width: 0;
    min-height: 44px;
    padding: 0 var(--space-3);
    border: 1px solid var(--line);
    border-radius: var(--radius-md);
    background: var(--input-bg);
    color: var(--text);
    transition: border-color var(--duration-sm) var(--ease-out), background var(--duration-sm) var(--ease-out);
  }
  .input:focus, .select:focus { border-color: var(--focus-ring); background: var(--input-focus-bg); }
  .input-mono { font-family: var(--font-mono); font-size: var(--text-sm); }

  input[type="range"] { width: 100%; min-height: 44px; accent-color: var(--cyan); cursor: pointer; }
  .field-error { color: var(--danger); font-size: var(--text-sm); overflow-wrap: anywhere; }
  .field-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
  .field-actions > .input { flex: 1 1 180px; }
  .manual-copy { display: grid; gap: 12px; margin-block: 16px; padding: 16px; min-width: 0; }
  .manual-copy textarea { min-height: 128px; padding-block: var(--space-3); resize: vertical; }
  .copy-fallback { position: fixed; left: -10000px; top: 0; }

  .field-row { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--space-4); }
  .inline-field { display: flex; align-items: center; gap: var(--space-2); }

  .status {
    min-height: 44px;
    display: flex;
    align-items: center;
    margin-top: 12px;
    padding: var(--space-2) var(--space-3);
    border: 1px solid var(--line);
    border-radius: var(--radius-control);
    background: var(--surface-soft);
    color: var(--text-muted);
    font-size: var(--text-xs);
    line-height: var(--leading-control);
    font-variant-numeric: tabular-nums;
  }
  .status[data-tone="error"] { border-color: color-mix(in srgb, var(--danger) 32%, transparent); color: var(--danger); }
  .status[data-tone="success"] { border-color: color-mix(in srgb, var(--green) 30%, transparent); color: var(--green); }

  .empty-state {
    display: grid;
    justify-items: center;
    gap: var(--space-2);
    padding: var(--space-6) var(--space-4);
    border: 1px dashed var(--line-strong);
    border-radius: var(--radius-panel);
    background: var(--surface-soft);
    text-align: center;
  }
  .empty-state-title { margin: 0; font-size: var(--text-md); font-weight: 680; line-height: var(--leading-heading); overflow-wrap: anywhere; }
  .empty-state-copy { max-width: 46ch; margin: 0; color: var(--text-muted); font-size: var(--text-sm); line-height: var(--leading-copy); }
  .empty-state-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin-top: 4px; }
  .empty-state-inline { border: 0; background: transparent; padding: var(--space-4); }

  .skeleton-card {
    min-height: 132px;
    overflow: hidden;
    border: 1px solid var(--line);
    border-radius: var(--radius-panel);
    background: var(--surface-soft);
  }
  .skeleton-card::before {
    display: block;
    height: 80px;
    background: linear-gradient(100deg, var(--surface-muted) 30%, var(--surface-soft) 50%, var(--surface-muted) 70%);
    background-size: 200% 100%;
    content: '';
    animation: skeleton 1.2s linear infinite;
  }
  .skeleton-swatch {
    cursor: default;
    pointer-events: none;
    background: linear-gradient(100deg, var(--surface-muted) 30%, var(--surface-soft) 50%, var(--surface-muted) 70%);
    background-size: 200% 100%;
    animation: skeleton 1.2s linear infinite;
  }
  @keyframes skeleton { to { background-position: -200% 0; } }

  .panel-copy-feedback {
    min-width: 72px;
    transition: color var(--duration-sm) var(--ease-out), border-color var(--duration-sm) var(--ease-out), background var(--duration-sm) var(--ease-out), transform var(--duration-sm) var(--ease-out);
  }

  .code-surface {
    padding: var(--space-4);
    overflow: auto;
    border: 1px solid var(--line);
    border-radius: var(--radius-panel);
    background: var(--code-bg);
    color: var(--code-text);
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    line-height: 1.65;
    white-space: pre-wrap;
    word-break: break-word;
  }

  .tool-layout {
    display: grid;
    grid-template-columns: minmax(280px, .78fr) minmax(0, 1.4fr);
    gap: var(--space-4);
    align-items: start;
    padding-bottom: 72px;
  }
  .tool-layout > .panel { min-width: 0; }
  .converter-layout {
    grid-template-columns: minmax(0, 1.35fr) minmax(280px, .75fr);
  }
  .tool-sticky { position: sticky; top: 96px; }

  .preview-frame {
    position: relative;
    min-height: 360px;
    display: grid;
    place-items: center;
    overflow: hidden;
    border-radius: var(--radius-md);
    background: var(--preview-bg);
  }
  .preview-frame img { width: 100%; height: 100%; object-fit: cover; }

  .palette-grid {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: var(--space-3);
  }
  .palette-swatch {
    min-width: 0;
    min-height: 220px;
    display: flex;
    align-items: flex-end;
    padding: var(--space-3);
    overflow: hidden;
    border: 1px solid var(--line-strong);
    border-radius: var(--radius-panel);
    cursor: pointer;
    transition: transform var(--duration-sm) var(--ease-out);
  }
  .swatch-code { padding: var(--space-1) var(--space-2); border-radius: var(--radius-control); background: rgba(0,0,0,.62); color: #fff; font: 700 var(--text-2xs) var(--font-mono); font-variant-numeric: tabular-nums; }

  .color-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    gap: var(--space-3);
  }
  .color-card {
    padding: 0;
    overflow: hidden;
    border: 1px solid var(--line);
    border-radius: var(--radius-panel);
    background: var(--surface-soft);
    color: var(--text);
    cursor: pointer;
    text-align: left;
  }
  .color-card-swatch { height: 80px; border-bottom: 1px solid var(--line); }
  .color-card-meta { display: grid; gap: 2px; padding: var(--space-3); }
  .color-card-name { font-size: var(--text-sm); font-weight: 680; line-height: var(--leading-control); }
  .color-card-code { color: var(--text-muted); font: var(--text-2xs)/var(--leading-control) var(--font-mono); font-variant-numeric: tabular-nums; }

  .result-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
  .result-field { position: relative; }
  .result-grid > .field { margin-top: 0; min-width: 0; }

  .tool-links { display: flex; flex-wrap: wrap; gap: var(--space-2); margin-top: var(--space-4); }
  .tool-link {
    min-height: 44px;
    min-width: 44px;
    display: inline-flex;
    align-items: center;
    padding: var(--space-2) var(--space-3);
    border: 1px solid var(--line);
    border-radius: var(--radius-control);
    color: var(--text-muted);
    font-size: var(--text-xs);
    line-height: var(--leading-control);
    text-decoration: none;
  }

  .site-footer {
    padding: var(--space-5) 0 0;
    border-top: 1px solid var(--line);
    color: var(--text-subtle);
    font-size: var(--text-xs);
    line-height: var(--leading-body);
  }
  .site-footer-main { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 24px; }
  .footer-links { display: flex; flex-wrap: wrap; gap: 16px; }
  .footer-links a { min-width: 44px; min-height: 44px; display: inline-flex; align-items: center; color: var(--text-muted); text-decoration: none; }

  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  @media (max-width: 1300px) {
    .nav-actions .button-quiet { display: none; }
  }

  @media (max-width: 1100px) {
    .app-shell { --shell-inline-padding: 16px; padding-inline: 16px; }
    .tool-layout { grid-template-columns: 1fr; }
    .converter-layout { grid-template-columns: 1fr; }
    .tool-sticky { position: static; }
    .palette-grid { grid-template-columns: repeat(5, minmax(92px, 1fr)); overflow-x: auto; padding-bottom: var(--space-2); }
  }

  @media (max-width: 760px) {
    .app-shell { --shell-inline-padding: 12px; padding-inline: 12px; padding-bottom: 40px; }
    .site-nav {
      min-height: 56px;
      flex-wrap: nowrap;
      justify-content: space-between;
      gap: var(--space-4);
    }
    .nav-menu {
      position: static;
      min-width: auto;
      flex: 0 0 auto;
      margin-left: auto;
    }
    .nav-menu-toggle {
      min-width: 44px;
      min-height: 44px;
      display: grid;
      place-items: center;
      padding: 0;
      border: 1px solid var(--line);
      border-radius: var(--radius-control);
      background: var(--surface);
      color: var(--text);
      cursor: pointer;
      list-style: none;
    }
    .nav-menu-toggle:active { transform: scale(.96); }
    .nav-menu-toggle::-webkit-details-marker { display: none; }
    .nav-menu-icon,
    .nav-menu-icon::before,
    .nav-menu-icon::after {
      width: 18px;
      height: 2px;
      display: block;
      border-radius: var(--radius-pill);
      background: currentColor;
      content: '';
      transition: transform var(--duration-sm) var(--ease-out);
    }
    .nav-menu-icon { position: relative; }
    .nav-menu-icon::before { position: absolute; top: -6px; }
    .nav-menu-icon::after { position: absolute; top: 6px; }
    .nav-menu[open] .nav-menu-icon { background: transparent; }
    .nav-menu[open] .nav-menu-icon::before { top: 0; transform: rotate(45deg); }
    .nav-menu[open] .nav-menu-icon::after { top: 0; transform: rotate(-45deg); }
    .nav-menu-panel,
    .nav-menu:not([open]) > .nav-menu-panel {
      display: none;
    }
    .nav-menu[open] > .nav-menu-panel {
      position: absolute;
      top: 100%;
      right: 0;
      left: 0;
      display: grid;
      gap: 0;
      padding: var(--space-3) var(--space-4);
      border-bottom: 1px solid var(--line);
      background: var(--paper-elevated);
      box-shadow: var(--shadow-popover);
    }
    .nav-links {
      display: grid;
      gap: 2px;
    }
    .nav-link {
      min-height: 36px;
      display: flex;
      align-items: center;
      padding-inline: 12px;
    }
    .nav-actions {
      flex-wrap: wrap;
      justify-content: flex-start;
      row-gap: 8px;
      gap: 12px;
      padding: 12px 8px 0;
      border-top: 1px solid var(--line);
    }
    .nav-preferences { min-height: 36px; }
    .nav-utility-group { flex-wrap: wrap; gap: 8px; row-gap: 8px; }
    .nav-actions .button-quiet { display: none; min-height: 36px; }
    .button-small, .result-field .button { min-height: 44px; }
    .page-heading { padding: 28px 0 20px; }
    .page-heading h1 { font-size: clamp(1.9rem, 9vw, 2.65rem); }
    .nav-switch-option {
      width: 36px;
      height: 30px;
      min-height: 30px;
    }
    /* Language entries are self-named links, so they grow with their label instead of
       being clipped by the fixed square above. Scoped to the language control so the
       theme buttons keep their 36x30 shape, and specific enough to win over the rule
       just above, which matches on source order. */
    .nav-actions .language-control .nav-switch-option {
      width: auto;
      flex: 1 1 auto;
      padding-inline: var(--space-2);
    }
    .panel { border-radius: var(--radius-lg); }
    .panel-header, .panel-body { padding: var(--space-4); }
    .color-search-field {
      position: sticky;
      top: 56px;
      z-index: 5;
      margin-inline: calc(-1 * var(--space-4));
      padding: var(--space-3) var(--space-4);
      border-bottom: 1px solid var(--line);
      background: var(--surface);
    }
    .field-row, .result-grid { grid-template-columns: 1fr; }
    .preview-frame { min-height: 240px; }
    .site-footer-main { align-items: flex-start; flex-direction: column; }
  }

  .button:active { transform: translateY(1px); }
  .button-primary:active { background: var(--primary-hover-bg); }
  .nav-link:active,
  .breadcrumb a:active,
  .tool-link:active,
  .footer-links a:active { background: var(--hover-bg); }
  .nav-switch-option:active { background: var(--hover-bg); }
  .nav-switch-option[aria-current='page']:active,
  .nav-switch-option[aria-pressed='true']:active { background: var(--surface-strong); }
  .nav-actions > .button-quiet:active { color: var(--text); background: var(--surface-soft); }
  .palette-swatch:active,
  .color-card:active,
  .preset:active,
  .segment:active { transform: translateY(1px); }

  @media (hover: hover) {
    .nav-link:hover { color: var(--text); background: var(--surface-soft); }
    .nav-switch-option:hover { color: var(--text); background: var(--hover-bg); }
    .nav-switch-option[aria-current='page']:hover,
    .nav-switch-option[aria-pressed='true']:hover { background: var(--surface-strong); }
    .button:hover { border-color: var(--hover-border); background: var(--hover-bg); }
    .button-primary:hover { border-color: transparent; background: var(--primary-hover-bg); }
    .nav-actions > .button-quiet:hover { transform: none; color: var(--text); background: var(--surface-soft); }
    .breadcrumb a:hover { color: var(--text); }
    .input:hover, .select:hover { border-color: var(--line-strong); }
    .segment:hover { color: var(--text); border-color: var(--line-strong); }
    .palette-swatch:hover { transform: translateY(-3px); }
    .tool-link:hover { border-color: var(--line-strong); color: var(--text); }
    .footer-links a:hover { color: var(--text); }
  }

  @supports (corner-shape: superellipse(1.25)) {
    :where(*) { corner-shape: superellipse(1.25); }
    :where(.signal-pill, .skip-link, .preview-loader, .toggle-row input[type="checkbox"][role="switch"]::before) {
      corner-shape: round;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { scroll-behavior: auto !important; animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; }
    .skeleton-card::before, .skeleton-swatch { animation: none !important; }
  }
`
