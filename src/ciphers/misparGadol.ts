import { calcHebrewValue } from '../utils.js';
import { misparGadolTable } from '../tables/hebrew.js';
import { CipherFn } from '../types/cipherFn.js';

export const misparGadol: CipherFn = (text: string) =>
	calcHebrewValue(text, misparGadolTable);
