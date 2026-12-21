import { describe, it, expect } from 'vitest';
import { ciphers, createCipher } from '../index.js';

describe('ciphers', () => {
	// Same values as the README quick start. Changing any of them changes
	// results for existing users, so it needs a major release.
	it('returns the value of every cipher for hello', () => {
		expect(ciphers('hello')).toEqual({
			Ordinal: 52,
			Reduction: 25,
			ReverseOrdinal: 83,
			ReverseReduction: 20,
			Standard: 133,
			Latin: 103,
			Sumerian: 312,
			ReverseSumerian: 498,
			CapitalsMixed: 104,
			CapitalsAdded: 52,
			ReverseCapsMixed: 166,
			ReverseCapsAdded: 83,
			ReverseStandard: 650,
			Satanic: 227,
			ReverseSatanic: 258,
			SingleReduction: 25,
			KvException: 25,
			SkvException: 25,
			ReverseSingleReduction: 29,
			EpException: 38,
			EhpException: 47,
			Primes: 151,
			Trigonal: 327,
			Squares: 602,
			Fibonacci: 458,
			ReversePrimes: 277,
			ReverseTrigonal: 761,
			ReverseSquares: 1439,
			Chaldean: 23,
			Septenary: 17,
			Keypad: 23,
		});
	});
});

describe('createCipher', () => {
	// 2.x behaviour: only the letters A to Z of the text are counted.
	it('ignores table keys outside A to Z', () => {
		const cipher = createCipher({ A: 1, É: 10, '1': 100, ' ': 1000 });
		expect(cipher('aÉ1 a')).toBe(2);
	});
});
