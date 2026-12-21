import { describe, it, expect } from 'vitest';
import { misparHechrachi } from '../index.js';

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
});
