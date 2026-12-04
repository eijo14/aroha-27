import { readFileSync, writeFileSync } from 'node:fs';

const src = readFileSync('src/components/sections/DarkVeil.jsx', 'utf8');
const grab = name => {
  const start = src.indexOf(`const ${name} = \``);
  if (start < 0) throw new Error(`missing ${name}`);
  const from = start + `const ${name} = \``.length;
  const end = src.indexOf('\`;', from);
  return src.slice(from, end);
};

const FIELD = grab('FIELD');
const COMPOSITE = grab('COMPOSITE');
const VERTEX = grab('QUAD_VERTEX');

const page = `<!doctype html>
<html><body><pre id="out">pending</pre><script>
const FIELD = ${JSON.stringify(FIELD)};
const COMPOSITE = ${JSON.stringify(COMPOSITE)};
const VERTEX = ${JSON.stringify(VERTEX)};
const canvas = document.createElement('canvas');
const gl = canvas.getContext('webgl2');
const report = {};
const build = (type, source) => {
  const s = gl.createShader(type);
  gl.shaderSource(s, source);
  gl.compileShader(s);
  const ok = gl.getShaderParameter(s, gl.COMPILE_STATUS);
  if (!ok) return { ok, log: gl.getShaderInfoLog(s) };
  const p = gl.createProgram();
  gl.attachShader(p, s);
  const v = gl.createShader(gl.VERTEX_SHADER);
  gl.shaderSource(v, VERTEX);
  gl.compileShader(v);
  gl.attachShader(p, v);
  gl.bindAttribLocation(p, 0, 'aPosition');
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return { ok: false, log: gl.getProgramInfoLog(p) };
  const uniforms = [];
  const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
  for (let i = 0; i < n; i++) uniforms.push(gl.getActiveUniform(p, i).name);
  return { ok: true, uniforms };
};
report.field = build(gl.FRAGMENT_SHADER, FIELD);
report.composite = build(gl.FRAGMENT_SHADER, COMPOSITE);
document.getElementById('out').textContent = JSON.stringify(report);
window.__report = report;
</script></body></html>`;

writeFileSync('shader-check.html', page);
console.log('written', FIELD.length, COMPOSITE.length);
