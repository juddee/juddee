'use client';

import { useEffect, useRef } from 'react';

const vertex = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;

const fragment = `
precision highp float;
uniform vec2 uRes, uMouse, uVel;
uniform vec3 uRipple; // x, y, age in seconds
uniform float uTime, uScroll;

void main() {
  vec2 p = gl_FragCoord.xy / uRes.y;

  // the pointer drags and twists the colour around it
  vec2 d = p - uMouse;
  float near = exp(-dot(d, d) * 7.);
  p -= uVel * near * 1.4;
  p += vec2(-d.y, d.x) * near * .7;

  // a click or tap sends out a ring
  vec2 rd = p - uRipple.xy;
  float r = length(rd);
  float ring = r - uRipple.z * .8;
  p += rd / max(r, .001) * sin(ring * 22.) * exp(-ring * ring * 45.) * exp(-uRipple.z * 1.5) * .12;

  vec2 q = p * 1.5 + vec2(0., uScroll * 1.6);
  for (float i = 1.; i < 5.; i++) {
    q.x += .55 / i * cos(i * 1.7 * q.y + uTime * .22);
    q.y += .55 / i * cos(i * 1.4 * q.x + uTime * .17);
  }
  float a = .5 + .5 * sin(q.x + q.y);
  float b = .5 + .5 * cos(q.x * 1.3 - q.y);

  vec3 col = mix(vec3(1.), vec3(.87, .93, 1.), a);
  col = mix(col, vec3(.61, .75, 1.), smoothstep(.35, 1., b) * .85);
  col = mix(col, vec3(.45, .68, 1.), smoothstep(.45, 1., a * b) * .8);
  col = mix(col, vec3(.48, .71, 1.), near * .5);

  // full colour in the hero, calmer behind the reading sections
  col = mix(vec3(1.), col, mix(1., .42, smoothstep(0., .9, uScroll)));
  col += (fract(sin(dot(gl_FragCoord.xy, vec2(12.99, 78.23))) * 43758.5) - .5) / 160.;
  gl_FragColor = vec4(col, 1.);
}`;

/** Full-page gradient that follows the pointer, ripples on click and settles as you scroll. */
export default function Gradient() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const gl = canvas.getContext('webgl', { antialias: false });
    if (!gl) return; // the CSS gradient on the canvas stays visible

    const program = gl.createProgram()!;
    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, 'p');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    const u = (name: string) => gl.getUniformLocation(program, name);
    const loc = { res: u('uRes'), mouse: u('uMouse'), vel: u('uVel'), ripple: u('uRipple'), time: u('uTime'), scroll: u('uScroll') };

    // positions are in units of viewport height, origin bottom left, to match the shader
    const toField = (e: PointerEvent) => ({ x: e.clientX / innerHeight, y: 1 - e.clientY / innerHeight });
    const target = { x: (innerWidth / innerHeight) * 0.7, y: 0.6 };
    const mouse = { ...target };
    const vel = { x: 0, y: 0 };
    const ripple = { x: 0, y: 0, start: -1e6 };
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let last = 0;

    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const follow = 1 - Math.exp(-dt * 5);
      const dx = (target.x - mouse.x) * follow;
      const dy = (target.y - mouse.y) * follow;
      mouse.x += dx;
      mouse.y += dy;
      const ease = 1 - Math.exp(-dt * 4);
      vel.x += (dx * 12 - vel.x) * ease;
      vel.y += (dy * 12 - vel.y) * ease;

      gl.uniform2f(loc.res, canvas.width, canvas.height);
      gl.uniform2f(loc.mouse, mouse.x, mouse.y);
      gl.uniform2f(loc.vel, vel.x, vel.y);
      gl.uniform3f(loc.ripple, ripple.x, ripple.y, Math.min((now - ripple.start) / 1000, 20));
      gl.uniform1f(loc.time, reduced.matches ? 8 : now / 1000);
      gl.uniform1f(loc.scroll, reduced.matches ? Math.min(scrollY / innerHeight, 1) : scrollY / innerHeight);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const loop = (now: number) => { draw(now); frame = requestAnimationFrame(loop); };
    const still = () => { if (reduced.matches) draw(performance.now()); };

    const resize = () => {
      // the gradient is soft, so half resolution looks the same and costs a quarter
      canvas.width = Math.ceil(innerWidth / 2);
      canvas.height = Math.ceil(innerHeight / 2);
      gl.viewport(0, 0, canvas.width, canvas.height);
      still();
    };
    const start = () => {
      cancelAnimationFrame(frame);
      if (reduced.matches) still();
      else frame = requestAnimationFrame(loop);
    };
    const move = (e: PointerEvent) => { if (!reduced.matches) Object.assign(target, toField(e)); };
    const down = (e: PointerEvent) => { if (!reduced.matches) Object.assign(ripple, toField(e), { start: performance.now() }); };

    resize();
    start();
    addEventListener('resize', resize);
    addEventListener('scroll', still, { passive: true });
    addEventListener('pointermove', move, { passive: true });
    addEventListener('pointerdown', down, { passive: true });
    reduced.addEventListener('change', start);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('resize', resize);
      removeEventListener('scroll', still);
      removeEventListener('pointermove', move);
      removeEventListener('pointerdown', down);
      reduced.removeEventListener('change', start);
    };
  }, []);

  return <canvas ref={ref} className="gradient" aria-hidden />;
}
