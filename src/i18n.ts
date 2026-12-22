export type Lang = 'de' | 'en';

/** Both languages sit next to each other in the markup: t('Hallo', 'Hello') */
export const pick = (lang: Lang) => (de: string, en: string) => (lang === 'en' ? en : de);

/** German lives at the root, English under /en */
export const url = (lang: Lang, path = '/') => (lang === 'en' ? '/en' : '') + path;
