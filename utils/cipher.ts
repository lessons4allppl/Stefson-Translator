import { CipherMap, ReverseCipherMap } from '../types';

const ENCODE_MAP: CipherMap = {
  ' ': '00',
  'A': '01', 'B': '02', 'C': '03', 'D': '04', 'E': '05',
  'F': '06', 'G': '07', 'H': '08', 'I': '09', 'J': '10',
  'K': '11', 'L': '12', 'M': '13', 'N': '14', 'O': '15',
  'P': '16', 'Q': '17', 'R': '18', 'S': '19', 'T': '20',
  'U': '21', 'V': '22', 'W': '23', 'X': '24', 'Y': '25',
  'Z': '26',
  '.': '27',
  '?': '28',
  '!': '29'
};

// Create reverse map for decoding
const DECODE_MAP: ReverseCipherMap = Object.entries(ENCODE_MAP).reduce((acc, [char, code]) => {
  acc[code] = char;
  return acc;
}, {} as ReverseCipherMap);

/**
 * Encodes text string to numeric cipher.
 * Ignores characters not in the map (e.g., ', ;).
 */
export const encodeToCipher = (text: string): string => {
  const upperText = text.toUpperCase();
  let result = '';
  
  for (const char of upperText) {
    const code = ENCODE_MAP[char];
    if (code) {
      result += code;
    }
    // If char is not in map, it is skipped/ignored as per requirements
  }
  
  return result;
};

/**
 * Decodes numeric cipher string back to text.
 * Filters out non-digit characters first.
 * Processes in pairs of 2.
 */
export const decodeToText = (cipher: string): string => {
  // Remove any non-digit characters that user might accidentally type
  const cleanCipher = cipher.replace(/[^0-9]/g, '');
  let result = '';

  for (let i = 0; i < cleanCipher.length; i += 2) {
    // If we have a pair
    if (i + 1 < cleanCipher.length) {
      const pair = cleanCipher.substring(i, i + 2);
      const char = DECODE_MAP[pair];
      if (char) {
        result += char;
      } else {
        // Optional: Handle unknown codes. For now, we can append a placeholder or ignore.
        // Given the strict rules, we'll ignore unknown codes to keep output clean.
      }
    }
  }

  return result;
};

export const formatCipherDisplay = (cipher: string): string => {
  // Optional utility to make long cipher strings readable if needed, 
  // but the requirement example "0102000304" implies a continuous string.
  return cipher;
};
