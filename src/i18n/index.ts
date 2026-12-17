import { en } from './en';
import { ta } from './ta';
import type { LanguageCode } from '@/types/agri';
import type { TranslationDictionary } from './types';

export { SUPPORTED_LANGUAGES, FUTURE_INDIAN_LANGUAGES } from './types';
export type { LanguageConfig, TranslationDictionary } from './types';

const DICTIONARIES: Record<LanguageCode, TranslationDictionary> = {
  en,
  ta,
};

export function getDictionary(lang: LanguageCode): TranslationDictionary {
  return DICTIONARIES[lang] ?? en;
}
