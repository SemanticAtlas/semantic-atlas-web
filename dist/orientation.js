/** Adapt an element's camera state to an external orbit navigation widget. */
export function spaceOrientation(state) {
    if (state.kind !== 'space' || !('target' in state.camera))
        throw new Error('Expected a 3D space view');
    return { yaw: state.camera.yaw, pitch: state.camera.pitch };
}
/** Preserve target, distance and selection when the host turns the camera. */
export function withSpaceOrientation(state, orientation) {
    if (state.kind !== 'space' || !('target' in state.camera))
        throw new Error('Expected a 3D space view');
    return { ...state, camera: { ...state.camera, ...orientation } };
}
//# sourceMappingURL=orientation.js.map