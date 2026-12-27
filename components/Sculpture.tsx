"use client";

import { useEffect, useRef, useState } from "react";
import { useStill } from "@/lib/hooks";

const VERTEX = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;

/** A hollow lattice sphere around a hot core, drawn by ray marching. */
const FRAGMENT = `
precision highp float;
uniform vec2 size; uniform vec2 light; uniform float time; uniform float pulse;

mat2 turn(float a){ float s = sin(a), c = cos(a); return mat2(c, -s, s, c); }
vec3 spin(vec3 p){
  p.yz *= turn(.35 + light.y * .35);
  p.xz *= turn(time * .16 + light.x * .5);
  return p;
}
float lattice(vec3 q){
  float f = 5.2;
  float g = dot(sin(q * f + time * .22), cos(q.zxy * f)) / f;
  float shell = abs(length(q) - 1.02) - .17;
  return max(abs(g) - (.05 - pulse * .03), shell) * .62;
}
float field(vec3 p){
  vec3 q = spin(p) / (1. + pulse * .16);
  return lattice(q);
}
void main(){
  vec2 uv = (gl_FragCoord.xy * 2. - size) / min(size.x, size.y) * 1.42;
  vec3 eye = vec3(0., 0., 3.6), ray = normalize(vec3(uv, -3.6));
  vec3 cyan = vec3(.13, .80, 1.), violet = vec3(.40, .20, 1.), ember = vec3(1., .42, .12);

  float b = dot(eye, ray), disc = b * b - dot(eye, eye) + 2.0;
  float core = exp(-dot(uv, uv) * 3.2);
  vec3 glow = ember * core * (.62 + pulse) ;
  float halo = exp(-max(length(uv) - .95, 0.) * 5.5);
  vec3 color = glow; float alpha = core * .8;

  if (disc > 0.) {
    float t = -b - sqrt(disc), far = -b + sqrt(disc); bool hit = false;
    for (int i = 0; i < 72; i++) {
      float d = field(eye + ray * t);
      if (d < .0025) { hit = true; break; }
      t += d; if (t > far) break;
    }
    if (hit) {
      vec3 p = eye + ray * t; vec2 e = vec2(.004, 0.);
      vec3 n = normalize(vec3(
        field(p + e.xyy) - field(p - e.xyy),
        field(p + e.yxy) - field(p - e.yxy),
        field(p + e.yyx) - field(p - e.yyx)));
      vec3 lamp = normalize(vec3(light * 2.4, 1.7) - p);
      float diffuse = max(dot(n, lamp), 0.);
      float shine = pow(max(dot(reflect(ray, n), lamp), 0.), 28.);
      float rim = pow(1. - max(dot(n, -ray), 0.), 2.4);
      float inner = pow(max(dot(n, -normalize(p)), 0.), 1.5);
      float depth = smoothstep(-1.1, 1.1, p.z);
      vec3 base = mix(violet, cyan, smoothstep(-.7, .9, p.y * .7 + n.x * .5 + light.y * .2));
      color = base * (.10 + diffuse * .85) * mix(.35, 1., depth);
      color += ember * inner * (1.0 + pulse * 1.5) / (.35 + dot(p, p));
      color += mix(cyan, vec3(1.), .4) * shine * .9 + base * rim * .5;
      alpha = 1.;
    }
  }
  float out_ = (1. - alpha) * halo * .28;
  color += mix(violet, cyan, clamp(uv.y * .5 + .5 + light.y * .3, 0., 1.)) * out_;
  alpha = max(alpha, out_);
  gl_FragColor = vec4(color, alpha);
}`;

function compile(gl: WebGLRenderingContext) {
  const program = gl.createProgram();
  if (!program) return null;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

/** Follows the pointer like a lamp. Press it for a pulse. Falls back to a gradient without WebGL. */
export function Sculpture({ className }: { className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const kick = useRef<() => void>(() => {});
  const still = useStill();
  const [flat, setFlat] = useState(false);

  useEffect(() => {
    const el = canvas.current;
    const gl = el?.getContext("webgl", { alpha: true, antialias: false, powerPreference: "high-performance" });
    const program = gl && compile(gl);
    if (!el || !gl || !program) {
      setFlat(true);
      return;
    }
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const slot = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(slot);
    gl.vertexAttribPointer(slot, 2, gl.FLOAT, false, 0, 0);
    const at = (name: string) => gl.getUniformLocation(program, name);
    const [uSize, uLight, uTime, uPulse] = [at("size"), at("light"), at("time"), at("pulse")];

    let quality = Math.min(devicePixelRatio, 1.5);
    let frame = 0;
    let visible = true;
    let time = 2;
    let last = 0;
    let slow = 0;
    let pulse = 0;
    const aim = { x: 0.55, y: 0.5 };
    const light = { ...aim };

    const resize = () => {
      el.width = Math.max(1, Math.round(el.clientWidth * quality));
      el.height = Math.max(1, Math.round(el.clientHeight * quality));
      gl.viewport(0, 0, el.width, el.height);
    };
    const draw = () => {
      gl.uniform2f(uSize, el.width, el.height);
      gl.uniform2f(uLight, light.x, light.y);
      gl.uniform1f(uTime, time);
      gl.uniform1f(uPulse, pulse);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const loop = (now: number) => {
      const gap = last ? now - last : 16;
      last = now;
      time += Math.min(gap, 50) / 1000;
      light.x += (aim.x - light.x) * 0.07;
      light.y += (aim.y - light.y) * 0.07;
      pulse *= 0.95;
      // Lower the resolution if this device can't keep up.
      slow = gap > 24 ? slow + 1 : Math.max(0, slow - 1);
      if (slow > 20 && quality > 0.6) {
        quality *= 0.75;
        slow = 0;
        resize();
      }
      draw();
      frame = visible ? requestAnimationFrame(loop) : 0;
    };
    const start = () => {
      if (still) draw();
      else if (!frame && visible) {
        last = 0;
        frame = requestAnimationFrame(loop);
      }
    };

    const move = (e: PointerEvent) => {
      const box = el.getBoundingClientRect();
      const clamp = (v: number) => Math.max(-1.2, Math.min(1.2, v));
      aim.x = clamp(((e.clientX - box.left) / box.width) * 2 - 1);
      aim.y = clamp(1 - ((e.clientY - box.top) / box.height) * 2);
    };
    kick.current = () => {
      if (!still) pulse = 1;
    };

    const sizes = new ResizeObserver(() => {
      resize();
      draw();
    });
    const views = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start();
    });
    sizes.observe(el);
    views.observe(el);
    if (!still) addEventListener("pointermove", move, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      views.disconnect();
      removeEventListener("pointermove", move);
    };
  }, [still]);

  return (
    <div className={className} onPointerDown={() => kick.current()}>
      {flat ? (
        <div className="m-[14%] aspect-square rounded-full bg-[radial-gradient(circle_at_35%_30%,#35e0ff,#6d3df5_45%,#ff8a3d_80%)]" />
      ) : (
        <canvas ref={canvas} aria-hidden className="block h-full w-full" />
      )}
    </div>
  );
}
