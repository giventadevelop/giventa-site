'use client';

import { useEffect, useRef } from 'react';

export type AgentFieldShape = 'wave' | 'loop' | 'stack' | 'globe';

type AgentFieldProps = {
  shape: AgentFieldShape;
  /** Moves the shape right of centre on wide screens. 0 keeps it centred. */
  offset?: number;
  height: number;
};

const N = 18000;

const VERTEX = `attribute vec3 a,b;attribute vec2 s;uniform float mx,tm,asp,wa,wb,off,dpr,sc,lift,dim;uniform vec2 ptr;varying vec4 c;
void main(){float k=smoothstep(0.,1.,clamp(mx*1.6-s.x*.6,0.,1.));vec3 p=mix(a,b,k);
p+=sin(k*3.14159)*.45*vec3(sin(s.x*40.+tm),cos(s.x*57.),sin(s.x*23.));
float w=mix(wa,wb,k);
float h=.30*sin(p.x*1.1+tm*.6)+.20*sin(p.z*1.9-tm*.8+p.x*.7)+.09*sin((p.x+p.z)*3.4+tm*1.1);
p.y+=h*w;p*=mix(sc,1.,w);
float an=mix(tm*.22,0.,w)+ptr.x*.35,q=mix(.38,.16,w)+ptr.y*.2;
p.xz=mat2(cos(an),-sin(an),sin(an),cos(an))*p.xz;p.yz=mat2(cos(q),sin(q),-sin(q),cos(q))*p.yz;
p.x+=off*(1.-w);p.y+=lift*(1.-w);float z=4.4-p.z;
gl_Position=vec4(p.x*2./asp,p.y*2.,z*.2-.1,z);
float f=fract(s.y*2.-tm*.09),pu=pow(max(0.,1.-abs(f-.5)*7.),2.);
gl_PointSize=dpr*(9.4/z)*(1.+pu*.7);
float near=clamp((6.2-z)/3.4,0.,1.);
vec3 col=mix(vec3(.38,.66,1.),vec3(.93,.97,1.),near);col=mix(col,vec3(.83,.95,.12),pu);
c=vec4(col,(.26+.62*near)*(.80+pu*.6)*smoothstep(.3,1.2,z)*mix(dim,1.,w)*mix(1.,smoothstep(9.,5.5,z),w));}`;

const FRAGMENT = `precision mediump float;varying vec4 c;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(c.rgb,c.a*smoothstep(.5,.28,d));}`;

/** Point positions for each scene. All scenes share one point count so they can morph. */
function shapePoints(name: AgentFieldShape): Float32Array {
  const p = new Float32Array(N * 3);
  const G = 2.399963;
  const knot = (t: number) => [(Math.sin(t) + 2 * Math.sin(2 * t)) * 0.46, (Math.cos(t) - 2 * Math.cos(2 * t)) * 0.46, -Math.sin(3 * t) * 0.62];
  for (let i = 0; i < N; i++) {
    const u = i / N; let x: number, y: number, z: number;
    if (name === 'wave') {
      x = (Math.floor(i / 100) / 179 - 0.5) * 12; z = (i % 100) / 99 * 6.4 - 4.2; y = -0.62;
    } else if (name === 'stack') {
      const l = Math.floor(u * 4), j = i - l * N / 4;
      if (j < 4225) { x = ((j % 65) / 64 - 0.5) * 2.3; z = (Math.floor(j / 65) / 64 - 0.5) * 2.3; y = (l - 1.5) * 0.62; }
      else { const c = (j - 4225) % 11, a = c * 2.1; x = Math.cos(a) * (0.3 + c * 0.07); z = Math.sin(a) * (0.3 + c * 0.07); y = (l - 1.5) * 0.62 - Math.floor((j - 4225) / 11) / 25 * 0.62; if (l === 0) y = -y - 1.86 + 0.93; }
    } else if (name === 'globe') {
      if (u < 0.86) { const v = u / 0.86, yy = 1 - 2 * v, r = Math.sqrt(1 - yy * yy); x = Math.cos(i * G) * r * 1.3; z = Math.sin(i * G) * r * 1.3; y = yy * 1.3; }
      else { const a = i * 0.0151, k = i % 2 ? 1 : -1, r = 1.72 + (i % 3) * 0.02; x = Math.cos(a) * r; z = Math.sin(a) * r * 0.92; y = Math.sin(a) * 0.62 * k; }
    } else {
      const t = u * Math.PI * 2, c = knot(t), d = knot(t + 0.01), v = i * G;
      const T = [d[0] - c[0], d[1] - c[1], d[2] - c[2]], m = Math.hypot(T[0], T[1], T[2]); T[0] /= m; T[1] /= m; T[2] /= m;
      const e = c[0] * T[0] + c[1] * T[1] + c[2] * T[2]; let n = [c[0] - e * T[0], c[1] - e * T[1], c[2] - e * T[2]]; const q = Math.hypot(n[0], n[1], n[2]) || 1; n = [n[0] / q, n[1] / q, n[2] / q];
      const b = [T[1] * n[2] - T[2] * n[1], T[2] * n[0] - T[0] * n[2], T[0] * n[1] - T[1] * n[0]];
      const r = 0.25, C = Math.cos(v) * r, S = Math.sin(v) * r;
      x = c[0] + n[0] * C + b[0] * S; y = c[1] + n[1] * C + b[1] * S; z = c[2] + n[2] * C + b[2] * S;
    }
    p[i * 3] = x; p[i * 3 + 1] = y; p[i * 3 + 2] = z;
  }
  return p;
}

