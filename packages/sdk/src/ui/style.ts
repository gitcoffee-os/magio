import { GUEST_SCROLLBAR_CSS } from '../scrollbar-style.ts';

const OC_ALIAS = {
  'surface-background': 'bg',
  'surface-elevated': 'elevated',
  'surface-elevated-foreground': 'elevated-fg',
  'surface-foreground': 'fg',
  'surface-muted-foreground': 'muted',
  'surface-muted': 'muted-surface',
  'surface-subtle': 'subtle',
  'interactive-border': 'border',
  'interactive-hover': 'hover',
  'interactive-active': 'active',
  'interactive-selection': 'selection',
  'interactive-selection-foreground': 'selection-fg',
  'interactive-focus-ring': 'focus',
  'primary': 'primary',
  'primary-foreground': 'primary-fg',
  'primary-text': 'primary-text',
  'success-text': 'success-text',
  'warning-text': 'warning-text',
  'error-text': 'error-text',
  'info-text': 'info-text',
  'status-success': 'success',
  'status-warning': 'warning',
  'status-error': 'error',
  'status-info': 'info',
  'font-sans': 'font',
  'font-mono': 'mono',
  'radius': 'radius',
} as const;

const v = (name: keyof typeof OC_ALIAS, fallback: string): string => (
  `var(--${name}, var(--mg-${OC_ALIAS[name]}, ${fallback}))`
);

const bg = v('surface-background', 'transparent');
const elevated = v('surface-elevated', 'transparent');
const elevatedFg = v('surface-elevated-foreground', 'inherit');
const fg = v('surface-foreground', 'inherit');
const muted = v('surface-muted-foreground', 'gray');
const secondary = v('surface-muted', 'transparent');
const border = v('interactive-border', 'currentColor');
const hover = v('interactive-hover', 'transparent');
const active = v('interactive-active', 'transparent');
const selection = v('interactive-selection', 'transparent');
const selectionFg = v('interactive-selection-foreground', 'inherit');
const primary = v('primary', 'currentColor');
const primaryText = v('primary-text', 'inherit');
const errorText = v('error-text', 'inherit');
const font = v('font-sans', 'inherit');
const mono = v('font-mono', 'monospace');
const radius = v('radius', '9px');
const controlRadius = `calc(${radius} - 2px)`;
const smallRadius = `calc(${radius} - 4px)`;

const mix = (color: string, pct: number, base = 'transparent'): string => (
  `color-mix(in srgb, ${color} ${pct}%, ${base})`
);

const focusFill = `background-image: linear-gradient(${hover}, ${hover});`;

const field = (edge: string, width = '0.5px'): string => `box-shadow: inset 0 0 0 ${width} ${edge}, var(--mg-sdk-field-lift);`;
const raised = 'border-color: var(--mg-sdk-edge); box-shadow: var(--mg-sdk-raised-lift);';
const litButton = 'box-shadow: var(--mg-sdk-lit);';

const darkLift = `inset 0 0.5px 0 0 ${mix(fg, 8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`;
const THEME_VARS = `
:root {
  --mg-sdk-edge: ${mix(fg, 16)};
  --mg-sdk-field-bg: ${elevated};
  --mg-sdk-raised-bg: ${bg};
  --mg-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --mg-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --mg-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --mg-sdk-float-edge: rgb(0 0 0 / 0.14);
  --mg-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-mg-theme="dark"] {
  --mg-sdk-edge: ${mix(fg, 14)};
  --mg-sdk-field-bg: ${mix(bg, 50, elevated)};
  --mg-sdk-raised-bg: ${elevated};
  --mg-sdk-field-lift: ${darkLift};
  --mg-sdk-raised-lift: ${darkLift};
  --mg-sdk-lit: ${darkLift};
  --mg-sdk-float-edge: rgb(0 0 0 / 0.55);
  --mg-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`;

const tone = (name: 'success' | 'warning' | 'error' | 'info'): string => {
  const color = v(`status-${name}`, 'currentColor');
  return `
.mg-sdk[data-tone="${name}"], .mg-sdk [data-tone="${name}"] { --mg-sdk-tone: ${color}; --mg-sdk-tone-text: ${v(`${name}-text`, 'inherit')}; }`;
};

