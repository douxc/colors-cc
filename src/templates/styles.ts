export const sharedStyles = `
  :root {
    color-scheme: light;
    --paper: #f8f8f9;
    --paper-elevated: #ffffff;
    --ink: #141416;
    --ink-muted: #5b5b62;
    --text-subtle: #71717a;
    --surface-canvas: #f1f1f3;
    --surface-panel: #f1f1f3;
    --surface-muted: #eaeaee;
    --surface-soft: rgba(20, 20, 22, 0.048);
    --line: rgba(20, 20, 22, 0.08);
    --line-strong: rgba(20, 20, 22, 0.14);
    --hover-border: rgba(20, 20, 22, 0.22);
    --hover-bg: rgba(20, 20, 22, 0.085);

    /* Achromatic gallery UI: user artwork is the only vivid color on screen. */
    --accent: #141416;
    --primary-bg: #141416;
    --primary-hover-bg: #2c2c30;
    --primary-text: #ffffff;
    --focus-ring: #141416;
    --state-success: #157347;
    --state-danger: #b4233c;

    --bg: var(--paper);
    --bg-elevated: var(--paper-elevated);
    --surface: var(--surface-panel);
    --surface-strong: var(--paper-elevated);
    --text: var(--ink);
    --text-muted: var(--ink-muted);
    --field-label: #2c2c30;
    --green: var(--state-success);
    --danger: var(--state-danger);
    --cyan: var(--accent);
    --violet: var(--accent);
    --pink: var(--accent);

    --nav-bg: rgba(248, 248, 249, 0.84);
    --brand-inset: var(--paper);
    --input-bg: rgba(20, 20, 22, 0.048);
    --input-focus-bg: rgba(20, 20, 22, 0.025);
    --code-bg: #111114;
    --code-text: #e4e4e7;
    --preview-bg: var(--surface-canvas);
    --workspace-bg: var(--surface-canvas);

    --radius-control: 10px;
    --radius-sm: 8px;
    --radius-md: 12px;
    --radius-lg: 16px;
    --radius-panel: 14px;
    --radius-xl: 20px;
    --radius-2xl: 24px;
    --radius-pill: 999px;

    --space-1: 4px;
    --space-2: 8px;
    --space-3: 12px;
    --space-4: 16px;
    --space-5: 24px;
    --space-6: 32px;
    --space-7: 48px;
    --space-8: 72px;
    --space-9: 104px;

    --duration-sm: 150ms;
    --duration-md: 240ms;
    --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
    --ease-in-out: cubic-bezier(0.42, 0, 0.58, 1);

    --text-3xs: 0.7rem;
    --text-2xs: 0.75rem;
    --text-xs: 0.8125rem;
    --text-sm: 0.875rem;
    --text-md: 0.96875rem;
    --text-lg: 1.0625rem;
    --text-xl: 1.2rem;
    --text-control: 0.875rem;
    --text-title: 1.125rem;
    --text-display-sm: 1.6rem;

    --shadow-subtle: 0 1px 2px rgba(20, 20, 22, 0.04);
    --shadow-stage: 0 24px 64px -24px rgba(20, 20, 22, 0.14), 0 2px 6px rgba(20, 20, 22, 0.04);
    --shadow-popover: 0 12px 32px -8px rgba(20, 20, 22, 0.12);

    --font-sans: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
    --font-mono: ui-monospace, "SF Mono", "SFMono-Regular", Menlo, Consolas, monospace;

    --leading-body: 1.6;
    --leading-copy: 1.65;
    --leading-heading: 1.2;
    --leading-display: 1.08;
    --leading-hero: 1.04;
    --leading-control: 1.4;
    --tracking-display: -0.04em;
    --tracking-tight: -0.02em;
  }

  html[lang="zh-CN"] {
    --leading-body: 1.72;
    --leading-copy: 1.78;
    --leading-heading: 1.32;
    --leading-display: 1.2;
    --leading-hero: 1.16;
    --leading-control: 1.5;
    --tracking-display: -0.02em;
    --tracking-tight: -0.01em;
    text-autospace: normal;
  }

  html[lang="zh-CN"] h1,
  html[lang="zh-CN"] h2,
  html[lang="zh-CN"] h3 {
    word-break: keep-all;
    overflow-wrap: anywhere;
  }

  html[lang="ja"] {
    --font-sans: -apple-system, BlinkMacSystemFont, "Hiragino Sans", "Hiragino Kaku Gothic ProN", "Yu Gothic", "Noto Sans JP", sans-serif;
    --leading-body: 1.78;
    --leading-copy: 1.82;
    --leading-heading: 1.38;
    --leading-display: 1.26;
    --leading-hero: 1.22;
    --leading-control: 1.55;
    --tracking-display: -0.015em;
    --tracking-tight: 0;
    line-break: strict;
  }

  :root[data-theme='dark'] {
    color-scheme: dark;
    --paper: #09090b;
    --paper-elevated: #121215;
    --ink: #f4f4f5;
    --ink-muted: #a1a1aa;
    --text-subtle: #8b8b94;
    --surface-canvas: #111114;
    --surface-panel: #121215;
    --surface-muted: #1b1b1f;
    --surface-soft: rgba(255, 255, 255, 0.055);
    --line: rgba(255, 255, 255, 0.09);
    --line-strong: rgba(255, 255, 255, 0.17);
    --hover-border: rgba(255, 255, 255, 0.28);
    --hover-bg: rgba(255, 255, 255, 0.08);

    --accent: #f4f4f5;
    --primary-bg: #f4f4f5;
    --primary-hover-bg: #ffffff;
    --primary-text: #09090b;
    --focus-ring: #f4f4f5;
    --state-success: #5fd39a;
    --state-danger: #f47a8e;

    --field-label: #e4e4e7;
    --nav-bg: rgba(9, 9, 11, 0.82);
    --brand-inset: var(--paper);
    --input-bg: #16161a;
    --input-focus-bg: #1b1b20;
    --code-bg: #050507;
    --code-text: #d4d4d8;

    --shadow-subtle: 0 1px 2px rgba(0, 0, 0, 0.36);
    --shadow-stage: 0 28px 80px -24px rgba(0, 0, 0, 0.72), 0 0 0 1px rgba(255, 255, 255, 0.06);
    --shadow-popover: 0 16px 40px -10px rgba(0, 0, 0, 0.6);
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
    -moz-osx-font-smoothing: grayscale;
  }

  a { color: inherit; }
  p, li { text-wrap: pretty; }
  h1, h2, h3 { text-wrap: balance; }
  button, input, select, textarea { font: inherit; line-height: var(--leading-control); }
  button, summary { overflow-wrap: anywhere; }
  button:disabled { opacity: 0.45; cursor: not-allowed; }
  button { color: inherit; }
  img, svg { display: block; }
  summary { min-height: 44px; min-width: 44px; cursor: pointer; }

  :focus-visible {
    outline: 2px solid var(--focus-ring);
    outline-offset: 2px;
  }

  .skip-link {
    position: fixed;
    top: 12px;
    left: 12px;
    z-index: 100;
    padding: var(--space-2) var(--space-4);
    border-radius: var(--radius-pill);
    background: var(--primary-bg);
    color: var(--primary-text);
    font-size: var(--text-xs);
    font-weight: 600;
    text-decoration: none;
    transform: translateY(-200%);
    transition: transform var(--duration-sm) var(--ease-out);
  }
  .skip-link:focus { transform: translateY(0); }

  .app-shell {
    --shell-inline: clamp(16px, 4vw, 48px);
    width: 100%;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    padding-inline: var(--shell-inline);
  }

  .site-chrome-slot { display: contents; }

  .app-shell > main {
    flex: 1 0 auto;
    width: min(1240px, 100%);
    margin-inline: auto;
  }

  .app-shell > .site-footer,
  .site-chrome-slot > .site-footer {
    width: min(1240px, 100%);
    margin-inline: auto;
  }

  /* ── Minimal 52px Sticky Header ── */
  .site-nav {
    position: sticky;
    top: 0;
    z-index: 40;
    min-height: 56px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-5);
    width: calc(100% + (2 * var(--shell-inline)));
    margin-inline: calc(-1 * var(--shell-inline));
    padding-inline: var(--shell-inline);
    background: var(--nav-bg);
    backdrop-filter: blur(18px) saturate(140%);
    -webkit-backdrop-filter: blur(18px) saturate(140%);
  }

  .site-nav-inner {
    width: min(1240px, 100%);
    margin-inline: auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-5);
  }

  .brand {
    min-height: 44px;
    display: inline-flex;
    align-items: center;
    gap: 10px;
    flex: 0 0 auto;
    text-decoration: none;
    font-size: 0.9375rem;
    font-weight: 650;
    letter-spacing: -0.025em;
  }

  /* Monochrome dual-canvas geometric mark — zero hue competition. */
  .brand-mark {
    position: relative;
    width: 24px;
    height: 22px;
    flex: 0 0 auto;
  }
  .brand-mark-generate,
  .brand-mark-prepare {
    position: absolute;
    width: 14px;
    height: 14px;
    border-radius: 4px;
  }
  .brand-mark-generate {
    top: 1px;
    left: 1px;
    background: var(--ink);
  }
  .brand-mark-prepare {
    right: 1px;
    bottom: 1px;
    border: 1.5px solid var(--ink);
    background: var(--brand-inset);
  }

  .nav-menu {
    min-width: 0;
  }
  .nav-menu-toggle { display: none; }
  .nav-menu-panel,
  .nav-menu:not([open]) > .nav-menu-panel {
    display: flex;
    align-items: center;
  }

  .nav-links {
    display: flex;
    align-items: center;
    gap: var(--space-1);
  }

  .nav-link {
    min-height: 40px;
    min-width: 44px;
    display: inline-flex;
    align-items: center;
    padding: 0 var(--space-3);
    border-radius: var(--radius-pill);
    color: var(--text-muted);
    font-size: var(--text-xs);
    font-weight: 500;
    text-decoration: none;
    transition: color var(--duration-sm) var(--ease-out), background var(--duration-sm) var(--ease-out);
  }
  .nav-link[aria-current="page"] { color: var(--text); }
  .nav-link[data-external]::after { margin-left: 3px; color: var(--text-subtle); content: '↗'; font-size: 0.85em; }

  /* ── Shared Buttons ── */
  .button {
    min-height: 44px;
    min-width: 44px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--space-2);
    padding: 0 var(--space-4);
    border: 0;
    border-radius: var(--radius-pill);
    background: var(--surface-soft);
    color: var(--text);
    cursor: pointer;
    font-size: var(--text-xs);
    font-weight: 580;
    line-height: 1;
    text-decoration: none;
    white-space: nowrap;
    transition: background var(--duration-sm) var(--ease-out), transform var(--duration-sm) var(--ease-out), color var(--duration-sm) var(--ease-out);
  }
  .button-primary {
    background: var(--primary-bg);
    color: var(--primary-text);
  }
  .button-quiet {
    background: transparent;
    color: var(--text-muted);
  }
  .button-small { min-height: 40px; padding: 0 14px; font-size: var(--text-xs); }
  .button-block { width: 100%; }
  .copy-feedback-compact { min-width: 5.5rem; }
  .copy-feedback-medium { min-width: 7rem; }
  .copy-feedback-wide { min-width: 9rem; }

  /* ── Editorial Subpage Header ── */
  .page-heading {
    max-width: 760px;
    padding: clamp(32px, 5vw, 56px) 0 var(--space-5);
    margin-bottom: var(--space-5);
  }
  .breadcrumb {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    margin-bottom: var(--space-4);
    color: var(--text-subtle);
    font-size: var(--text-2xs);
  }
  .breadcrumb a {
    min-height: 44px;
    min-width: 44px;
    display: inline-flex;
    align-items: center;
    margin-block: -12px;
    color: var(--text-muted);
    text-decoration: none;
  }
  .breadcrumb span[aria-current='page'] {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .page-heading h1 {
    margin: 0;
    font-size: clamp(2rem, 4.2vw, 3.25rem);
    font-weight: 640;
    line-height: var(--leading-display);
    letter-spacing: var(--tracking-display);
  }
  .page-heading p {
    max-width: 60ch;
    margin: var(--space-4) 0 0;
    color: var(--text-muted);
    font-size: var(--text-md);
    line-height: var(--leading-copy);
  }

  /* ── Inputs, Labels & Tactile Controls ── */
  .section-label {
    display: block;
    margin: 0 0 var(--space-2);
    color: var(--text-subtle);
    font-size: var(--text-2xs);
    font-weight: 560;
    line-height: var(--leading-control);
  }

  .field { display: grid; gap: var(--space-2); }
  .field + .field { margin-top: var(--space-4); }
  .field label, .field-label {
    color: var(--field-label);
    font-size: var(--text-xs);
    font-weight: 580;
    line-height: var(--leading-control);
  }
  .field-hint { color: var(--text-subtle); font-size: var(--text-2xs); line-height: var(--leading-control); }
  .field-error { color: var(--danger); font-size: var(--text-xs); overflow-wrap: anywhere; }
  .field-actions { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-2); }
  .field-actions > .input { flex: 1 1 220px; }

  .input, .select {
    width: 100%;
    min-width: 0;
    min-height: 44px;
    padding: 0 14px;
    border: 0;
    border-radius: var(--radius-control);
    background: var(--input-bg);
    color: var(--text);
    font-size: var(--text-sm);
    transition: background var(--duration-sm) var(--ease-out), box-shadow var(--duration-sm) var(--ease-out);
  }
  .input:focus, .select:focus {
    background: var(--input-focus-bg);
    outline: none;
    box-shadow: inset 0 0 0 1.5px var(--ink);
  }
  .input[aria-invalid="true"] {
    box-shadow: inset 0 0 0 1.5px var(--danger);
  }
  .input-mono { font-family: var(--font-mono); font-size: var(--text-xs); }

  input[type="range"] {
    width: 100%;
    min-height: 44px;
    accent-color: var(--ink);
    cursor: pointer;
  }

  .toggle-row {
    min-height: 44px;
    display: flex;
    align-items: center;
    gap: var(--space-3);
    color: var(--text-muted);
    font-size: var(--text-xs);
    line-height: var(--leading-control);
    cursor: pointer;
  }
  .toggle-row input[type="checkbox"][role="switch"] {
    position: relative;
    width: 40px;
    height: 24px;
    margin: 0;
    flex: 0 0 auto;
    border: 1px solid var(--line-strong);
    border-radius: var(--radius-pill);
    background: var(--surface-muted);
    appearance: none;
    cursor: pointer;
    transition: background var(--duration-sm) var(--ease-out), border-color var(--duration-sm) var(--ease-out);
  }
  .toggle-row input[type="checkbox"][role="switch"]::before {
    position: absolute;
    top: 3px;
    left: 3px;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: var(--paper-elevated);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.22);
    content: '';
    transition: transform var(--duration-sm) var(--ease-out);
  }
  .toggle-row input[type="checkbox"][role="switch"]:checked {
    border-color: transparent;
    background: var(--primary-bg);
  }
  .toggle-row input[type="checkbox"][role="switch"]:checked::before {
    background: var(--primary-text);
    transform: translateX(16px);
  }

  /* ── Presets & Segmented Controls (Borderless Tonal) ── */
  .preset-grid { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
  .preset {
    min-width: 44px;
    min-height: 40px;
    display: inline-flex;
    align-items: center;
    gap: 7px;
    padding: 0 11px 0 5px;
    border: 0;
    border-radius: var(--radius-pill);
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;
    font-size: var(--text-2xs);
    font-weight: 540;
    transition: background var(--duration-sm) var(--ease-out), color var(--duration-sm) var(--ease-out), transform var(--duration-sm) var(--ease-out);
  }
  .preset[aria-pressed='true'] {
    background: var(--surface-soft);
    color: var(--text);
  }
  .preset-color {
    width: 24px;
    height: 24px;
    flex: 0 0 auto;
    border-radius: 50%;
    transition: box-shadow var(--duration-sm) var(--ease-out), transform var(--duration-sm) var(--ease-out);
  }
  .preset[aria-pressed='true'] .preset-color {
    box-shadow: 0 0 0 2px var(--paper), 0 0 0 3.5px var(--ink);
    transform: scale(0.92);
  }
  .preset-name { white-space: nowrap; }

  .segmented { display: flex; flex-wrap: wrap; gap: 4px; }
  .segment {
    min-width: 44px;
    min-height: 40px;
    padding: 0 13px;
    border: 1px solid transparent;
    border-radius: var(--radius-pill);
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;
    font-size: var(--text-2xs);
    font-weight: 540;
    line-height: 1;
    white-space: nowrap;
    transition: background var(--duration-sm) var(--ease-out), color var(--duration-sm) var(--ease-out), border-color var(--duration-sm) var(--ease-out);
  }
  .segment[aria-pressed='true'] {
    background: var(--primary-bg);
    color: var(--primary-text);
  }

  /* ── Quiet Status / Empty / Loading / Code ── */
  .status {
    min-height: 24px;
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: var(--space-3);
    color: var(--text-subtle);
    font-size: var(--text-xs);
    line-height: var(--leading-control);
    font-variant-numeric: tabular-nums;
  }
  .status[data-tone="error"] { color: var(--danger); }
  .status[data-tone="success"] { color: var(--text-subtle); }

  .empty-state {
    display: grid;
    justify-items: center;
    gap: var(--space-2);
    padding: var(--space-7) var(--space-4);
    border-top: 1px solid var(--line);
    border-bottom: 1px solid var(--line);
    text-align: center;
  }
  .empty-state-title { margin: 0; font-size: var(--text-md); font-weight: 600; }
  .empty-state-copy { max-width: 44ch; margin: 0; color: var(--text-muted); font-size: var(--text-sm); }
  .empty-state-inline { border: 0; padding: var(--space-4); }

  .manual-copy {
    display: grid;
    gap: var(--space-3);
    margin-block: var(--space-4);
    padding: var(--space-4);
    border: 1px solid var(--line-strong);
    border-radius: var(--radius-lg);
    background: var(--paper-elevated);
  }
  .manual-copy textarea { min-height: 120px; padding-block: var(--space-3); resize: vertical; }
  .copy-fallback { position: fixed; left: -10000px; top: 0; }

  .signal-pill {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 26px;
    padding: 0 10px;
    border-radius: var(--radius-pill);
    background: var(--surface-soft);
    color: var(--text-muted);
    font: 580 var(--text-2xs)/1 var(--font-mono);
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
  .signal-pill-on-color {
    background: rgba(10, 10, 12, 0.56);
    color: #ffffff;
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
  }

  .code-surface {
    padding: var(--space-4) var(--space-5);
    overflow: auto;
    border-radius: var(--radius-lg);
    background: var(--code-bg);
    color: var(--code-text);
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    line-height: 1.65;
    white-space: pre-wrap;
    word-break: break-word;
  }

  .skeleton-card {
    min-height: 132px;
    overflow: hidden;
    border-radius: var(--radius-lg);
    background: var(--surface-soft);
  }
  .skeleton-card::before {
    display: block;
    height: 88px;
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

  /* ── Open Gallery Subpage Layouts (No Boxed Panels) ── */
  .gallery-section {
    padding-bottom: var(--space-8);
  }

  .gallery-toolbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-4);
    padding-bottom: var(--space-5);
    margin-bottom: var(--space-5);
  }
  .gallery-toolbar-group {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-2);
  }
  .studio-meta-row {
    margin-top: var(--space-2);
    padding-inline: var(--space-1);
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-3);
  }
  .studio-meta-row .status {
    margin-top: 0;
    font-size: var(--text-2xs);
  }

  .gallery-disclosure {
    margin-top: var(--space-6);
  }
  .gallery-disclosure > summary {
    display: inline-flex;
    align-items: center;
    gap: var(--space-2);
    padding-block: var(--space-2);
    color: var(--text-muted);
    font-size: var(--text-xs);
    font-weight: 560;
    list-style: none;
  }
  .gallery-disclosure > summary::-webkit-details-marker { display: none; }
  .gallery-disclosure > summary::after { content: '+'; color: var(--text-subtle); font-size: 0.95rem; font-weight: 400; }
  .gallery-disclosure[open] > summary::after { content: '−'; }
  .gallery-disclosure-body {
    padding: var(--space-3) 0 var(--space-5);
    display: grid;
    gap: var(--space-4);
  }

  /* Palette Wall */
  .palette-grid {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 10px;
  }
  .palette-swatch {
    min-width: 0;
    min-height: clamp(220px, 34vw, 380px);
    display: flex;
    align-items: flex-end;
    padding: var(--space-4);
    overflow: hidden;
    border: 0;
    border-radius: var(--radius-xl);
    cursor: pointer;
    transition: transform var(--duration-md) var(--ease-out);
  }
  .swatch-code {
    padding: 5px 10px;
    border-radius: var(--radius-pill);
    background: rgba(10, 10, 12, 0.56);
    color: #fff;
    font: 600 var(--text-2xs) var(--font-mono);
    font-variant-numeric: tabular-nums;
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
  }

  /* Converter Open Stage */
  .converter-stage-grid {
    display: grid;
    grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.3fr);
    gap: clamp(28px, 5vw, 64px);
    align-items: start;
  }
  .preview-frame {
    position: relative;
    min-height: 320px;
    display: grid;
    place-items: center;
    overflow: hidden;
    border-radius: var(--radius-2xl);
    background: var(--preview-bg);
    box-shadow: var(--shadow-stage);
  }
  .preview-frame img { width: 100%; height: 100%; object-fit: cover; }

  .result-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: var(--space-3);
  }
  .result-field {
    padding: 0;
    display: grid;
    grid-template-columns: minmax(110px, 0.36fr) minmax(0, 1fr) auto;
    align-items: center;
    gap: var(--space-3);
  }
  .result-field.is-source label { color: var(--text); font-weight: 650; }
  .result-field .field-error { grid-column: 1 / -1; }
  .result-field-actions {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  /* Color Atlas Open Swatch Grid */
  .color-search-bar {
    position: sticky;
    top: 56px;
    z-index: 10;
    padding-block: var(--space-4);
    margin-bottom: var(--space-5);
    background: var(--nav-bg);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-3);
  }
  .color-search-bar .input { flex: 1 1 260px; max-width: 480px; border-radius: var(--radius-pill); }

  .color-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(156px, 1fr));
    gap: var(--space-4) var(--space-3);
  }
  .color-card {
    padding: 0;
    border: 0;
    background: transparent;
    color: var(--text);
    cursor: pointer;
    text-align: left;
    display: grid;
    gap: var(--space-2);
    transition: transform var(--duration-sm) var(--ease-out);
  }
  .color-card-swatch {
    width: 100%;
    height: 104px;
    border-radius: var(--radius-lg);
  }
  .color-card-meta { display: grid; gap: 2px; padding-inline: 2px; }
  .color-card-name { font-size: var(--text-xs); font-weight: 580; line-height: 1.3; }
  .color-card-code { color: var(--text-subtle); font: var(--text-2xs)/1.3 var(--font-mono); font-variant-numeric: tabular-nums; }

  .tool-links { display: flex; flex-wrap: wrap; gap: 8px; }
  .tool-link {
    min-height: 40px;
    min-width: 44px;
    display: inline-flex;
    align-items: center;
    padding: 0 14px;
    border: 0;
    border-radius: var(--radius-pill);
    background: var(--surface-soft);
    color: var(--text-muted);
    font-size: var(--text-2xs);
    text-decoration: none;
    transition: background var(--duration-sm) var(--ease-out), color var(--duration-sm) var(--ease-out);
  }

  /* ── Fluid Subpage Specimen Layout (Always-Dark Stage) ── */
  .fluid-stage {
    border-radius: var(--radius-2xl);
    overflow: hidden;
    padding: clamp(18px, 3vw, 34px);
    background: #111113;
    color: #f4f4f5;
    box-shadow: 0 24px 64px -28px rgba(10, 10, 14, 0.34);
    min-height: clamp(220px, 36vw, 420px);
    display: grid;
    place-items: center;
  }
  :root[data-theme='dark'] .fluid-stage {
    background: #0d0d10;
    box-shadow: 0 28px 72px -28px rgba(0, 0, 0, 0.85), inset 0 0 0 1px rgba(255, 255, 255, 0.06);
  }
  .fluid-stage img {
    width: auto;
    height: auto;
    max-width: min(100%, 920px);
    aspect-ratio: 2 / 1;
    object-fit: cover;
    border-radius: calc(var(--radius-2xl) - 8px);
    box-shadow: 0 24px 60px -18px rgba(0, 0, 0, 0.72), 0 0 0 1px rgba(255, 255, 255, 0.09);
  }

  .fluid-controls-bar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-4);
    margin-top: var(--space-5);
    padding-bottom: var(--space-3);
  }

  /* ── Whisper-Quiet Footer with Preferences ── */
  .site-footer {
    margin-top: var(--space-8);
    padding: var(--space-6) 0 var(--space-7);
    color: var(--text-subtle);
    font-size: var(--text-xs);
  }
  .site-footer-main {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-4) var(--space-6);
  }
  .footer-tagline { color: var(--text-subtle); max-width: 48ch; }
  .footer-links {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-1) var(--space-4);
  }
  .footer-links a {
    min-height: 44px;
    min-width: 44px;
    display: inline-flex;
    align-items: center;
    color: var(--text-muted);
    text-decoration: none;
    transition: color var(--duration-sm) var(--ease-out);
  }

  .site-footer-preferences {
    margin-top: var(--space-4);
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-4);
  }

  .nav-utility-group {
    display: inline-flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-4);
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
    padding: 3px;
    border-radius: var(--radius-pill);
    background: var(--surface-soft);
  }
  .nav-switch-option {
    min-width: 34px;
    height: 30px;
    min-height: 30px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0 10px;
    border: 0;
    border-radius: var(--radius-pill);
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;
    font-size: var(--text-2xs);
    font-weight: 560;
    line-height: 1;
    text-decoration: none;
    white-space: nowrap;
    transition: color var(--duration-sm) var(--ease-out), background var(--duration-sm) var(--ease-out);
  }
  .theme-option { width: 34px; padding: 0; }
  .theme-option-icon { width: 15px; height: 15px; }
  .nav-switch-option[aria-current='page'],
  .nav-switch-option[aria-pressed='true'] {
    background: var(--paper-elevated);
    color: var(--text);
    box-shadow: var(--shadow-subtle);
  }

  /* ── Helpers ── */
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

  .panel-copy-feedback {
    transition: color var(--duration-sm) var(--ease-out), transform var(--duration-sm) var(--ease-out);
  }

  /* ── Interactive States ── */
  .button:active,
  .preset:active,
  .segment:active,
  .palette-swatch:active,
  .color-card:active { transform: scale(0.98); }

  @media (hover: hover) {
    .nav-link:hover { color: var(--text); background: var(--surface-soft); }
    .button:hover { background: var(--hover-bg); }
    .button-primary:hover { background: var(--primary-hover-bg); }
    .button-quiet:hover { background: var(--surface-soft); color: var(--text); }
    .preset:hover { background: var(--surface-soft); color: var(--text); }
    .segment:hover:not([aria-pressed='true']) { color: var(--text); background: var(--surface-soft); }
    .palette-swatch:hover { transform: translateY(-4px); }
    .color-card:hover { transform: translateY(-2px); }
    .tool-link:hover { background: var(--hover-bg); color: var(--text); }
    .footer-links a:hover { color: var(--text); }
    .nav-switch-option:hover { color: var(--text); }
    .breadcrumb a:hover { color: var(--text); }
  }

  /* ── Responsive ── */
  @media (max-width: 900px) {
    .converter-stage-grid { grid-template-columns: 1fr; }
    .preview-frame { min-height: 220px; }
    .palette-grid { grid-template-columns: repeat(5, minmax(96px, 1fr)); overflow-x: auto; padding-bottom: var(--space-2); }
    .palette-swatch { min-height: 200px; }
  }

  @media (max-width: 680px) {
    .nav-menu-toggle {
      min-width: 44px;
      min-height: 44px;
      display: grid;
      place-items: center;
      padding: 0;
      border: 0;
      border-radius: var(--radius-pill);
      background: transparent;
      color: var(--text);
      cursor: pointer;
      list-style: none;
    }
    .nav-menu-toggle::-webkit-details-marker { display: none; }
    .nav-menu-icon,
    .nav-menu-icon::before,
    .nav-menu-icon::after {
      width: 18px;
      height: 1.5px;
      display: block;
      border-radius: var(--radius-pill);
      background: currentColor;
      content: '';
      transition: transform var(--duration-sm) var(--ease-out);
    }
    .nav-menu-icon { position: relative; }
    .nav-menu-icon::before { position: absolute; top: -5px; }
    .nav-menu-icon::after { position: absolute; top: 5px; }
    .nav-menu[open] .nav-menu-icon { background: transparent; }
    .nav-menu[open] .nav-menu-icon::before { top: 0; transform: rotate(45deg); }
    .nav-menu[open] .nav-menu-icon::after { top: 0; transform: rotate(-45deg); }

    .nav-menu-panel,
    .nav-menu:not([open]) > .nav-menu-panel { display: none; }
    .nav-menu[open] > .nav-menu-panel {
      position: absolute;
      top: 100%;
      right: 0;
      left: 0;
      display: grid;
      padding: var(--space-3) var(--shell-inline) var(--space-4);
      border-bottom: 1px solid var(--line);
      background: var(--paper-elevated);
      box-shadow: var(--shadow-popover);
    }
    .nav-links { display: grid; gap: 2px; }
    .nav-link { min-height: 44px; padding-inline: var(--space-2); }

    .page-heading { padding-top: 28px; margin-bottom: var(--space-5); }
    .result-field { grid-template-columns: 1fr; gap: var(--space-2); }
    .result-field-actions { justify-content: flex-start; }
    .site-footer-main, .site-footer-preferences { flex-direction: column; align-items: flex-start; }
  }

  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      scroll-behavior: auto !important;
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
    .skeleton-card::before, .skeleton-swatch { animation: none !important; }
  }
`
