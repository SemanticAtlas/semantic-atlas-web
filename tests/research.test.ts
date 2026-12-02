import { describe, expect, it } from 'vitest';
import { answerPrompt, parseAnswer, editPrompt, parseEdits, editDiff, applyIfUnchanged } from '../src/research';

describe('portable, reviewable research', () => {
	it('includes only supplied sources and validates cited source numbers', () => {
		expect(JSON.parse(answerPrompt('Why?', [{ path: 'a.md', excerpt: 'fact' }]).user)).toEqual({ question: 'Why?', sources: [{ number: 1, path: 'a.md', excerpt: 'fact' }] });
		expect(parseAnswer('{"answer":"Yes","sources":[1,1]}', 1)).toEqual({ answer: 'Yes', sources: [1] });
		expect(() => parseAnswer('{"answer":"Yes","sources":[2]}', 1)).toThrow();
	});
	it('rejects invented or duplicate target paths and detects edits after preview', () => {
		const targets = [{ path: 'a.md', content: 'a\nold\nz' }];
		expect(JSON.parse(editPrompt('q', 'a', targets).user)).toEqual({ question: 'q', answer: 'a', notes: targets });
		expect(() => parseEdits('{"edits":[{"path":"b.md","content":"x"}]}', targets)).toThrow();
		expect(() => parseEdits('{"edits":[{"path":"a.md","content":"x"},{"path":"a.md","content":"y"}]}', targets)).toThrow();
		const edit = parseEdits('{"edits":[{"path":"a.md","content":"a\\nnew\\nz"}]}', targets)[0]!;
		expect(editDiff(edit.before, edit.content)).toEqual([{ kind: 'context', text: 'a' }, { kind: 'removed', text: 'old' }, { kind: 'added', text: 'new' }, { kind: 'context', text: 'z' }]);
		expect(applyIfUnchanged(targets[0]!.content, edit)).toBe(edit.content);
		expect(() => applyIfUnchanged('changed', edit)).toThrow();
	});
});
