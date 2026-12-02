import { describe, expect, it } from 'vitest';
import { appendPropertyLink, propertyLinkPath } from '../src/index';

describe('proposing a link property', () => {
	it('preserves existing values, rejects incompatible data and detects resolved duplicates', () => {
		const same = (value: string): boolean => value === '[[target]]';
		expect(appendPropertyLink('[[old]]', '[[target]]', same)).toEqual(['[[old]]', '[[target]]']);
		expect(() => appendPropertyLink(['[[target]]'], '[[target]]', same)).toThrow('duplicate');
		expect(() => appendPropertyLink([1], '[[target]]', same)).toThrow('incompatible');
	});
	it('extracts wiki and Markdown paths for the host to resolve', () => {
		expect(propertyLinkPath('[[Folder/Note#heading|Label]]')).toBe('Folder/Note#heading');
		expect(propertyLinkPath('[Label](Folder/My%20note.md)')).toBe('Folder/My note.md');
		expect(propertyLinkPath('ordinary text')).toBeNull();
	});
});
