import { calcHebrewValue } from '../utils.js';
import { misparHechrachiTable } from '../tables/hebrew.js';
import { CipherFn } from '../types/cipherFn.js';

export const misparHechrachi: CipherFn = (text: string) =>
	calcHebrewValue(text, misparHechrachiTable);
