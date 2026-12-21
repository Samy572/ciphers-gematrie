import { describe, it, expect } from 'vitest';
import { misparHechrachi, misparGadol } from '../index.js';

// Built from code points (U+05D0..U+05EA) so a mistyped glyph cannot slip in.
const allLetters = Array.from({ length: 27 }, (_, i) =>
	String.fromCodePoint(0x05d0 + i),
);
const finalLetters = ['ך', 'ם', 'ן', 'ף', 'ץ'];
const alphabet = allLetters.filter((letter) => !finalLetters.includes(letter));

describe('Hebrew test fixtures', () => {
	it('has the 22 regular letters and the 5 final letters', () => {
		expect(alphabet).toHaveLength(22);
		expect(finalLetters.every((letter) => allLetters.includes(letter)))
			.toBe(true);
		expect(alphabet[0]).toBe('א');
		expect(alphabet[21]).toBe('ת');
	});
});

describe('misparHechrachi', () => {
	it('sums the standard value of each Hebrew letter', () => {
		expect(misparHechrachi('שלום')).toBe(300 + 30 + 6 + 40);
		expect(misparHechrachi('אמת')).toBe(1 + 40 + 400);
	});

	it('gives final letters the value of their regular form', () => {
		expect(misparHechrachi('ךםןףץ')).toBe(20 + 40 + 50 + 80 + 90);
		expect(misparHechrachi('ךםןףץ')).toBe(misparHechrachi('כמנפצ'));
	});

	it('ignores vowel points and cantillation marks', () => {
		expect(misparHechrachi('שָׁלוֹם')).toBe(376);
		expect(misparHechrachi('בְּרֵאשִׁ֖ית')).toBe(misparHechrachi('בראשית'));
	});

	it('ignores spaces, punctuation and Latin letters', () => {
		expect(misparHechrachi('שלום, hello עולם!')).toBe(376 + 146);
	});

	// Presentation forms are single code points found in text copied from
	// PDFs or old fonts; they must count as the letters they stand for.
	it('counts presentation forms as their letters', () => {
		expect(misparHechrachi('\uFB2A')).toBe(300); // shin with shin dot
		expect(misparHechrachi('\uFB35')).toBe(6); // vav with dagesh
		expect(misparHechrachi('\uFB21')).toBe(1); // wide alef
		expect(misparHechrachi('\uFB4F')).toBe(1 + 30); // alef-lamed ligature
	});
});

describe('misparGadol', () => {
	it('gives regular letters their standard value', () => {
		for (const letter of alphabet) {
			expect(misparGadol(letter)).toBe(misparHechrachi(letter));
		}
	});

	it('continues the sequence after ת with final letters', () => {
		expect(finalLetters.map((letter) => misparGadol(letter)))
			.toEqual([500, 600, 700, 800, 900]);
	});

	it('sums a word, ignoring vowel points', () => {
		expect(misparGadol('שלום')).toBe(300 + 30 + 6 + 600);
		expect(misparGadol('שָׁלוֹם')).toBe(936);
	});

	it('counts presentation forms of final letters as final letters', () => {
		expect(misparGadol('\uFB3A')).toBe(500); // final kaf with dagesh
	});
});
