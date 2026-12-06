import { getReadableThemeColors } from '@/lib/theme/readableColors';
import type { Theme } from '@/types/theme';


const CHART_SERIES = {
    dark: ['#60a5fa', '#2dd4bf', '#a78bfa', '#f472b6', '#a3e635'],
    light: ['#2563eb', '#0d9488', '#7c3aed', '#db2777', '#65a30d'],
} as const;

const SERIES_COUNT = 6;

export const chartSeriesColors = (theme: Theme): string[] => [theme.colors.primary.base, ...CHART_SERIES[theme.metadata.variant]];

export const seriesColor = (index: number) => `var(--mg-series-${(index % SERIES_COUNT) + 1})`;

const TONES = ['success', 'warning', 'error', 'info'] as const;

export const TILE_TONES = {
    dark: { '--mg-tile-tone': '3%', '--mg-tile-inset-tone': '4.5%', '--mg-tile-hover-tone': '5.5%' },
    light: { '--mg-tile-tone': '4%', '--mg-tile-inset-tone': '6%', '--mg-tile-hover-tone': '7%' },
} as const;

export function kitVariables(theme: Theme) {
    const readable = getReadableThemeColors(theme);
    const { status } = theme.colors;
    return {
        ...Object.fromEntries(chartSeriesColors(theme).map((color, index) => [`--mg-series-${index + 1}`, color])),
        '--mg-tone-success': status.success,
        '--mg-tone-warning': status.warning,
        '--mg-tone-error': status.error,
        '--mg-tone-info': status.info,
        '--mg-success-text': readable.tinted.success,
        '--mg-warning-text': readable.tinted.warning,
        '--mg-error-text': readable.tinted.error,
        '--mg-info-text': readable.tinted.info,
        ...TILE_TONES[theme.metadata.variant],
    };
}

const rem = (amount: number) => `calc(var(--mg-rem,1rem) * ${amount})`;

export const KIT_SHARED_CSS = `.mg-box{box-sizing:border-box;padding:${rem(0.625)} ${rem(0.75)};border-radius:${rem(0.75)};background-color:color-mix(in srgb,var(--foreground) var(--mg-tile-tone),transparent)}`
    + '.mg-box .mg-box{background-color:color-mix(in srgb,var(--foreground) var(--mg-tile-inset-tone),transparent)}'
    + '.mg-badge{display:inline-flex;align-items:center;padding:.0625em .5em;border-radius:999px;background-color:color-mix(in srgb,var(--foreground) 6%,transparent);color:var(--muted-foreground);font-size:.8125em;font-weight:500;line-height:1.45;white-space:nowrap}'
    + '.mg-badge[data-tone]{background-color:color-mix(in srgb,var(--mg-tone) 15%,transparent);color:var(--mg-tone-text)}'
    + TONES.map((tone) => `.mg-badge[data-tone=${tone}]{--mg-tone:var(--mg-tone-${tone});--mg-tone-text:var(--mg-${tone}-text)}`).join('')
    + '.mg-dot{display:inline-block;width:.5em;height:.5em;border-radius:50%;background-color:var(--color,var(--mg-series-1));vertical-align:.1em}'
    + '.mg-track,.mg-bar{background-color:color-mix(in srgb,var(--foreground) 6%,transparent)}'
    + `.mg-bar{display:block;height:${rem(0.375)};border-radius:999px;overflow:hidden}`
    + '.mg-bar::before{content:"";display:block;width:var(--value,0%);max-width:100%;height:100%;border-radius:inherit;background-color:var(--color,var(--mg-series-1))}';

export function ensureKitStyles() {
    if (document.querySelector('style[data-mg-visual-kit]')) return;
    const style = document.createElement('style');
    style.dataset.mgVisualKit = '';
    style.textContent = KIT_SHARED_CSS;
    document.head.append(style);
}
