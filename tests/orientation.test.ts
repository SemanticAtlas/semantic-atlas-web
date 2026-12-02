import { describe, expect, it } from 'vitest';
import { spaceOrientation, withSpaceOrientation, type ViewState } from '../src/index';

const state: ViewState = { version: 1, kind: 'space', camera: { target: [1, 2, 3], distance: 8, yaw: 0.3, pitch: 0.5 }, selected: 'a.md' };

describe('3D navigation adapter', () => {
	it('reads and changes orientation while keeping target, distance and selection', () => {
		expect(spaceOrientation(state)).toEqual({ yaw: 0.3, pitch: 0.5 });
		expect(withSpaceOrientation(state, { yaw: 1, pitch: -0.5 })).toEqual({ ...state, camera: { ...state.camera, yaw: 1, pitch: -0.5 } });
	});

	it('rejects a 2D view state', () => {
		const map: ViewState = { version: 1, kind: 'map', camera: { x: 0, y: 0, scale: 1, width: 100, height: 100 }, selected: null };
		expect(() => spaceOrientation(map)).toThrow();
	});
});
