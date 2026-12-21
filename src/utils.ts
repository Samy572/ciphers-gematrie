import { Table } from "./types/table.js";

// Case-insensitive. No alphabet filter: any character missing from the table
// (spaces, accents, Hebrew vowel points...) is worth 0, so the same function
// serves Latin and Hebrew tables.
export function calcValue(text: string, table: Table): number {
	return calcCapitals(text.toUpperCase(), table);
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