export type Language = 'de' | 'en';

export function getLangFromCookies(Astro: any): Language {
  const cookieLang = Astro.cookies.get('lang')?.value;
  if (cookieLang === 'en') return 'en';
  return 'de';
}