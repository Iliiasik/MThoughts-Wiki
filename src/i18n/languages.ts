export interface Language {
  code: string;
  tag: string;
  name: string;
}

export const LANGUAGES: Language[] = [
  { code: 'en', tag: 'en', name: 'English' },
  { code: 'de', tag: 'de', name: 'Deutsch' },
  { code: 'es', tag: 'es', name: 'Español' },
  { code: 'fr', tag: 'fr', name: 'Français' },
  { code: 'it', tag: 'it', name: 'Italiano' },
  { code: 'pl', tag: 'pl', name: 'Polski' },
  { code: 'pt-br', tag: 'pt-BR', name: 'Português' },
  { code: 'tr', tag: 'tr', name: 'Türkçe' },
  { code: 'ru', tag: 'ru', name: 'Русский' },
  { code: 'uk', tag: 'uk', name: 'Українська' },
  { code: 'ja', tag: 'ja', name: '日本語' },
  { code: 'ko', tag: 'ko', name: '한국어' },
  { code: 'zh-cn', tag: 'zh-CN', name: '简体中文' },
];

export const DEFAULT_LANGUAGE = LANGUAGES[0];

export function readLanguage(path: string): Language {
  const start = path.split('/')[1];
  return LANGUAGES.find(({ code }) => code === start) ?? DEFAULT_LANGUAGE;
}

export function addLanguage(path: string, { code }: Language): string {
  return code === DEFAULT_LANGUAGE.code || !path.startsWith('/') ? path : `/${code}${path}`;
}

export function removeLanguage(path: string): string {
  const { code } = readLanguage(path);
  return code === DEFAULT_LANGUAGE.code ? path : path.slice(code.length + 1) || '/';
}
