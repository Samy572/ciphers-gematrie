import { Table } from "./types/table.js";

// Helper to clean text
function cleanText(text: string) {
	return text.toUpperCase().replace(/[^A-Z]/g, '');
}

// Calculate value
export function calcValue(text: string, table: Table): number {
  return cleanText(text)
	.split('')
	.reduce((sum, char) => sum + (table[char] || 0), 0);
}

// Capital added, mixed
export function calcCapitals(text: string, table: Table): number {
	let sum = 0;
	for (const char of text) {
		let val = table[char];
		if (val) sum += val;
	}
	return sum;
}

// Hebrew has no case, and text copied from PDFs or old fonts can hold
// presentation forms (שׁ as one code point, ligatures, wide letters) that
// only NFKD turns back into plain letters.
export function calcHebrewValue(text: string, table: Table): number {
	return calcCapitals(text.normalize('NFKD'), table);
}