export const len = (px: number): string => `calc(${px}rem / 14)`;

const UI_SIZE_CSS = `
.mg-sdk { box-sizing: border-box; font-size: 0.875rem; line-height: 1.45; }
.mg-sdk *, .mg-sdk *::before, .mg-sdk *::after { box-sizing: border-box; }
/* :where() keeps the reset at zero specificity so every primitive class below overrides it. */
:where(.mg-sdk) :where(button, input, textarea), :where(button.mg-sdk, input.mg-sdk, textarea.mg-sdk) { font: inherit; color: inherit; margin: 0; }
:where(.mg-sdk) :where(button), :where(button.mg-sdk) { cursor: pointer; background: none; border: 0; padding: 0; }
.mg-sdk button:disabled, button.mg-sdk:disabled, .mg-sdk[aria-disabled="true"], .mg-sdk [aria-disabled="true"] { opacity: .5; pointer-events: none; }

.mg-sdk-btn { display: inline-flex; align-items: center; justify-content: center; gap: ${len(8)}; height: ${len(32)}; padding: 0 ${len(12)}; border: 1px solid transparent; font-size: 0.875rem; font-weight: 500; line-height: 1; white-space: nowrap; }
.mg-sdk-btn[data-size="sm"] { gap: ${len(6)}; height: ${len(28)}; padding: 0 ${len(10)}; font-size: 0.8125rem; }
.mg-sdk-btn[data-size="xs"] { gap: ${len(4)}; height: ${len(24)}; padding: 0 ${len(8)}; font-size: 0.75rem; }
.mg-sdk-btn[data-loading="true"] { opacity: .5; pointer-events: none; }
.mg-sdk-btn > .mg-sdk-spinner-ring { width: ${len(14)}; height: ${len(14)}; }

.mg-sdk-field { display: flex; flex-direction: column; gap: ${len(4)}; min-width: 0; }
.mg-sdk-field-label { font-size: 0.8125rem; font-weight: 500; }
.mg-sdk-field-note { font-size: 0.75rem; }
.mg-sdk-input { display: block; width: 100%; min-width: 0; height: ${len(32)}; padding: 0 ${len(10)}; border: 0; font-size: 0.875rem; line-height: 1.45; appearance: none; }
textarea.mg-sdk-input { height: auto; padding: ${len(8)} ${len(10)}; resize: vertical; }

.mg-sdk-search { position: relative; min-width: 0; }
.mg-sdk-search .mg-sdk-input { padding-left: ${len(34)}; padding-right: ${len(34)}; }
.mg-sdk-search-icon { position: absolute; left: ${len(11)}; top: 50%; transform: translateY(-50%); pointer-events: none; }
.mg-sdk-search-clear { position: absolute; right: ${len(6)}; top: 50%; transform: translateY(-50%); display: none; align-items: center; justify-content: center; width: ${len(24)}; height: ${len(24)}; }
.mg-sdk-search[data-active="true"] .mg-sdk-search-clear { display: inline-flex; }

.mg-sdk-select { position: relative; display: flex; flex-direction: column; gap: ${len(4)}; min-width: 0; }
.mg-sdk-trigger { display: inline-flex; align-items: center; gap: ${len(6)}; align-self: flex-start; width: auto; max-width: 100%; min-width: 0; height: ${len(28)}; padding: 0 ${len(10)}; border: 1px solid transparent; font-size: 0.8125rem; text-align: left; }
.mg-sdk-trigger-value { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.mg-sdk-trigger-chevron { flex: 0 0 auto; }
.mg-sdk-popup { position: fixed; z-index: 50; display: flex; flex-direction: column; gap: ${len(2)}; min-width: ${len(160)}; max-width: calc(100vw - ${len(16)}); max-height: min(${len(320)}, calc(100vh - ${len(16)})); overflow: auto; padding: ${len(4)}; border: 1px solid transparent; }
.mg-sdk-popup-search { flex: 0 0 auto; padding: ${len(2)} ${len(2)} ${len(4)}; }
.mg-sdk-popup-search .mg-sdk-input { height: ${len(28)}; font-size: 0.8125rem; }
.mg-sdk-option { display: flex; align-items: center; gap: ${len(8)}; width: 100%; padding: ${len(6)} ${len(8)}; font-size: 0.8125rem; text-align: left; }
.mg-sdk-option-label { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.mg-sdk-option-hint { flex: 0 0 auto; font-size: 0.75rem; }
.mg-sdk-option-check { flex: 0 0 auto; display: inline-flex; width: ${len(14)}; visibility: hidden; }
.mg-sdk-option[aria-selected="true"] > .mg-sdk-option-check { visibility: visible; }
.mg-sdk-popup-empty { padding: ${len(8)}; font-size: 0.8125rem; }

.mg-sdk-check { display: inline-flex; align-items: flex-start; gap: ${len(8)}; width: 100%; text-align: left; }
.mg-sdk-check-box { flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; width: ${len(14)}; height: ${len(14)}; margin-top: ${len(3)}; border: 1px solid transparent; }
.mg-sdk-check-box > svg { display: none; }
.mg-sdk-check[aria-checked="true"] .mg-sdk-check-box > svg { display: block; }
.mg-sdk-check-thumb { flex: 0 0 auto; position: relative; width: ${len(36)}; height: ${len(20)}; --mg-sdk-thumb-travel: ${len(16)}; }
.mg-sdk-check-thumb::after { content: ""; position: absolute; top: ${len(2)}; left: ${len(2)}; width: ${len(16)}; height: ${len(16)}; }
.mg-sdk-check-text { display: flex; flex-direction: column; min-width: 0; }
.mg-sdk-check-label { font-size: 0.875rem; }
.mg-sdk-check-desc { font-size: 0.75rem; }

.mg-sdk-tabs { display: inline-flex; gap: ${len(2)}; padding: ${len(2)}; max-width: 100%; overflow: auto; }
.mg-sdk-tab { display: inline-flex; align-items: center; gap: ${len(6)}; height: ${len(28)}; padding: 0 ${len(10)}; border: 1px solid transparent; font-size: 0.8125rem; font-weight: 500; white-space: nowrap; }
.mg-sdk-tab-count { font-size: 0.75rem; font-variant-numeric: tabular-nums; }

.mg-sdk-badge { display: inline-flex; align-items: center; padding: ${len(1)} ${len(6)}; font-size: ${len(11)}; font-weight: 500; line-height: ${len(16)}; white-space: nowrap; }

.mg-sdk-list { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.mg-sdk-row { display: flex; align-items: center; gap: ${len(8)}; width: 100%; padding: ${len(6)} ${len(8)}; text-align: left; }
.mg-sdk-row-lead { flex: 0 0 auto; width: ${len(64)}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.mg-sdk-row-main { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; }
.mg-sdk-row-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.mg-sdk-row-sub { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.mg-sdk-row-meta { flex: 0 0 auto; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.mg-sdk-list-empty { padding: ${len(16)} ${len(8)}; text-align: center; font-size: 0.8125rem; }

.mg-sdk-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: ${len(4)}; padding: ${len(40)} ${len(16)}; text-align: center; }
.mg-sdk-empty-title { margin: 0; font-size: 0.8125rem; font-weight: 600; }
.mg-sdk-empty-body { margin: 0; max-width: 32rem; font-size: 0.8125rem; }
.mg-sdk-empty-action { margin-top: ${len(12)}; }

@keyframes mg-sdk-spin { to { transform: rotate(360deg); } }
.mg-sdk-spinner { display: inline-flex; align-items: center; gap: ${len(8)}; font-size: 0.8125rem; }
.mg-sdk-spinner-ring { width: ${len(16)}; height: ${len(16)}; border: 2px solid transparent; animation: mg-sdk-spin .8s linear infinite; }
.mg-sdk-spinner[data-size="sm"] .mg-sdk-spinner-ring { width: ${len(12)}; height: ${len(12)}; }

.mg-sdk-banner { display: flex; align-items: flex-start; gap: ${len(12)}; padding: ${len(8)} ${len(12)}; border: 1px solid transparent; }
.mg-sdk-banner-text { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: ${len(2)}; }
.mg-sdk-banner-title { font-size: 0.8125rem; font-weight: 500; }
.mg-sdk-banner-body { font-size: 0.8125rem; }
.mg-sdk-banner-action { flex: 0 0 auto; }

.mg-sdk-separator { display: flex; align-items: center; gap: ${len(8)}; width: 100%; margin: ${len(8)} 0; font-size: 0.75rem; }
.mg-sdk-separator::before, .mg-sdk-separator::after { content: ""; flex: 1 1 auto; height: 1px; }
.mg-sdk-separator[data-labeled="false"]::after { display: none; }
.mg-sdk-popup > .mg-sdk-separator { margin: ${len(4)} 0; }

.mg-sdk-progress { display: flex; flex-direction: column; gap: ${len(4)}; min-width: 0; }
.mg-sdk-progress-label { display: flex; justify-content: space-between; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.mg-sdk-progress-track { height: ${len(6)}; overflow: hidden; }
.mg-sdk-progress-fill { height: 100%; transform-origin: left; transition: transform 200ms ease-out; }
.mg-sdk-progress-value { display: inline-flex; align-items: center; gap: ${len(2)}; }
.mg-sdk-progress[data-done="true"] .mg-sdk-progress-value { font-weight: 600; }

.mg-sdk-menu { position: relative; display: inline-flex; }

.mg-sdk-text { white-space: pre-wrap; overflow-wrap: anywhere; }
.mg-sdk-text img { display: block; max-width: 100%; margin: ${len(8)} 0; }

/* Under a finger the controls reach the app's touch sizes: rows and options 44px like its sheets, every other
   control at least 36px. Inputs keep 16px text, below which iOS zooms the page on focus. */
@media (pointer: coarse) {
  .mg-sdk-btn, .mg-sdk-input { height: ${len(40)}; }
  .mg-sdk-btn[data-size="sm"], .mg-sdk-btn[data-size="xs"], .mg-sdk-trigger, .mg-sdk-tab, .mg-sdk-popup-search .mg-sdk-input { height: ${len(36)}; }
  .mg-sdk-input, .mg-sdk-popup-search .mg-sdk-input { font-size: max(16px, 0.875rem); }
  .mg-sdk-search-clear { width: ${len(36)}; height: ${len(36)}; right: 0; }
  .mg-sdk-row, .mg-sdk-option { min-height: ${len(44)}; }
  .mg-sdk-check { min-height: ${len(36)}; padding: ${len(8)} 0; }
}
`;