type Engine = { setShape: (shape: AgentFieldShape) => void; destroy: () => void };

function createEngine(canvas: HTMLCanvasElement, initial: AgentFieldShape, offset: number): Engine | null {
  const gl = canvas.getContext('webgl', { antialias: false, alpha: true });
  if (!gl) return null;

  const compile = (type: number, source: string) => {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    return shader;
  };
  const program = gl.createProgram()!;
  gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX));
  gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAGMENT));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const u = {
    mx: uniform('mx'), tm: uniform('tm'), asp: uniform('asp'), wa: uniform('wa'), wb: uniform('wb'),
    off: uniform('off'), dpr: uniform('dpr'), sc: uniform('sc'), lift: uniform('lift'), dim: uniform('dim'), ptr: uniform('ptr'),
  };
  const buffers = { a: gl.createBuffer(), b: gl.createBuffer(), s: gl.createBuffer() };
  const upload = (name: keyof typeof buffers, data: Float32Array, size: number) => {
    gl.bindBuffer(gl.ARRAY_BUFFER, buffers[name]);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    const location = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, size, gl.FLOAT, false, 0, 0);
  };

  const seeds = new Float32Array(N * 2);
  for (let i = 0; i < N; i++) {
    const r = (Math.sin(i * 12.9898) * 43758.5453) % 1;
    seeds[i * 2] = r < 0 ? r + 1 : r;
    seeds[i * 2 + 1] = i / N;
  }

  let current = initial;
  let target = shapePoints(initial);
  let waves: [number, number] = initial === 'wave' ? [1, 1] : [0, 0];
  upload('a', target, 3);
  upload('b', target, 3);
  upload('s', seeds, 2);

  let mix = 1;
  let time = 6;
  let last = 0;
  let frame = 0;
  let visible = true;
  const pointer = [0, 0];
  const aim = [0, 0];

  gl.disable(gl.DEPTH_TEST);
  gl.enable(gl.BLEND);
  gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(0, 0, 0, 0);

  const draw = () => {
    if (!canvas.clientWidth) return;
    const ratio = Math.min(1.75, window.devicePixelRatio || 1);
    const w = Math.round(canvas.clientWidth * ratio);
    const h = Math.round(canvas.clientHeight * ratio);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    const slim = offset > 0 && canvas.clientWidth < 860;
    gl.viewport(0, 0, w, h);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(u.mx, mix);
    gl.uniform1f(u.tm, time);
    gl.uniform1f(u.asp, w / h);
    gl.uniform1f(u.wa, waves[0]);
    gl.uniform1f(u.wb, waves[1]);
    gl.uniform1f(u.off, slim ? 0 : offset);
    gl.uniform1f(u.lift, slim ? -1.15 : 0.05);
    gl.uniform1f(u.sc, slim ? 0.55 : 1);
    gl.uniform1f(u.dim, 1);
    gl.uniform1f(u.dpr, ratio * Math.max(0.5, h / ratio / 760));
    gl.uniform2f(u.ptr, pointer[0], pointer[1]);
    gl.drawArrays(gl.POINTS, 0, N);
  };

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const tick = (now: number) => {
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
    last = now;
    time += dt;
    mix = Math.min(1, mix + dt / 1.8);
    pointer[0] += (aim[0] - pointer[0]) * 0.05;
    pointer[1] += (aim[1] - pointer[1]) * 0.05;
    draw();
    if (visible) frame = requestAnimationFrame(tick);
  };
  const restart = () => {
    cancelAnimationFrame(frame);
    last = 0;
    if (reduced.matches) {
      mix = 1;
      draw();
    } else if (visible) {
      frame = requestAnimationFrame(tick);
    }
  };

  const onPointer = (event: PointerEvent) => {
    aim[0] = event.clientX / window.innerWidth - 0.5;
    aim[1] = Math.min(1, event.clientY / 900) - 0.5;
  };
  window.addEventListener('pointermove', onPointer, { passive: true });
  reduced.addEventListener('change', restart);
  const resize = new ResizeObserver(draw);
  resize.observe(canvas);
  const inView = new IntersectionObserver((entries) => {
    visible = entries[entries.length - 1].isIntersecting;
    restart();
  });
  inView.observe(canvas);
  draw();
  restart();

  return {
    setShape(shape) {
      if (shape === current) return;
      current = shape;
      upload('a', target, 3);
      target = shapePoints(shape);
      upload('b', target, 3);
      waves = [waves[1], shape === 'wave' ? 1 : 0];
      mix = reduced.matches ? 1 : 0;
      draw();
    },
    destroy() {
      visible = false;
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onPointer);
      reduced.removeEventListener('change', restart);
      resize.disconnect();
      inView.disconnect();
      Object.values(buffers).forEach((buffer) => gl.deleteBuffer(buffer));
      gl.deleteProgram(program);
    },
  };
}

/** Decorative 3D point field. Pauses off screen and stays still when reduced motion is on. */
export default function AgentField({ shape, offset = 0, height }: AgentFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<Engine | null>(null);
  const shapeRef = useRef(shape);
  shapeRef.current = shape;

  useEffect(() => {
    if (!canvasRef.current) return;
    engineRef.current = createEngine(canvasRef.current, shapeRef.current, offset);
    return () => {
      engineRef.current?.destroy();
      engineRef.current = null;
    };
  }, [offset]);

  useEffect(() => {
    engineRef.current?.setShape(shape);
  }, [shape]);

  return (
    <div className={offset > 0 ? 'gv-field' : 'gv-field gv-field--center'} style={{ height }} aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}
