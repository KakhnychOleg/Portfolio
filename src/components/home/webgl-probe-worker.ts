/** Says whether a graphics card draws WebGL here. False also when the processor would do it. */
function hasFastWebGL() {
  const gl = new OffscreenCanvas(1, 1).getContext("webgl2", {
    failIfMajorPerformanceCaveat: true,
  });
  if (!gl) return false;
  // The flag above misses Chrome's own software renderer, so its name is checked too.
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  const name = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
  gl.getExtension("WEBGL_lose_context")?.loseContext();
  return !/swiftshader|llvmpipe|softpipe|software|basic render/i.test(name);
}

let fast = false;
try {
  fast = hasFastWebGL();
} catch {
  // No WebGL in workers: no 3D.
}
self.postMessage(fast);
