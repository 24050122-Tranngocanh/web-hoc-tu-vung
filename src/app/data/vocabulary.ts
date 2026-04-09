import vocabularyData from './vocabulary.json';

export interface VocabularyWord {
  id: number;
  word: string;
  translation: string;
  romanization?: string;
  category: string;
  level: 'Basic' | 'Intermediate' | 'Advanced';
}

export interface LanguageData {
  code: string;
  name: string;
  flag: string;
  speechLang: string;
  words: VocabularyWord[];
}

export const languagesData: LanguageData[] = vocabularyData as LanguageData[];
