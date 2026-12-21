import {
  DirectionalLight,
  Group,
  InstancedBufferAttribute,
  InstancedMesh,
  Mesh,
  MeshPhysicalMaterial,
  Object3D,
  PCFShadowMap,
  PerspectiveCamera,
  Plane,
  PlaneGeometry,
  PMREMGenerator,
  Raycaster,
  Scene,
  ShadowMaterial,
  SRGBColorSpace,
  Texture,
  Vector2,
  Vector3,
  WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { COLS, ROWS } from "@/lib/wall";
import { DISTANCE, FOV, type FromWorker, type Start, type ToWorker } from "./wall-protocol";

const COUNT = COLS * ROWS;
const FLIP_SECONDS = 1.7;
const INTRO_SECONDS = 2.6;
const SHOW_MS = 3600;

const send = (message: FromWorker, transfer: Transferable[] = []) =>
  (self as unknown as Worker).postMessage(message, transfer);

const clamp = (x: number) => Math.min(1, Math.max(0, x));
const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);

/** Pictures arrive with the first row on top; the shader turns them over. */
function toTexture(source: ImageBitmap): Texture {
  const texture = new Texture(source as unknown as HTMLCanvasElement);
  texture.colorSpace = SRGBColorSpace;
  texture.flipY = false;
  texture.needsUpdate = true;
  return texture;
}

/** A repeatable random number per tile, so every visit gets the same flight. */
const scatter = Array.from({ length: COUNT }, (_, i) => {
  const random = (k: number) => {
    const v = Math.sin(i * k + k) * 43758.5;
    return v - Math.floor(v);
  };
  return {
    x: random(12.98),
    y: (random(78.23) - 0.5) * 30,
    z: 6 + random(37.7) * 26,
    turnX: random(3.1) * 9 - 4,
    turnY: random(5.7) * 9 - 4,
    delay: random(9.3),
  };
});

/**
 * A wall of 576 tiles in one draw call. The front of every tile shows its piece of one picture and
 * the back a piece of the next, so turning the tiles over changes the picture.
 * It draws only while something moves. It runs in a worker: neither the start-up nor the drawing
 * ever holds up scrolling or taps.
 */
