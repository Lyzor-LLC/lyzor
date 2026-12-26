"use client";

import { useEffect, useRef } from "react";

const vertex = `
attribute vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }
`;

// Slow noise clouds, quantised with an 8x8 Bayer matrix.
const fragment = `
precision highp float;
uniform vec2 size;
uniform vec3 trail[12];
uniform float time;
uniform float cell;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { v += a * noise(p); p *= 2.0; a *= 0.5; }
  return v;
}
float bayer2(vec2 a) { a = floor(a); return fract(a.x / 2.0 + a.y * a.y * 0.75); }
float bayer8(vec2 a) { return bayer2(0.25 * a) * 0.0625 + bayer2(0.5 * a) * 0.25 + bayer2(a); }

void main() {
  vec2 c = floor(gl_FragCoord.xy / cell);
  vec2 uv = c * cell / size.y;
  float t = time * 0.05;
  vec2 warp = vec2(fbm(uv * 2.4 + t), fbm(uv * 2.4 - t + 4.0));
  float f = smoothstep(0.28, 0.66, fbm(uv * 2.6 + warp * 1.5 + vec2(t, -t * 0.5)));
  float reveal = 0.0;
  for (int i = 0; i < 12; i++) {
    float d = distance(c * cell / size.y, trail[i].xy);
    reveal = max(reveal, trail[i].z * smoothstep(0.22, 0.0, d));
  }
  f += 0.4 * reveal;

  float level = floor(clamp(f, 0.0, 1.0) * 3.0 + bayer8(c)) / 3.0;

  vec3 bg = vec3(0.039, 0.078, 0.098);    // #0a1419
  vec3 mid = vec3(0.133, 0.243, 0.314);   // #1a2d3a, lifted
  vec3 glow = mix(vec3(0.0, 0.647, 0.804), vec3(0.0, 0.753, 0.51),
                  clamp(gl_FragCoord.x / size.x, 0.0, 1.0));
  vec3 color = mix(bg, mid, clamp(level * 1.6, 0.0, 1.0));
  color = mix(color, glow, clamp(level - 0.4, 0.0, 1.0) * 0.6);
  gl_FragColor = vec4(color, 1.0);
}
`;

export function Dither() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl", { antialias: false });
    if (!canvas || !gl) return;

    const program = gl.createProgram()!;
    for (const [type, source] of [
      [gl.VERTEX_SHADER, vertex],
      [gl.FRAGMENT_SHADER, fragment],
    ] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    gl.useProgram(program);

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const size = uniform("size"),
      trail = uniform("trail[0]"),
      time = uniform("time"),
      cell = uniform("cell");

    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    // x, y and strength of the last twelve cursor positions
    const points = new Float32Array(36);
    let head = 0;
    let frame = 0;
    let visible = true;

    const draw = (now: number) => {
      for (let i = 2; i < 36; i += 3) points[i] *= 0.965;
      gl.uniform3fv(trail, points);
      gl.uniform1f(time, still ? 12 : now / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (visible && !still) frame = requestAnimationFrame(draw);
    };

    const resize = () => {
      const ratio = Math.min(devicePixelRatio, 2);
      canvas.width = canvas.clientWidth * ratio;
      canvas.height = canvas.clientHeight * ratio;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(size, canvas.width, canvas.height);
      gl.uniform1f(cell, 3 * ratio);
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(draw);
    };

    const move = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      const x = (e.clientX - box.left) / box.height;
      const y = (box.bottom - e.clientY) / box.height;
      const last = ((head + 11) % 12) * 3;
      if (Math.hypot(x - points[last], y - points[last + 1]) < 0.04) return;
      points.set([x, y, 1], head * 3);
      head = (head + 1) % 12;
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible) frame = requestAnimationFrame(draw);
    });
    observer.observe(canvas);
    addEventListener("resize", resize);
    addEventListener("pointermove", move, { passive: true });
    resize();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      removeEventListener("resize", resize);
      removeEventListener("pointermove", move);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="absolute inset-0 block h-full w-full" />;
}
