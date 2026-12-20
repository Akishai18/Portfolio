/* The sky is drawn on the graphics card. If the browser loses the card's drawing surface (a laptop waking from sleep, a
   driver reset), the canvas would freeze on its last frame while the rest of the scene moves on. So: when the surface is
   lost the canvas steps aside and the CSS gradient behind it (same colours) shows; when it comes back, it is rebuilt */
import { h2r, lumH, mix } from '../color';
import { S, reduce, $ } from '../state';

export interface Sky { draw(): void; resize(): void; setOrb(uv: number[]): void; readonly orbUV: number[]; }

export const sky: Sky = (() => {
  const c = $('sky') as HTMLCanvasElement, gl = c.getContext('webgl', { antialias: false });
  let orbUV = [.5, .5];
  if (!gl) { c.style.visibility = 'hidden'; return { draw() {}, resize() {}, setOrb(u) { orbUV = u; }, get orbUV() { return orbUV; } }; }
  const vs = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const fs = `precision mediump float;uniform vec2 uR,uP;uniform float uT,uG;uniform vec3 uZ,uM,uH,uC,uS,uO;
    float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
    float n(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),u.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),u.x),u.y);}
    float fb(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p*=2.03;a*=.5;}return v;}
    void main(){vec2 uv=gl_FragCoord.xy/uR;float asp=uR.x/uR.y;
      vec3 col=mix(uH,uM,smoothstep(.30,.58,uv.y));col=mix(col,uZ,smoothstep(.56,.95,uv.y));
      vec2 d=(uv-uP)*vec2(asp,1.);col+=uO*uG*exp(-length(d)*2.8);
      col+=(h(gl_FragCoord.xy+fract(uT))-.5)/255.;gl_FragColor=vec4(col,1.);}`; // dither: no banding in long gradients
  const sh = (t: number, s: string) => { const o = gl.createShader(t)!; gl.shaderSource(o, s); gl.compileShader(o); return o; };
  let pr: WebGLProgram | null = null, ok = false; const U = (n: string) => gl.getUniformLocation(pr!, n), t0 = performance.now();
  const setup = () => { pr = gl.createProgram()!; gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr);
    ok = !!gl.getProgramParameter(pr, gl.LINK_STATUS); if (!ok) return false;
    gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0); return true; };
  const live = () => ok && !gl.isContextLost();
  const draw = () => { if (!live()) { c.style.visibility = 'hidden'; return; } c.style.visibility = ''; const P = S.P;
    const set = (u: string, k: string) => gl.uniform3fv(U(u), h2r(P[k] as string)); set('uZ', 'sky-zenith'); set('uM', 'sky-mid'); set('uH', 'sky-horizon'); set('uC', 'cloud'); set('uS', 'cloud-shade'); set('uO', 'orb');
    gl.uniform2f(U('uP'), orbUV[0], orbUV[1]); { const L = lumH(mix(P['sky-zenith'], P['sky-mid'], .5)); gl.uniform1f(U('uG'), .16 * (1 - .75 * L) * S.ORB_K); } gl.uniform1f(U('uT'), reduce ? 0 : (performance.now() - t0) / 1000); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); };
  const resize = () => { const k = Math.min(devicePixelRatio, 1.5) * .6; c.width = c.clientWidth * k; c.height = c.clientHeight * k; if (!live()) { c.style.visibility = 'hidden'; return; } gl.viewport(0, 0, c.width, c.height); gl.uniform2f(U('uR'), c.width, c.height); draw(); };
  c.addEventListener('webglcontextlost', e => { e.preventDefault(); ok = false; c.style.visibility = 'hidden'; });
  c.addEventListener('webglcontextrestored', () => { if (setup()) resize(); });
  /* coming back to the tab is when a lost surface is most likely to be noticed: redraw then */
  document.addEventListener('visibilitychange', () => { if (!document.hidden) draw(); });
  if (!setup()) { c.style.visibility = 'hidden'; return { draw() {}, resize() {}, setOrb(u) { orbUV = u; }, get orbUV() { return orbUV; } }; }
  resize(); // static gradient: redrawn on time change and resize only
  return { draw, resize, setOrb(u) { orbUV = u; }, get orbUV() { return orbUV; } };
})();