async function createWall(options: Start) {
  const { canvas, stacked } = options;
  const count = options.pictures;
  let place = options.place;
  const first = toTexture(options.first);
  first.anisotropy = 8;

  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(options.pixelRatio);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;

  const scene = new Scene();
  const camera = new PerspectiveCamera(FOV, 1, 1, 200);
  const pmrem = new PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = pmrem.fromScene(room, 0.04);
  room.dispose();
  scene.environment = environment.texture;
  scene.environmentIntensity = 0.42;

  const sun = new DirectionalLight("#fff", 2.1);
  sun.position.set(-13, 17, 22);
  sun.castShadow = true;
  sun.shadow.mapSize.setScalar(stacked ? 1024 : 2048);
  Object.assign(sun.shadow.camera, {
    left: -24,
    right: 24,
    top: 18,
    bottom: -18,
    near: 1,
    far: 70,
  });
  sun.shadow.radius = stacked ? 4 : 8;
  sun.shadow.bias = -0.0006;
  scene.add(sun);

  const wall = new Group();
  scene.add(wall);
  const backGeometry = new PlaneGeometry(200, 200);
  const backMaterial = new ShadowMaterial({ opacity: 0.24 });
  const back = new Mesh(backGeometry, backMaterial);
  back.position.z = -2.6;
  back.receiveShadow = true;
  wall.add(back);

  /** The page loads the pictures, one ahead of the show. */
  const pictures = new Map<number, Texture>();
  let current = first;
  pictures.set(0, current);

  const front = { value: first };
  const behind = { value: first };
  const material = new MeshPhysicalMaterial({
    roughness: 0.38,
    clearcoat: 0.5,
    clearcoatRoughness: 0.25,
  });
  material.onBeforeCompile = (shader) => {
    shader.uniforms.tFront = front;
    shader.uniforms.tBack = behind;
    const size = `vec2(${COLS}., ${ROWS}.)`;
    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <common>",
        `#include <common>
        attribute vec2 cell;
        varying vec2 vFrontUv;
        varying vec2 vBackUv;
        varying float vSide;`,
      )
      .replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
        vSide = position.z;
        vFrontUv = (cell + .5 + position.xy) / ${size};
        vBackUv = (cell + .5 + vec2(position.x, -position.y)) / ${size};`,
      );
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
        uniform sampler2D tFront;
        uniform sampler2D tBack;
        varying vec2 vFrontUv;
        varying vec2 vBackUv;
        varying float vSide;
        vec3 picture;`,
      )
      .replace(
        "#include <map_fragment>",
        `picture = vSide > 0. ? texture2D(tFront, vec2(vFrontUv.x, 1. - vFrontUv.y)).rgb : texture2D(tBack, vec2(vBackUv.x, 1. - vBackUv.y)).rgb;
        diffuseColor.rgb = picture * .62;`,
      )
      // Part of the picture glows by itself, so screenshots keep their own colours.
      .replace("#include <emissivemap_fragment>", "totalEmissiveRadiance += picture * .42;");
  };

  const tile = new RoundedBoxGeometry(1, 1, 0.55, 2, 0.012);
  const cells = new Float32Array(COUNT * 2);
  for (let i = 0; i < COUNT; i++) {
    cells[i * 2] = i % COLS;
    cells[i * 2 + 1] = Math.floor(i / COLS);
  }
  tile.setAttribute("cell", new InstancedBufferAttribute(cells, 2));
  const tiles = new InstancedMesh(tile, material, COUNT);
  tiles.castShadow = true;
  tiles.receiveShadow = true;
  tiles.frustumCulled = false;
  wall.add(tiles);

  let next: Texture | null = null;
  let queued: { face: Texture; direction: number } | null = null;
  let flip = 0;
  let direction = 1;
  let index = 0;
  let playing = true;
  let visible = true;
  let request = 0;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let previous = 0;
  let age = 0;
  let tiltX = 0;
  let tiltY = 0;
  let restless = false;
  let frames = 0;
  let measured = 0;
  /** A project that was asked for before its picture arrived. */
  let awaited = 0;
  const hover = new Float32Array(COUNT);
  const pointer = new Vector2();
  let pointing = false;
  const raycaster = new Raycaster();
  const surface = new Plane();
  const hit = new Vector3();
  const dummy = new Object3D();

  const wake = () => {
    if (!request && visible) {
      previous = performance.now();
      request = requestAnimationFrame(frame);
    }
  };

  function show(face: Texture, way: number) {
    if (next) {
      queued = { face, direction: way };
      return;
    }
    if (face === current) return;
    next = face;
    direction = way;
    flip = 0;
    behind.value = face;
    wake();
  }

  function showProject(to: number, way: number) {
    index = (to + count) % count;
    send({ type: "project", index });
    clearTimeout(timer);
    awaited = way;
    const face = pictures.get(index);
    if (!face) return send({ type: "need", index });
    awaited = 0;
    show(face, way);
  }

  function schedule() {
    clearTimeout(timer);
    if (!playing || !visible) return;
    // Asked for ahead, so the wave never waits for the network.
    const ahead = (index + 1) % count;
    if (!pictures.has(ahead)) send({ type: "need", index: ahead });
    timer = setTimeout(() => showProject(index + 1, 1), SHOW_MS);
  }

  function layout() {
    renderer.setSize(place.width, place.height, false);
    camera.aspect = place.width / place.height;
    camera.position.z = DISTANCE;
    camera.updateProjectionMatrix();
    // At rest there is no next frame to wait for, and a resized canvas is blank.
    restless = true;
    wake();
  }

  function frame() {
    request = 0;
    // Not the argument of the callback: Safari counts it from another moment than a worker's clock.
    const now = performance.now();
    const seconds = Math.min(0.1, (now - previous) / 1000);
    // A weak graphics card shows itself in the first frames; fewer pixels help it most.
    // The opening ones are left out: they include the start-up work.
    if (++frames === 4) measured = now;
    if (frames === 16 && (now - measured) / 12 > 40) {
      renderer.setPixelRatio(1);
      layout();
    }
    previous = now;
    age += seconds;
    // Follow at the same speed on 60 and 120 Hz screens.
    const follow = (rate: number) => 1 - Math.exp(-rate * seconds);
    let moving = restless || age < INTRO_SECONDS || !!next;
    restless = false;

    const aimX = pointing ? pointer.x : 0;
    const aimY = pointing ? pointer.y : 0;
    tiltX += (aimX - tiltX) * follow(3);
    tiltY += (aimY - tiltY) * follow(3);
    if (Math.abs(aimX - tiltX) + Math.abs(aimY - tiltY) > 0.002) moving = true;

    wall.position.set(place.x, place.y, 0);
    wall.scale.setScalar(place.scale);
    wall.rotation.set(place.lean - tiltY * 0.07, place.turn + tiltX * 0.1, 0);
    wall.updateMatrixWorld();

    let overX = 1e3;
    let overY = 1e3;
    if (pointing) {
      raycaster.setFromCamera(pointer, camera);
      surface.setFromNormalAndCoplanarPoint(
        hit.set(0, 0, 1).applyQuaternion(wall.quaternion),
        wall.position,
      );
      if (raycaster.ray.intersectPlane(surface, hit)) {
        wall.worldToLocal(hit);
        overX = hit.x;
        overY = hit.y;
      }
    }

    if (next) flip += seconds / FLIP_SECONDS;
    const settle = follow(7);
    for (let i = 0; i < COUNT; i++) {
      const column = i % COLS;
      const row = Math.floor(i / COLS);
      const x = column - COLS / 2 + 0.5;
      const y = row - ROWS / 2 + 0.5;
      const from = scatter[i];
      const e = ease(clamp((age - 0.1 - (column / COLS) * 0.7 - from.delay * 0.5) / 1.25));
      const away = 1 - e;

      let angle = 0;
      let lift = 0;
      if (next) {
        const along = direction > 0 ? column / COLS : 1 - column / COLS;
        const k = ease(clamp((flip - (along * 0.62 + (row / ROWS) * 0.1)) / 0.28));
        angle = k * Math.PI * direction;
        lift = Math.sin(k * Math.PI) * 1.5;
      }
      const raise = Math.exp(-((x - overX) ** 2 + (y - overY) ** 2) / 9) * 1.1;
      hover[i] += (raise - hover[i]) * settle;
      if (Math.abs(raise - hover[i]) > 0.004) moving = true;

      dummy.position.set(
        x + (stacked ? (from.x - 0.5) * 24 : from.x * 30 + 1) * away,
        y + from.y * away * (stacked ? 0.5 : 1),
        lift + hover[i] + from.z * away,
      );
      dummy.rotation.set(-angle + from.turnX * away, from.turnY * away, 0);
      dummy.scale.setScalar(0.25 + 0.75 * e);
      dummy.updateMatrix();
      tiles.setMatrixAt(i, dummy.matrix);
    }
    tiles.instanceMatrix.needsUpdate = true;

    if (next && flip >= 1) {
      // The turned tiles become the front again: same picture, angle back to zero.
      current = next;
      front.value = current;
      next = null;
      for (let i = 0; i < COUNT; i++) {
        tiles.getMatrixAt(i, dummy.matrix);
        dummy.matrix.decompose(dummy.position, dummy.quaternion, dummy.scale);
        dummy.rotation.set(0, 0, 0);
        dummy.updateMatrix();
        tiles.setMatrixAt(i, dummy.matrix);
      }
      if (queued) {
        const { face, direction: way } = queued;
        queued = null;
        show(face, way);
      }
      if (!next) schedule();
      moving = true;
    }

    renderer.render(scene, camera);
    // The second frame starts when the first is on the screen: now the screenshot can go.
    if (frames === 2) send({ type: "ready" });
    if (moving && visible) request = requestAnimationFrame(frame);
  }

  canvas.addEventListener("webglcontextlost", () => send({ type: "lost" }));
  layout();
  await renderer.compileAsync(scene, camera);
  age = 0;
  wake();
  setTimeout(() => !next && schedule(), INTRO_SECONDS * 1000);

  return (message: Exclude<ToWorker, Start>) => {
    switch (message.type) {
      case "place":
        place = message.place;
        layout();
        break;
      case "pointer":
        pointing = !!message.at;
        if (message.at) pointer.set(message.at.x, message.at.y);
        wake();
        break;
      case "visible":
        visible = message.on;
        if (visible) {
          wake();
          if (!next) schedule();
        } else {
          cancelAnimationFrame(request);
          request = 0;
          clearTimeout(timer);
        }
        break;
      case "turn":
        showProject(index + message.by, message.by);
        break;
      case "playing":
        playing = message.on;
        schedule();
        break;
      case "picture": {
        const texture = toTexture(message.bitmap);
        texture.anisotropy = 8;
        // Uploaded now, not in the middle of the wave.
        renderer.initTexture(texture);
        pictures.set(message.index, texture);
        if (awaited && message.index === index) {
          show(texture, awaited);
          awaited = 0;
        }
        break;
      }
    }
  };
}

let handle: Awaited<ReturnType<typeof createWall>> | undefined;
/** Messages that came while the scene was being built. */
const early: Exclude<ToWorker, Start>[] = [];

self.onmessage = async ({ data }: MessageEvent<ToWorker>) => {
  if (data.type !== "start") {
    if (handle) handle(data);
    else early.push(data);
    return;
  }
  try {
    const made = await createWall(data);
    for (const message of early) made(message);
    handle = made;
  } catch {
    send({ type: "lost" });
  }
};
