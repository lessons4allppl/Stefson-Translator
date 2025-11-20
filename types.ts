export interface CipherMap {
  [key: string]: string;
}

export interface ReverseCipherMap {
  [key: string]: string;
}

export type TranslationDirection = 'text-to-cipher' | 'cipher-to-text';
