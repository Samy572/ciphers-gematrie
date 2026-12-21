import { calcValue } from '../utils.js';
import { misparGadolTable } from '../tables/hebrew.js';
import { CipherFn } from '../types/cipherFn.js';

export const misparGadol: CipherFn = (text: string) =>
	calcValue(text, misparGadolTable);
