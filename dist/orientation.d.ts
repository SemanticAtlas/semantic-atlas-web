import type { ViewState } from '@semanticatlas/core';
export interface SpaceOrientation {
    yaw: number;
    pitch: number;
}
/** Adapt an element's camera state to an external orbit navigation widget. */
export declare function spaceOrientation(state: ViewState): SpaceOrientation;
/** Preserve target, distance and selection when the host turns the camera. */
export declare function withSpaceOrientation(state: ViewState, orientation: SpaceOrientation): ViewState;
//# sourceMappingURL=orientation.d.ts.map