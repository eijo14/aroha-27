import { readFileSync, writeFileSync } from 'node:fs';

const grab = (src, name) => {
  const start = src.indexOf(`const ${name} = \``);
  const from = start + `const ${name} = \``.length;
  return src.slice(from, src.indexOf('\`;', from));
};

const news = readFileSync('src/components/sections/DarkVeil.jsx', 'utf8');
const olds = readFileSync('old-veil.jsx', 'utf8');

const page = `<!doctype html>
<html><head><style>html,body{margin:0;background:#08060f;color:#cfc;font:12px monospace}canvas{display:block}</style></head>
<body><canvas id="c"></canvas><div id="stats"></div><script>
const VERTEX = ${JSON.stringify(grab(news, 'QUAD_VERTEX'))};
const SHADERS = { next: ${JSON.stringify(grab(news, 'FIELD'))}, prev: ${JSON.stringify(grab(olds, 'FIELD'))} };
const COMPOSITE = ${JSON.stringify(grab(news, 'COMPOSITE'))};
const canvas = document.getElementById('c');
const gl = canvas.getContext('webgl2', { alpha: true, antialias: false, premultipliedAlpha: true });
const W = 1280, H = 800;
canvas.width = W; canvas.height = H;
const floatTargets = !!gl.getExtension('EXT_color_buffer_float');
const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x; };
const prog = fs => { const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, VERTEX)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs)); gl.bindAttribLocation(p, 0, 'aPosition'); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p)); const u = {}; const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const info = gl.getActiveUniform(p, i); u[info.name] = gl.getUniformLocation(p, info.name); } return { p, u }; };
const compositeProgram = prog(COMPOSITE);
const fields = { next: prog(SHADERS.next), prev: prog(SHADERS.prev) };
const vao = gl.createVertexArray(); gl.bindVertexArray(vao);
const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

const q = 0.6;
const fw = Math.round(W * q), fh = Math.round(H * q);
const tex = gl.createTexture();
gl.bindTexture(gl.TEXTURE_2D, tex);
gl.texStorage2D(gl.TEXTURE_2D, Math.floor(Math.log2(Math.max(fw, fh))) + 1, floatTargets ? gl.RGBA16F : gl.RGBA8, fw, fh);
gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
const fb = gl.createFramebuffer();
gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);

const layerRot = new Float32Array(2), layerCos = new Float32Array(2), layerSin = new Float32Array(2);
const layerX = new Float32Array(2), layerY = new Float32Array(2);
window.renderFrame = (which, scroll, clock) => {
  const damp = W < 768 ? 0.62 : 1;
  layerRot[0] = clock * 0.075 + scroll * 0.09 * damp + Math.sin(scroll * 0.55) * 0.07;
  layerRot[1] = -clock * 0.038 + scroll * 0.24 * damp + Math.sin(scroll * 0.33 + 3.4) * 0.11;
  for (let i = 0; i < 2; i++) {
    const depth = 0.35 + i * 0.9;
    const phase = i * 4.2;
    layerCos[i] = Math.cos(layerRot[i]);
    layerSin[i] = Math.sin(layerRot[i]);
    layerX[i] = (Math.sin(clock * (0.09 + i * 0.04) + phase) * 0.05 + scroll * 0.024 * i) * depth * damp;
    layerY[i] = (Math.cos(clock * (0.07 + i * 0.03) + phase * 0.62) * 0.06 - scroll * 0.035) * depth * damp;
  }
  const fp = fields[which], f = fp.u;
  gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
  gl.viewport(0, 0, fw, fh);
  gl.useProgram(fp.p);
  gl.uniform2f(f.uView, W, H);
  gl.uniform2f(f.uScale, W / fw, H / fh);
  gl.uniform1f(f.uZoom, 1);
  gl.uniform2f(f.uTurn, 1, 0);
  gl.uniform1f(f.uTime, clock);
  gl.uniform1f(f.uFlow, 1);
  gl.uniform1f(f.uWarp, 0);
  gl.uniform3f(f.uSeed, 0.3948333106474662, 0.36, 0.14);
  gl.uniform4f(f.uPointer, 0, 0, 0, 0.42);
  gl.uniform2f(f.uDrag, 0, 0);
  if (f.uLayerCos) gl.uniform2fv(f.uLayerCos, layerCos);
  if (f.uLayerSin) gl.uniform2fv(f.uLayerSin, layerSin);
  if (f.uLayerX) gl.uniform2fv(f.uLayerX, layerX);
  if (f.uLayerY) gl.uniform2fv(f.uLayerY, layerY);
  if (f.uShift) gl.uniform2f(f.uShift, Math.sin(scroll * 0.62) * 0.16, Math.sin(scroll) * 0.34);
  if (f.uUnfold) gl.uniform1f(f.uUnfold, 0);
  gl.uniform1f(f.uDither, floatTargets ? 0 : 1 / 255);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.generateMipmap(gl.TEXTURE_2D);

  const c = compositeProgram.u;
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  gl.viewport(0, 0, W, H);
  gl.useProgram(compositeProgram.p);
  gl.uniform2f(c.uResolution, W, H);
  gl.uniform2f(c.uTexel, 1 / fw, 1 / fh);
  gl.uniform3fv(c.uColor, [0.2, 0.0436, 0.8479]);
  gl.uniform3fv(c.uInk, [0.2, 0.1, 0.3]);
  gl.uniform1f(c.uGain, 1.15 * 0.65);
  gl.uniform1f(c.uSheen, 0.5 * 0.45);
  gl.uniform1f(c.uGlow, 0.4);
  gl.uniform1f(c.uPresence, 1);
  gl.uniform1f(c.uGrain, 0.03);
  gl.uniform1f(c.uFade, 0);
  gl.uniform1f(c.uOpacity, 1);
  gl.uniform1f(c.uTime, clock % 1000);
  gl.uniform1f(c.uLightMode, 0);
  gl.uniform4f(c.uLight, 0.5 * (W / H), 0.85, 0, 0);
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.uniform1i(c.uField, 0);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  return true;
};
window.readStats = () => {
  const px = new Uint8Array(W * H * 4);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, px);
  let sum = 0, lit = 0, glow = 0, max = 0;
  for (let i = 0; i < px.length; i += 4) {
    const v = (px[i] + px[i + 1] + px[i + 2]) / 3;
    sum += v; if (v > 6) lit++; if (v > 40) glow++; if (v > max) max = v;
  }
  const n = px.length / 4;
  return { mean: +(sum / n).toFixed(2), coverage: +(lit / n).toFixed(3), bright: +(glow / n).toFixed(3), max: Math.round(max) };
};
window.bench = which => {
  for (let i = 0; i < 3; i++) renderFrame(which, 0, i);
  gl.finish();
  const px = new Uint8Array(4);
  const t0 = performance.now();
  for (let i = 0; i < 24; i++) {
    renderFrame(which, i * 0.1, 4 + i * 0.05);
    gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
  }
  gl.finish();
  return +((performance.now() - t0) / 24).toFixed(2);
};
window.crop = (x, yTop, w, h) => {
  const px = new Uint8Array(W * H * 4);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, px);
  const out = document.createElement('canvas');
  out.width = w; out.height = h;
  const g = out.getContext('2d');
  const img = g.createImageData(w, h);
  for (let row = 0; row < h; row++) {
    const src = (H - 1 - (yTop + row)) * W;
    for (let col = 0; col < w; col++) {
      const s = (src + x + col) * 4;
      const d = (row * w + col) * 4;
      img.data[d] = px[s]; img.data[d + 1] = px[s + 1]; img.data[d + 2] = px[s + 2]; img.data[d + 3] = 255;
    }
  }
  g.putImageData(img, 0, 0);
  out.style.cssText = 'position:fixed;left:0;top:0;z-index:9';
  document.querySelectorAll('canvas.crop').forEach(n => n.remove());
  out.className = 'crop';
  document.body.appendChild(out);
  return true;
};
renderFrame('next', 0, 4);
document.title = 'ready';
</script></body></html>`;

writeFileSync('shader-preview.html', page);
console.log('written');
