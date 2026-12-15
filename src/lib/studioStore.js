// Small shared store between the DOM scroll timeline and the WebGL scene.
// Kept outside React so the render loop can read it every frame without re-renders.

export const studioState = {
  progress: 0,
  pointerX: 0,
  pointerY: 0,
  reducedMotion: false,
  mobile: false,
  highlight: null,
};

export function resetStudioState() {
  studioState.progress = 0;
  studioState.pointerX = 0;
  studioState.pointerY = 0;
  studioState.highlight = null;
}
