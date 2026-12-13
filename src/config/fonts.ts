/**
 * Fonts used by the site. Mirror of the reference `config/fonts.ts`.
 * The font files are loaded from Google Fonts in index.html.
 */
export const fonts = ['roboto', 'montserrat', 'lato', 'system'] as const

export type FontName = (typeof fonts)[number]

export const defaultFont: FontName = 'roboto'
