import { Camera, Geometry, Mesh, Program, Renderer } from 'ogl';

const COLS = 130;
const ROWS = 70;

const vertex = /* glsl */ `
attribute vec2 position;
uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
uniform vec2 uPointer;
uniform float uTime;
uniform float uDpr;
varying float vHeight;
varying float vFade;
void main() {
  vec2 p = position;
  float h = sin(p.x * 0.9 + uTime * 0.6) * 0.16 + sin(p.y * 1.3 - uTime * 0.4 + p.x * 0.4) * 0.14;
  float d = distance(p, uPointer);
  h += exp(-d * d * 0.55) * 0.75;
  vHeight = h;
  vec4 mv = modelViewMatrix * vec4(p.x, h, p.y, 1.0);
  vFade = smoothstep(16.0, 5.0, -mv.z);
  gl_PointSize = uDpr * 24.0 / -mv.z;
  gl_Position = projectionMatrix * mv;
}`;

const fragment = /* glsl */ `
precision mediump float;
varying float vHeight;
varying float vFade;
void main() {
  if (length(gl_PointCoord - 0.5) > 0.5) discard;
  vec3 color = mix(vec3(0.12, 0.50, 0.52), vec3(0.24, 0.88, 0.82), smoothstep(-0.1, 0.7, vHeight));
  gl_FragColor = vec4(color, vFade * 0.9);
}`;

// Relief de points qui se soulève sous le curseur. Rien n'est calculé quand rien ne bouge.
export const startHeroScene = (canvas) => {
  const dpr = Math.min(window.devicePixelRatio, 1.5);
  const renderer = new Renderer({ canvas, dpr, alpha: true, powerPreference: 'low-power' });
  const { gl } = renderer;

  const position = new Float32Array(COLS * ROWS * 2);
  for (let i = 0; i < COLS * ROWS; i++) {
    position[i * 2] = ((i % COLS) / (COLS - 1) - 0.5) * 20;
    position[i * 2 + 1] = (Math.floor(i / COLS) / (ROWS - 1)) * -12 + 2;
  }

  const pointer = [2.5, -2.5];
  const target = [2.5, -2.5];
  const program = new Program(gl, {
    vertex,
    fragment,
    transparent: true,
    depthTest: false,
    uniforms: { uPointer: { value: pointer }, uTime: { value: 0 }, uDpr: { value: dpr } }
  });
  const mesh = new Mesh(gl, { mode: gl.POINTS, geometry: new Geometry(gl, { position: { size: 2, data: position } }), program });
  const camera = new Camera(gl, { fov: 45 });

  let frame = 0;
  let last = 0;
  let energy = 1; // 1 : en mouvement, 0 : au repos
  let onScreen = true;

  const draw = (now) => {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    const ease = 1 - Math.exp(-5 * dt);
    pointer[0] += (target[0] - pointer[0]) * ease;
    pointer[1] += (target[1] - pointer[1]) * ease;
    program.uniforms.uTime.value += dt * energy;
    energy *= Math.exp(-0.9 * dt);
    camera.position.set(pointer[0] * 0.06, 1.9, 5);
    camera.lookAt([0, -0.35, -2]);
    renderer.render({ scene: mesh, camera });
    frame = energy > 0.02 ? requestAnimationFrame(draw) : 0;
  };

  const wake = () => {
    if (frame || !onScreen || document.hidden) return;
    last = performance.now();
    frame = requestAnimationFrame(draw);
  };

  const sleep = () => {
    cancelAnimationFrame(frame);
    frame = 0;
  };

  const resize = () => {
    const { clientWidth, clientHeight } = canvas.parentElement;
    renderer.setSize(clientWidth, clientHeight);
    canvas.style.width = canvas.style.height = ''; // taille gérée par le CSS
    camera.perspective({ aspect: clientWidth / clientHeight });
    energy = Math.max(energy, 0.05);
    wake();
  };

  const onPointerMove = (e) => {
    target[0] = (e.clientX / window.innerWidth - 0.5) * 9;
    target[1] = (e.clientY / window.innerHeight) * 5 - 5;
    energy = 1;
    wake();
  };

  const onVisibility = () => (document.hidden ? sleep() : wake());
  const observer = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    if (onScreen) wake();
    else sleep();
  });
  const resizeObserver = new ResizeObserver(resize);

  observer.observe(canvas);
  resizeObserver.observe(canvas.parentElement);
  window.addEventListener('pointermove', onPointerMove, { passive: true });
  document.addEventListener('visibilitychange', onVisibility);

  return () => {
    sleep();
    observer.disconnect();
    resizeObserver.disconnect();
    window.removeEventListener('pointermove', onPointerMove);
    document.removeEventListener('visibilitychange', onVisibility);
    gl.getExtension('WEBGL_lose_context')?.loseContext();
  };
};