export const GUEST_UI_LOOK_CSS = `${THEME_VARS}
.mg-sdk { color: ${fg}; font-family: ${font}; }
.mg-sdk :focus-visible, .mg-sdk:focus-visible { outline: none; }
.mg-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.mg-sdk:focus-visible { ${focusFill} }
.mg-sdk-mono { font-family: ${mono}; }
.mg-sdk-muted { color: ${muted}; }
${tone('success')}${tone('warning')}${tone('error')}${tone('info')}
.mg-sdk[data-tone="primary"], .mg-sdk [data-tone="primary"] { --mg-sdk-tone: ${primary}; --mg-sdk-tone-text: ${primaryText}; }

.mg-sdk-btn { border-radius: ${controlRadius}; transition: background 150ms ease-out, color 150ms ease-out; }
.mg-sdk-btn[data-size="xs"] { border-radius: ${smallRadius}; }
.mg-sdk-btn[data-variant="default"] { color: ${primaryText}; background: ${mix(primary, 10, bg)}; border-color: ${mix(primary, 12)}; ${litButton} }
.mg-sdk-btn[data-variant="default"]:hover { background: ${mix(primary, 16, bg)}; }
.mg-sdk-btn[data-variant="default"]:active { background: ${mix(primary, 22, bg)}; box-shadow: none; }
.mg-sdk-btn[data-variant="secondary"] { background: ${secondary}; color: var(--mg-fg); }
.mg-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${hover}, ${hover}); }
.mg-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${active}, ${active}); }
.mg-sdk-btn[data-variant="outline"] { background: var(--mg-sdk-raised-bg); color: ${elevatedFg}; ${raised} }
.mg-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${hover}, ${hover}); }
.mg-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${active}, ${active}); box-shadow: none; }
.mg-sdk-btn[data-variant="ghost"] { background: transparent; }
.mg-sdk-btn[data-variant="ghost"]:hover { background: ${hover}; }
.mg-sdk-btn[data-variant="ghost"]:active { background: ${active}; }
.mg-sdk-btn[data-variant="destructive"] { --mg-sdk-tone: ${v('status-error', 'red')}; color: ${errorText}; background: ${mix('var(--mg-sdk-tone)', 7, bg)}; border-color: ${mix('var(--mg-sdk-tone)', 12)}; ${litButton} }
.mg-sdk-btn[data-variant="destructive"]:hover { background: ${mix('var(--mg-sdk-tone)', 9, bg)}; }
.mg-sdk-btn[data-variant="destructive"]:active { background: ${mix('var(--mg-sdk-tone)', 11, bg)}; box-shadow: none; }

.mg-sdk-field-note { color: ${muted}; }
.mg-sdk-field[data-invalid="true"] .mg-sdk-field-note { color: ${errorText}; }
.mg-sdk-input { border-radius: ${controlRadius}; background: var(--mg-sdk-field-bg); color: ${elevatedFg}; ${field('var(--mg-sdk-edge)')} transition: background 150ms ease-out; }
.mg-sdk-input::placeholder { color: ${muted}; }
.mg-sdk-input:hover:not(:focus) { background-image: linear-gradient(${hover}, ${hover}); }
.mg-sdk-input:focus, .mg-sdk-input:focus-visible { ${field(mix(fg, 26), '1px')} }
.mg-sdk-field[data-invalid="true"] .mg-sdk-input, .mg-sdk-field[data-invalid="true"] .mg-sdk-input:focus { ${field(v('status-error', 'red'), '1px')} }
.mg-sdk-input[data-mono="true"] { font-family: ${mono}; }

.mg-sdk-search-icon { color: ${muted}; }
.mg-sdk-search[data-active="true"] .mg-sdk-search-icon { color: ${primary}; }
.mg-sdk-search-clear { border-radius: ${smallRadius}; color: ${muted}; }
.mg-sdk-search-clear:hover { background: ${hover}; color: ${fg}; }

.mg-sdk-trigger { border-radius: ${controlRadius}; background: var(--mg-sdk-raised-bg); color: ${elevatedFg}; ${raised} transition: background 150ms ease-out; }
.mg-sdk-trigger:hover { background-image: linear-gradient(${hover}, ${hover}); }
.mg-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${active}, ${active}); }
.mg-sdk-trigger-value[data-empty="true"] { color: ${muted}; }
.mg-sdk-trigger-chevron { color: ${muted}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.mg-sdk-popup { --surface-foreground: ${elevatedFg}; border-color: var(--mg-sdk-float-edge); border-radius: 12px; background: ${elevated}; background-clip: padding-box; color: ${elevatedFg}; box-shadow: var(--mg-sdk-float); }
.mg-sdk-option { border-radius: 8px; }
.mg-sdk-option[data-active="true"] { background: ${hover}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.mg-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${selection}; color: ${selectionFg}; }
.mg-sdk-option-check { color: ${fg}; }
.mg-sdk-option[data-destructive="true"] { color: ${errorText}; }
.mg-sdk-option[data-destructive="true"][data-active="true"] { background: ${mix(v('status-error', 'red'), 10)}; }
.mg-sdk-option-hint { color: ${muted}; }
.mg-sdk-popup-empty { color: ${muted}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.mg-sdk-check-box { border-color: ${border}; border-radius: 4px; color: ${fg}; transition: border-color 150ms ease-out; }
.mg-sdk-check[aria-checked="true"] .mg-sdk-check-box { border-color: ${mix(fg, 60, border)}; }
.mg-sdk-check-thumb { border-radius: 9999px; background: ${border}; transition: background 150ms ease-out; }
.mg-sdk-check-thumb::after { border-radius: 9999px; background: ${bg}; transition: transform 150ms ease-out; }
.mg-sdk-check[aria-checked="true"] .mg-sdk-check-thumb { background: ${primary}; }
.mg-sdk-check[aria-checked="true"] .mg-sdk-check-thumb::after { transform: translateX(var(--mg-sdk-thumb-travel, 16px)); }
.mg-sdk-check:focus-visible { box-shadow: none; }
.mg-sdk-check:focus-visible .mg-sdk-check-box, .mg-sdk-check:focus-visible .mg-sdk-check-thumb { ${focusFill} }
.mg-sdk-check-desc { color: ${muted}; }

.mg-sdk-tabs { border-radius: 10px; }
.mg-sdk-tabs[data-track="true"] { background: ${mix(fg, 4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.mg-sdk-tab { border-radius: 8px; color: ${muted}; transition: color 150ms ease-out, background 150ms ease-out; }
.mg-sdk-tab:hover { color: ${fg}; }
.mg-sdk-tab[aria-selected="true"] { color: ${selectionFg}; background: ${selection}; border-color: ${border}; }
.mg-sdk-tabs[data-track="true"] .mg-sdk-tab[aria-selected="true"] { color: ${elevatedFg}; background: var(--mg-sdk-raised-bg); ${raised} }
.mg-sdk-tab-count { color: ${muted}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.mg-sdk-badge { border-radius: 9999px; background: ${mix(fg, 6)}; color: ${muted}; }
.mg-sdk-badge[data-tone] { color: var(--mg-sdk-tone-text, var(--mg-sdk-tone)); background: ${mix('var(--mg-sdk-tone)', 15)}; }

.mg-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.mg-sdk-row:hover, .mg-sdk-row[data-active="true"] { background: ${hover}; }
.mg-sdk-row[aria-selected="true"] { background: ${selection}; color: ${selectionFg}; }
.mg-sdk-row-lead { font-family: ${mono}; color: ${muted}; }
.mg-sdk-row-sub { color: ${muted}; }
.mg-sdk-row-meta { color: ${muted}; }
.mg-sdk-row[aria-selected="true"] .mg-sdk-row-lead, .mg-sdk-row[aria-selected="true"] .mg-sdk-row-sub, .mg-sdk-row[aria-selected="true"] .mg-sdk-row-meta { color: inherit; opacity: .75; }
.mg-sdk-list-empty { color: ${muted}; }

.mg-sdk-empty-body { color: ${muted}; }

.mg-sdk-spinner { color: ${muted}; }
.mg-sdk-spinner-ring { border-color: ${border}; border-top-color: ${primary}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.mg-sdk-banner { border-color: transparent; border-radius: 8px; background: ${mix('var(--mg-sdk-tone)', 10)}; }
.mg-sdk-banner-title { color: var(--mg-sdk-tone-text, var(--mg-sdk-tone)); }
.mg-sdk-banner-body { color: ${muted}; }

.mg-sdk-separator { color: ${muted}; }
.mg-sdk-separator::before, .mg-sdk-separator::after { background: ${mix(border, 40)}; }

.mg-sdk-progress-label { color: ${muted}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.mg-sdk-progress-track { border-radius: 9999px; background: ${mix(fg, 6)}; }
.mg-sdk-progress-fill { border-radius: 9999px; background: var(--mg-sdk-tone, ${primary}); }
.mg-sdk-progress-track[aria-valuenow="100"] > .mg-sdk-progress-fill:not([data-tone]) { background: ${v('status-success', 'currentColor')}; }
.mg-sdk-progress[data-done="true"] .mg-sdk-progress-value { color: ${v('success-text', 'inherit')}; }

.mg-sdk-text a { color: ${primaryText}; text-decoration: underline; text-underline-offset: 2px; }
.mg-sdk-text img { border-radius: 8px; border: 1px solid ${mix(border, 60)}; }
`;

export const UI_CSS = `
${GUEST_SCROLLBAR_CSS}
${UI_SIZE_CSS}
${GUEST_UI_LOOK_CSS}`;
