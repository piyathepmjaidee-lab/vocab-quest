/* ════════════════════════════════════════════════════════════════════════════
   V27 · ฉาก 3D: เมืองที่โตตามสิ่งก่อสร้าง · ฉากล้อมเมือง · ท่าไม้ตายเทพ
   ปั้นจากเรขาคณิตล้วน (ไม่มีไฟล์โมเดล) ใช้ three.js 0.160 ตัวเดียวกับสนามรบ
   ไฟล์นี้เป็น "ภาพ" อย่างเดียว ไม่อ่านไม่เขียนเซฟ · ตัวต่อกับเกมอยู่ใน v27-scene3d-ui.js
   ════════════════════════════════════════════════════════════════════════════ */
(function () {
'use strict';
var T = window.THREE;
var API = window.VQ27 = { ok: false };
if (!T) return;
API.ok = true;

var PI = Math.PI, TAU = PI * 2;
function rnd(a, b) { return a + Math.random() * (b - a); }
function clamp(x, a, b) { return x < a ? a : x > b ? b : x; }
function lerp(a, b, q) { return a + (b - a) * q; }
function smooth(a, b, x) { var q = clamp((x - a) / (b - a), 0, 1); return q * q * (3 - 2 * q); }
function backOut(q) { q = clamp(q, 0, 1) - 1; return 1 + 2.4 * q * q * q + 1.4 * q * q; }
function seeded(s) { s = s >>> 0; return function () { s = s + 0x6D2B79F5 >>> 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function hex(c) { return new T.Color(c); }

/* ═══════════ 1. ชุดปั้น: รวมชิ้นเล็กหลายร้อยชิ้นเป็นเมชเดียว (สีอยู่ที่จุดยอด) ═══════════ */
var PRIM = {};
function prim(k) {
  if (PRIM[k]) return PRIM[k];
  var g, m = /^([a-z]+)(\d*)$/.exec(k), n = +m[2] || 8;
  if (m[1] === 'box') { g = new T.BoxGeometry(1, 1, 1); g.translate(0, 0.5, 0); }
  else if (m[1] === 'cyl') { g = new T.CylinderGeometry(1, 1, 1, n); g.translate(0, 0.5, 0); }
  else if (m[1] === 'frus') { g = new T.CylinderGeometry(0.7, 1, 1, n); g.translate(0, 0.5, 0); }
  else if (m[1] === 'cone') { g = new T.ConeGeometry(1, 1, n); g.translate(0, 0.5, 0); }
  else if (m[1] === 'ico') g = new T.IcosahedronGeometry(1, m[2] ? +m[2] : 0);
  else if (m[1] === 'dome') g = new T.SphereGeometry(1, n, 6, 0, TAU, 0, PI / 2);
  else if (m[1] === 'torus') g = new T.TorusGeometry(1, 0.18, 6, n);
  else if (m[1] === 'gable') {
    g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute([
      -.5, 0, -.5, -.5, 0, .5, 0, 1, .5, -.5, 0, -.5, 0, 1, .5, 0, 1, -.5,
      .5, 0, .5, .5, 0, -.5, 0, 1, -.5, .5, 0, .5, 0, 1, -.5, 0, 1, .5,
      -.5, 0, .5, .5, 0, .5, 0, 1, .5, .5, 0, -.5, -.5, 0, -.5, 0, 1, -.5], 3));
  }
  if (g.index) g = g.toNonIndexed();
  return PRIM[k] = g.attributes.position.array;
}
var _m = new T.Matrix4(), _q = new T.Quaternion(), _e = new T.Euler(), _p = new T.Vector3(), _s = new T.Vector3();
var _a = new T.Vector3(), _b = new T.Vector3(), _c = new T.Vector3(), _n = new T.Vector3();
var COL = {};
function colOf(c) { return COL[c] || (COL[c] = new T.Color(c)); }
function Kit() { this.p = []; this.n = []; this.c = []; this.base = new T.Matrix4(); }
Kit.prototype.at = function (x, y, z, ry, s) {
  this.base.compose(_p.set(x || 0, y || 0, z || 0), _q.setFromEuler(_e.set(0, ry || 0, 0)), _s.setScalar(s || 1));
  return this;
};
/* k ชนิด · c สี · ตำแหน่ง · ขนาด · หมุน (y, x, z) */
Kit.prototype.add = function (k, c, x, y, z, sx, sy, sz, ry, rx, rz) {
  var src = prim(k), col = colOf(c), j = 0.95 + ((this.p.length * 7919) % 97) / 970;
  _m.compose(_p.set(x, y, z), _q.setFromEuler(_e.set(rx || 0, ry || 0, rz || 0)), _s.set(sx, sy === undefined ? sx : sy, sz === undefined ? sx : sz)).premultiply(this.base);
  for (var i = 0; i < src.length; i += 9) {
    _a.fromArray(src, i).applyMatrix4(_m); _b.fromArray(src, i + 3).applyMatrix4(_m); _c.fromArray(src, i + 6).applyMatrix4(_m);
    this.p.push(_a.x, _a.y, _a.z, _b.x, _b.y, _b.z, _c.x, _c.y, _c.z);
    _n.copy(_b).sub(_a).cross(_c.sub(_a)).normalize();
    for (var v = 0; v < 3; v++) {
      this.n.push(_n.x, _n.y, _n.z);
      var ao = j * (0.84 + 0.16 * clamp(src[i + v * 3 + 1] + (k.slice(0, 3) === 'ico' ? 0.6 : 0), 0, 1));   // โคนมืดกว่ายอดเล็กน้อย
      this.c.push(col.r * ao, col.g * ao, col.b * ao);
    }
  }
  return this;
};
Kit.prototype.geo = function () {
  var g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3));
  g.setAttribute('normal', new T.Float32BufferAttribute(this.n, 3));
  g.setAttribute('color', new T.Float32BufferAttribute(this.c, 3));
  return g;
};
var MAT = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.84, metalness: 0 });
var MAT_BAD = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, metalness: 0, color: 0x9a8a84 });
var MAT_WIN = new T.MeshBasicMaterial({ vertexColors: true });          // หน้าต่าง/โคม สว่างขึ้นตอนกลางคืน
Kit.prototype.mesh = function (mat) {
  var m = new T.Mesh(this.geo(), mat || MAT);
  m.castShadow = m.receiveShadow = !mat || mat === MAT || mat === MAT_BAD;
  return m;
};

/* ═══════════ 2. อนุภาค (Points หนึ่ง draw call) และเศษหิน ═══════════ */
function Parts(max, add) {
  var g = new T.BufferGeometry(), self = this;
  this.max = max; this.i = 0; this.list = [];
  this.pos = new Float32Array(max * 3); this.col = new Float32Array(max * 4); this.siz = new Float32Array(max);
  g.setAttribute('position', new T.BufferAttribute(this.pos, 3));
  g.setAttribute('aC', new T.BufferAttribute(this.col, 4));
  g.setAttribute('aS', new T.BufferAttribute(this.siz, 1));
  this.mat = new T.ShaderMaterial({
    uniforms: { uK: { value: 500 } }, transparent: true, depthWrite: false,
    blending: add ? T.AdditiveBlending : T.NormalBlending,
    vertexShader: 'attribute vec4 aC;attribute float aS;uniform float uK;varying vec4 vC;void main(){vC=aC;vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;gl_PointSize=min(512.,aS*uK/max(.1,-mv.z));}',
    fragmentShader: 'varying vec4 vC;void main(){float d=length(gl_PointCoord-.5)*2.;float a=' + (add ? 'pow(max(0.,1.-d),1.8)' : 'smoothstep(1.,.35,d)') + ';if(a*vC.a<.004)discard;gl_FragColor=vec4(vC.rgb,a*vC.a);\n#include <colorspace_fragment>\n}'
  });
  this.obj = new T.Points(g, this.mat);
  this.obj.frustumCulled = false;
  this.obj.renderOrder = add ? 6 : 5;
  var sz = new T.Vector2();
  this.obj.onBeforeRender = function (r, s, cam) { self.mat.uniforms.uK.value = r.getDrawingBufferSize(sz).y * cam.projectionMatrix.elements[5] * 0.5; };
}
Parts.prototype.put = function (o) {
  var c = colOf(o.c || '#ffffff');
  this.list[this.i] = { x: o.x, y: o.y, z: o.z, vx: o.vx || 0, vy: o.vy || 0, vz: o.vz || 0, g: o.g || 0, d: o.d || 0, t: -(o.wait || 0), life: o.life || 1, a: o.s0 || 0.4, b: o.s1 === undefined ? (o.s0 || 0.4) : o.s1, op: o.op === undefined ? 1 : o.op, r: c.r, gg: c.g, bb: c.b, live: true };
  this.i = (this.i + 1) % this.max;
};
Parts.prototype.update = function (dt) {
  for (var i = 0; i < this.list.length; i++) {
    var p = this.list[i];
    if (!p || !p.live) { this.siz[i] = 0; continue; }
    p.t += dt;
    if (p.t < 0) { this.siz[i] = 0; continue; }
    var q = p.t / p.life;
    if (q >= 1) { p.live = false; this.siz[i] = 0; this.col[i * 4 + 3] = 0; continue; }
    p.vy -= p.g * dt;
    if (p.d) { var k = Math.max(0, 1 - p.d * dt); p.vx *= k; p.vy *= k; p.vz *= k; }
    p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
    this.pos[i * 3] = p.x; this.pos[i * 3 + 1] = p.y; this.pos[i * 3 + 2] = p.z;
    this.col[i * 4] = p.r; this.col[i * 4 + 1] = p.gg; this.col[i * 4 + 2] = p.bb;
    this.col[i * 4 + 3] = p.op * Math.min(1, q * 8) * (1 - q);
    this.siz[i] = lerp(p.a, p.b, q);
  }
  var at = this.obj.geometry.attributes;
  at.position.needsUpdate = at.aC.needsUpdate = at.aS.needsUpdate = true;
};
var _im = new T.Matrix4(), _iq = new T.Quaternion(), _ie = new T.Euler(), _ip = new T.Vector3(), _is = new T.Vector3();
var ZERO = new T.Matrix4().makeScale(0, 0, 0);
var DEB_GEO = new T.BoxGeometry(1, 0.8, 0.9);      // ใช้ร่วมกันทุกฉาก ไม่ต้องคืนหน่วยความจำ
function Debris(max) {
  this.im = new T.InstancedMesh(DEB_GEO, new T.MeshStandardMaterial({ roughness: 0.95 }), max);
  this.im.frustumCulled = false; this.im.castShadow = true;
  this.max = max; this.i = 0; this.list = [];
  for (var i = 0; i < max; i++) { this.im.setMatrixAt(i, ZERO); this.im.setColorAt(i, colOf('#888888')); }
}
Debris.prototype.put = function (x, y, z, s, color, pow) {
  var a = rnd(0, TAU), v = rnd(0.6, 2.2) * pow;
  this.list[this.i] = { x: x, y: y, z: z, vx: Math.cos(a) * v, vy: rnd(1.6, 4.2) * pow, vz: Math.sin(a) * v, s: s * rnd(0.5, 1.2), rx: rnd(0, 6), ry: rnd(0, 6), w: rnd(-8, 8), t: 0, life: rnd(2.6, 5) };
  this.im.setColorAt(this.i, colOf(color));
  this.im.instanceColor.needsUpdate = true;
  this.i = (this.i + 1) % this.max;
};
Debris.prototype.update = function (dt) {
  for (var i = 0; i < this.list.length; i++) {
    var p = this.list[i]; if (!p) continue;
    p.t += dt;
    if (p.t > p.life) { this.im.setMatrixAt(i, ZERO); this.list[i] = null; continue; }
    p.vy -= 9 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
    if (p.y < p.s * 0.4) { p.y = p.s * 0.4; p.vy *= -0.3; p.vx *= 0.6; p.vz *= 0.6; p.w *= 0.5; }
    p.rx += p.w * dt; p.ry += p.w * 0.6 * dt;
    var sc = p.s * Math.min(1, (p.life - p.t) * 2);
    this.im.setMatrixAt(i, _im.compose(_ip.set(p.x, p.y, p.z), _iq.setFromEuler(_ie.set(p.rx, p.ry, 0)), _is.setScalar(sc)));
  }
  this.im.instanceMatrix.needsUpdate = true;
};

/* ═══════════ 3. ธีมของ 20 เมือง (ลำดับ = ลำดับบท ตรงกับ VQ21_CITIES) ═══════════ */
var THEMES = [
  { g: '#7cc35a', g2: '#a5d86b', road: '#dcbf85', roof: '#d9534f', wall: '#f6e7c8', stone: '#b9b3a8', sky: ['#58b4f5', '#e4f5ff'], prop: ['tree', 'tree', 'bush'] },
  { g: '#3f8a52', g2: '#5fa863', road: '#b3946a', roof: '#7a5bb0', wall: '#e6d6b4', stone: '#8f9a86', sky: ['#4a9fc0', '#d5efdf'], prop: ['pine', 'pine', 'shroom'] },
  { g: '#5d5674', g2: '#746b92', road: '#8d84a6', roof: '#8f5fe0', wall: '#cfc6e2', stone: '#7d7596', sky: ['#241a40', '#75639c'], prop: ['crystal', 'rock', 'crystal'], pc: '#b98bff' },
  { g: '#eabb6b', g2: '#f4d18a', road: '#d99c55', roof: '#d9643a', wall: '#f8dfb0', stone: '#d3a878', sky: ['#f29a4e', '#ffeac2'], prop: ['cactus', 'rock', 'dune'] },
  { g: '#5b9a69', g2: '#76b57a', road: '#a99a72', roof: '#c2589b', wall: '#eee0cf', stone: '#8fa39a', sky: ['#5f9fae', '#e3f1df'], prop: ['tree', 'lotus', 'lotus'], pc: '#ff9ccf' },
  { g: '#5f423f', g2: '#75504a', road: '#8f6a5c', roof: '#e04a24', wall: '#e2bfa6', stone: '#77605c', sky: ['#4d1a2a', '#ff9a5a'], prop: ['lava', 'rock', 'deadtree'], pc: '#ff6a2a' },
  { g: '#dfeffb', g2: '#f6fbff', road: '#b9cfe2', roof: '#3f7fd8', wall: '#f2f8ff', stone: '#a9c3dc', sky: ['#6aaef0', '#eef8ff'], prop: ['snowpine', 'ice', 'snowpine'], pc: '#9fdcff' },
  { g: '#a3a866', g2: '#bcbf7c', road: '#cdbb8e', roof: '#3f9c8c', wall: '#efe5c6', stone: '#b9b08c', sky: ['#69aebf', '#f6eecb'], prop: ['ruin', 'tree', 'ruin'] },
  { g: '#3aa3b0', g2: '#5cc0c0', road: '#e2d3a3', roof: '#ff7d6b', wall: '#fdeee0', stone: '#83bfc2', sky: ['#0a5688', '#5fd3dd'], prop: ['coral', 'coral', 'rock'], pc: '#ff8fa0' },
  { g: '#6f9b7d', g2: '#8bb58f', road: '#c9b78f', roof: '#3a56b8', wall: '#ece6d6', stone: '#9aa2b0', sky: ['#5f86d8', '#e9effc'], prop: ['tree', 'books', 'pine'] },
  { g: '#ece3cf', g2: '#f8f2e4', road: '#d6c5a4', roof: '#e48fa8', wall: '#fffaf0', stone: '#cfc6b8', sky: ['#a9b9ea', '#fffaf0'], prop: ['paper', 'paper', 'bush'], pc: '#ffffff' },
  { g: '#3a5080', g2: '#4d679c', road: '#7f8db8', roof: '#8a7bd8', wall: '#d3d9f0', stone: '#7886ac', sky: ['#10163a', '#5a6fb0'], prop: ['moontree', 'moontree', 'crystal'], pc: '#a9c4ff' },
  { g: '#7d8dab', g2: '#98a8c4', road: '#b6c1d4', roof: '#58bfd8', wall: '#eaf3fa', stone: '#9fb0c8', sky: ['#4a6690', '#dcecf6'], prop: ['mirror', 'rock', 'mirror'], pc: '#d9f6ff' },
  { g: '#d8b67c', g2: '#e6ca95', road: '#bf955c', roof: '#8c6a3f', wall: '#f6e4bd', stone: '#c2a274', sky: ['#c98a55', '#fbe7bd'], prop: ['hourglass', 'dune', 'cactus'], pc: '#ffe39c' },
  { g: '#a78fd0', g2: '#c4aee4', road: '#dcc8ec', roof: '#f09ac8', wall: '#fbeeff', stone: '#b5a4d4', sky: ['#7a6fd0', '#ffdcf0'], prop: ['shroom', 'puff', 'shroom'], pc: '#ff9ad6' },
  { g: '#4b5668', g2: '#5f6c80', road: '#7d8797', roof: '#6fa3c9', wall: '#c8d2dc', stone: '#6f7a8a', sky: ['#33425c', '#a9bccf'], prop: ['chimney', 'rock', 'deadtree'], pc: '#7fd0ff' },
  { g: '#c3e6ee', g2: '#e3f7fa', road: '#9cc7d2', roof: '#2f8f9d', wall: '#eefcff', stone: '#94c3ce', sky: ['#4fa3bd', '#e6fbff'], prop: ['ice', 'ice', 'snowpine'], pc: '#8ff0ff' },
  { g: '#4c4764', g2: '#625b7e', road: '#8c7f94', roof: '#e8a531', wall: '#f0dcc0', stone: '#7d748f', sky: ['#191636', '#8a5080'], prop: ['lantern', 'tree', 'lantern'], pc: '#ffc35a' },
  { g: '#5fa9c4', g2: '#82c4d8', road: '#d9d2b4', roof: '#2f62a8', wall: '#f2f8fb', stone: '#9dbccb', sky: ['#4e93bf', '#e2f4fa'], prop: ['wave', 'rock', 'tree'], pc: '#e9fbff' },
  { g: '#a898c8', g2: '#c2b4dc', road: '#e2d3b0', roof: '#b8862f', wall: '#fbf3e2', stone: '#b3a6c4', sky: ['#5a4f9c', '#f3e3ff'], prop: ['books', 'books', 'tree'], pc: '#ffd98a' }
];

var PROPS = {
  tree: function (k, w, h, r) { k.add('cyl5', '#8a5a3a', 0, 0, 0, .09, .5, .09); k.add('ico1', r() < .5 ? h.g2 : '#5fae4a', 0, .85, 0, .48, .5, .48, r() * 6); k.add('ico1', '#7cc65a', .2, 1.12, .08, .28, .28, .28); },
  bush: function (k, w, h, r) { k.add('ico1', h.g2, 0, .12, 0, .3, .22, .3); k.add('ico0', '#ffd4e4', .12, .3, .1, .07); k.add('ico0', '#fff2a8', -.12, .27, .08, .06); },
  pine: function (k, w, h, r) { k.add('cyl5', '#6f4a33', 0, 0, 0, .08, .4, .08); for (var i = 0; i < 3; i++) k.add('cone7', i ? '#3f9a5c' : '#2f7d4a', 0, .3 + i * .36, 0, .5 - i * .12, .62, .5 - i * .12, r()); },
  snowpine: function (k, w, h, r) { k.add('cyl5', '#6f5a53', 0, 0, 0, .08, .4, .08); for (var i = 0; i < 3; i++) { k.add('cone7', '#5f9fa8', 0, .3 + i * .36, 0, .5 - i * .12, .5, .5 - i * .12); k.add('cone7', '#ffffff', 0, .5 + i * .36, 0, .34 - i * .08, .36, .34 - i * .08); } },
  deadtree: function (k, w, h, r) { k.add('cyl5', '#3f2f30', 0, 0, 0, .08, .9, .08, 0, 0, .1); k.add('cyl4', '#3f2f30', -.05, .6, 0, .04, .5, .04, 0, 0, .8); k.add('cyl4', '#3f2f30', -.07, .7, 0, .04, .45, .04, 0, .3, -.8); },
  rock: function (k, w, h, r) { k.add('ico0', h.stone, 0, .14, 0, .34, .26, .3, r() * 6); k.add('ico0', h.stone, .3, .08, .1, .16, .14, .16, r() * 6); },
  crystal: function (k, w, h, r) { for (var i = 0; i < 4; i++) { var a = r() * 6, q = .3 + r() * .7; w.add('cone5', h.pc, Math.cos(a) * .18, 0, Math.sin(a) * .18, .12, q * 1.3, .12, 0, Math.sin(a) * .35, -Math.cos(a) * .35); } k.add('ico0', h.stone, 0, .02, 0, .36, .14, .34); },
  ice: function (k, w, h, r) { for (var i = 0; i < 3; i++) { var a = r() * 6; k.add('cone5', i ? '#bfeaff' : '#eefbff', Math.cos(a) * .2, 0, Math.sin(a) * .2, .17, .7 + r() * .8, .17, 0, Math.sin(a) * .25, -Math.cos(a) * .25); } },
  shroom: function (k, w, h, r) { var s = .6 + r() * .7, c = h.pc || '#e0533f'; k.add('frus7', '#fff3e0', 0, 0, 0, .13 * s, .6 * s, .13 * s); k.add('dome9', c, 0, .5 * s, 0, .42 * s, .36 * s, .42 * s); w.add('ico0', '#fff8dc', .2 * s, .75 * s, .16 * s, .06 * s); w.add('ico0', '#fff8dc', -.18 * s, .74 * s, .2 * s, .05 * s); },
  puff: function (k, w, h, r) { k.add('ico1', '#ffffff', 0, .5, 0, .4, .3, .34); k.add('ico1', '#ffe6f6', .36, .42, 0, .28, .22, .26); k.add('ico1', '#efe0ff', -.34, .42, .05, .26, .2, .24); },
  cactus: function (k, w, h, r) { k.add('cyl7', '#4f9a58', 0, 0, 0, .14, .95, .14); k.add('cyl6', '#4f9a58', .26, .4, 0, .08, .4, .08); k.add('cyl6', '#4f9a58', 0, .4, 0, .08, .28, .08, 0, 0, -1.57); k.add('ico0', '#ff7fae', 0, .98, 0, .08); },
  dune: function (k, w, h, r) { k.add('dome9', h.g2, 0, -.02, 0, .9 + r() * .7, .22, .5, r() * 3); },
  lotus: function (k, w, h, r) { k.add('cyl10', '#4b9bb5', 0, .005, 0, .7, .03, .55, r()); k.add('cyl8', '#5fbf6a', .15, .03, .1, .22, .02, .22); for (var i = 0; i < 5; i++) { var a = i * 1.257; k.add('cone4', h.pc, .15 + Math.cos(a) * .08, .05, .1 + Math.sin(a) * .08, .06, .2, .06, 0, Math.sin(a) * .7, -Math.cos(a) * .7); } },
  lava: function (k, w, h, r) { k.add('cyl9', '#3a2524', 0, 0, 0, .7, .05, .55); w.add('cyl9', '#ff7a2a', 0, .035, 0, .56, .03, .42); k.add('ico0', '#4a302e', .5, .1, .2, .2); k.add('ico0', '#4a302e', -.4, .08, -.3, .22); },
  ruin: function (k, w, h, r) { k.add('box', h.stone, 0, 0, 0, .5, .14, .5); k.add('cyl8', '#e2d9b8', 0, .14, 0, .16, .5 + r() * .8, .16); if (r() < .5) k.add('cyl8', '#d5cba8', .5, .14, .2, .15, .8, .15, r() * 3, 1.5); },
  coral: function (k, w, h, r) { var c = ['#ff8fa0', '#ffb35a', '#c58bff', '#ff6f91'][Math.floor(r() * 4)]; for (var i = 0; i < 5; i++) { var a = r() * 6; k.add('cyl5', c, 0, 0, 0, .07, .5 + r() * .5, .07, 0, Math.sin(a) * .6, Math.cos(a) * .6); k.add('ico0', c, 0, .02, 0, .16); } },
  books: function (k, w, h, r) { var cs = ['#c0504d', '#4f81bd', '#9bbb59', '#8064a2', '#e0a040'], y = 0; for (var i = 0; i < 3 + r() * 4; i++) { var a = r() * .8 - .4, c = cs[Math.floor(r() * 5)]; k.add('box', c, 0, y, 0, .62, .15, .44, a); k.add('box', '#fff6df', .02, y + .025, .012, .6, .1, .44, a); y += .15; } },
  paper: function (k, w, h, r) { k.add('cyl4', '#cdb893', 0, 0, 0, .04, .4, .04); k.add('cone4', '#ffffff', 0, .32, 0, .42, .5, .42, r()); k.add('cone4', '#ffdbe6', 0, .66, 0, .31, .45, .31, r()); k.add('cone4', '#dbe7ff', 0, .98, 0, .2, .4, .2, r()); },
  moontree: function (k, w, h, r) { k.add('cyl5', '#5c5784', 0, 0, 0, .08, .7, .08); w.add('ico1', '#7f9fe8', 0, 1, 0, .4, .42, .4); w.add('ico0', '#e9f0ff', .26, 1.1, .2, .08); },
  mirror: function (k, w, h, r) { var a = r() * 3; k.add('box', '#8795ae', 0, 0, 0, .56, 1.15, .06, a); w.add('box', '#cfeefa', 0, .06, 0, .46, 1.02, .08, a); },
  hourglass: function (k, w, h, r) { k.add('cyl8', '#8c6a3f', 0, 0, 0, .3, .08, .3); k.add('cyl8', '#8c6a3f', 0, 1, 0, .3, .08, .3); k.add('cone8', '#ffe9b8', 0, .08, 0, .24, .5, .24); k.add('cone8', '#fff6dc', 0, 1, 0, .24, .5, .24, 0, PI); k.add('cyl4', '#8c6a3f', .26, 0, 0, .03, 1, .03); k.add('cyl4', '#8c6a3f', -.26, 0, 0, .03, 1, .03); },
  chimney: function (k, w, h, r) { k.add('frus8', '#59616f', 0, 0, 0, .3, 1.3 + r(), .3); w.add('box', '#8fdcff', 0, .12, .27, .16, .22, .05); },
  lantern: function (k, w, h, r) { k.add('cyl5', '#3a3048', 0, 0, 0, .04, 1.3, .04); k.add('box', '#3a3048', .14, 1.22, 0, .32, .04, .04); w.add('ico1', h.pc, .26, 1.0, 0, .15, .19, .15); k.add('cyl6', '#b8452e', .26, 1.17, 0, .07, .05, .07); },
  wave: function (k, w, h, r) { var a = r() * 3; k.add('torus12', '#8fd4e8', 0, .02, 0, .42, .42, .6, a); k.add('ico0', '#ffffff', Math.cos(a) * .4, .1, -Math.sin(a) * .4, .14); }
};

/* ═══════════ 4. สิ่งก่อสร้าง ═══════════ */
var GOLD = '#ffc94a', WOOD = '#9a6a42', WOOD2 = '#7c5233', LIT = '#ffd27a';
function flagPole(k, x, y, z, h) { k.add('cyl5', '#e8dcc0', x, y, z, .03, h, .03); k.add('ico0', GOLD, x, y + h, z, .06); }
function house(k, w, th, x, z, ry, s, floors, col) {
  k.at(x, 0, z, ry, s); w.at(x, 0, z, ry, s);
  var h = .72 * floors;
  k.add('box', th.stone, 0, 0, 0, 1.1, .12, .96).add('box', col || th.wall, 0, .1, 0, 1, h, .86);
  for (var i = 0; i < 4; i++) k.add('box', WOOD2, i % 2 ? .48 : -.48, .1, i < 2 ? .41 : -.41, .08, h, .08);
  for (var f = 1; f < floors; f++) k.add('box', WOOD2, 0, .06 + f * .72, 0, 1.06, .07, .92);
  k.add('gable', th.roof, 0, .08 + h, 0, 1.3, .62, 1.12).add('box', WOOD, 0, .1, .43, .24, .42, .05).add('box', th.stone, .3, h + .2, -.2, .16, .5, .16);
  for (f = 0; f < floors; f++) { w.add('box', LIT, .3, .34 + f * .72, .43, .18, .22, .04).add('box', LIT, -.3, .34 + f * .72, .43, .18, .22, .04).add('box', LIT, .5, .34 + f * .72, 0, .04, .22, .2).add('box', LIT, -.5, .34 + f * .72, 0, .04, .22, .2); }
  k.at(); w.at();
}
function tower(k, w, th, x, z, r, h, cone) {
  k.add('frus10', th.stone, x, 0, z, r * 1.14, .3, r * 1.14).add('cyl10', th.wall, x, .1, z, r * .86, h, r * .86).add('cyl10', th.stone, x, h, z, r * 1.06, .2, r * 1.06);
  for (var i = 0; i < 6; i++) k.add('box', th.stone, x + Math.cos(i * 1.047) * r * .92, h + .2, z + Math.sin(i * 1.047) * r * .92, r * .32, .18, r * .32, -i * 1.047);
  if (cone) { k.add('cone10', th.roof, x, h + .24, z, r * 1.12, r * 2.1, r * 1.12); k.add('ico0', GOLD, x, h + .24 + r * 2.1, z, .07); }
  w.add('box', LIT, x, h * .62, z + r * .84, r * .28, r * .5, .05).add('box', LIT, x + r * .84, h * .62, z, .05, r * .5, r * .28).add('box', LIT, x - r * .84, h * .62, z, .05, r * .5, r * .28);
}
function castle(k, w, th, tier) {
  k.add('box', th.stone, 0, 0, 0, 3.5, .22, 2.9);
  if (tier === 1) {
    k.add('box', th.wall, 0, .2, 0, 2.2, 1.3, 1.6).add('gable', th.roof, 0, 1.5, 0, 2.6, .95, 1.9).add('box', WOOD, 0, .2, .8, .5, .8, .08);
    tower(k, w, th, 1.25, -.35, .5, 2.3, true);
    w.add('box', LIT, -.7, .7, .81, .26, .4, .05).add('box', LIT, .62, .7, .81, .26, .4, .05);
    return 3.9;
  }
  var H = tier === 2 ? 2.4 : 3.1;
  k.add('box', th.wall, 0, .2, 0, 2.3, H * .62, 1.9).add('box', th.stone, 0, .2 + H * .62, 0, 2.5, .16, 2.1);
  for (var i = 0; i < 6; i++) k.add('box', th.stone, -1.1 + i * .44, .36 + H * .62, 1.0, .22, .2, .14);
  k.add('box', WOOD, 0, .2, .96, .6, .95, .08).add('box', GOLD, 0, 1.16, .98, .7, .08, .08);
  [[-1.3, 1], [1.3, 1], [-1.3, -1], [1.3, -1]].forEach(function (p) { tower(k, w, th, p[0], p[1], .42, H * .86, true); });
  k.add('box', th.wall, 0, .2 + H * .62, -.1, 1.25, H * .55, 1.1);
  if (tier === 2) k.add('cone4', th.roof, 0, .2 + H * 1.17, -.1, 1.05, 1.1, 1.05, PI / 4);
  else {
    tower(k, w, th, 0, -.1, .62, H * 1.62, true);
    tower(k, w, th, -.75, -.7, .3, H * 1.28, true); tower(k, w, th, .75, -.7, .3, H * 1.28, true);
    for (i = 0; i < 5; i++) k.add('cyl6', GOLD, -1 + i * .5, .2, 1.12, .05, .9, .05);
    k.add('box', GOLD, 0, 1.08, 1.12, 2.2, .07, .12);
  }
  w.add('box', LIT, -.62, .8, .97, .24, .5, .05).add('box', LIT, .62, .8, .97, .24, .5, .05).add('box', LIT, 0, .4 + H * .78, .47, .3, .46, .05);
  return tier === 2 ? 4.4 : 7;
}
var BUILD = {
  1: function (k, w, th, lv) {            // ค่ายทหาร
    function tent(x, z, ry, c) { k.at(x, 0, z, ry); k.add('gable', c, 0, 0, 0, 1, .82, 1.1).add('box', '#40304a', 0, .01, .52, .3, .46, .08); k.at(); }
    k.add('cyl12', '#c4a878', 0, 0, 0, 1.85, .04, 1.75);
    if (lv === 1) { tent(-.8, -.5, .3, '#e9dcc0'); tent(.5, -.8, -.2, '#d8c49a'); tent(-1, .7, .9, '#e9dcc0'); }
    else {
      k.at(-.2, 0, -.85); w.at(-.2, 0, -.85);
      k.add('box', lv === 3 ? th.stone : th.wall, 0, 0, 0, 2.5, lv === 3 ? 1.25 : .85, .95).add('gable', th.roof, 0, lv === 3 ? 1.25 : .85, 0, 1.15, .6, 2.75, PI / 2).add('box', WOOD, 0, 0, .48, .4, .62, .06);
      for (var i = 0; i < 4; i++) w.add('box', LIT, -.95 + i * .63 + (i > 1 ? .04 : 0), .4, .48, .18, .24, .05);
      k.at(); w.at();
      tent(-1.15, .75, 1.1, '#d8c49a');
    }
    if (lv > 1) tower(k, w, th, 1.45, -.75, .36, lv === 3 ? 2.6 : 1.7, lv === 3);
    if (lv > 2) tower(k, w, th, -1.65, -.75, .36, 2.6, true);
    for (var d = 0; d < lv; d++) { var x = 1.45, z = .1 + d * .5; k.add('cyl5', WOOD2, x, 0, z, .04, .6, .04).add('box', '#e0bf7a', x, .3, z, .2, .26, .14).add('ico0', '#e0bf7a', x, .68, z, .1).add('box', WOOD2, x, .44, z, .5, .05, .05); }
    k.add('cyl7', '#5a5058', -.2, .02, .25, .22, .05, .22); w.add('cone6', '#ff9a3a', -.2, .06, .25, .13, .34, .13);
    return [0, 1.4, 1.9, 3.6][lv];
  },
  2: function (k, w, th, lv) {            // คลัง
    k.add('box', th.stone, 0, 0, 0, 2.1, .18, 1.9);
    if (lv === 1) k.add('box', '#a9a5a0', 0, .18, 0, 1.4, 1, 1.2).add('gable', th.roof, 0, 1.18, 0, 1.6, .5, 1.4);
    else {
      k.add('box', '#d9d4c8', 0, .18, -.1, 1.7, 1.2, 1.35).add('box', GOLD, 0, 1.38, -.1, 1.86, .1, 1.5);
      for (var i = 0; i < 4; i++) k.add('cyl8', '#f6f0e2', -.72 + i * .48, .18, .72, .09, 1.2, .09);
      k.add('gable', lv === 3 ? '#f6f0e2' : th.roof, 0, 1.46, .1, 1.9, .5, 1.5);
      if (lv === 3) { k.add('cyl12', '#f6f0e2', 0, 1.5, -.15, .66, .5, .66).add('dome12', GOLD, 0, 2, -.15, .72, .72, .72).add('cone6', GOLD, 0, 2.68, -.15, .09, .45, .09); k.add('box', '#f6f0e2', -.95, .18, -.1, .4, 1.5, .6).add('box', '#f6f0e2', .95, .18, -.1, .4, 1.5, .6); }
    }
    k.add('cyl12', '#6e6a78', 0, .55, lv === 1 ? .56 : .56, .32, .14, .32, 0, PI / 2).add('torus10', GOLD, 0, .55, lv === 1 ? .7 : .7, .22, .22, .22);
    for (var c = 0; c < lv * 5; c++) k.add('cyl8', c % 3 ? GOLD : '#ffe08a', .72 + (c % 3) * .14 - .1, .18 + Math.floor(c / 3) * .055, .82 + (c % 2) * .08, .09, .05, .09);
    return [0, 1.9, 2.2, 3.2][lv];
  },
  3: function (k, w, th, lv) {            // ตลาด
    var cs = [['#e2574c', '#fff4e6'], ['#3f9ad8', '#fff4e6'], ['#f0a93a', '#fff4e6'], ['#58b06a', '#fff4e6'], ['#a56bd0', '#fff4e6'], ['#e67fae', '#fff4e6']];
    k.add('cyl14', th.road, 0, 0, 0, 1.95, .04, 1.85);
    var spots = [[-.75, .55, .3], [.75, .55, -.3], [-1.05, -.65, .9], [1.05, -.65, -.9], [0, 1.25, 0], [0, -1.25, PI]], n = lv * 2;
    for (var i = 0; i < n; i++) {
      var s = spots[i], c = cs[i]; k.at(s[0], .03, s[1], s[2], lv === 1 ? 1.1 : .92);
      k.add('box', WOOD, 0, 0, 0, .82, .34, .4);
      for (var p = 0; p < 4; p++) k.add('cyl4', WOOD2, p % 2 ? .4 : -.4, 0, p < 2 ? .26 : -.24, .03, p < 2 ? .78 : .95, .03);
      for (p = 0; p < 5; p++) k.add('box', c[p % 2], -.36 + p * .18, .84, .02, .18, .05, .68, 0, .28);
      for (p = 0; p < 6; p++) k.add('ico0', ['#ff6b4a', '#ffd24a', '#7ec850'][(p + i) % 3], -.28 + (p % 3) * .27, .4, p < 3 ? .08 : -.08, .075);
    }
    k.at(); k.add('box', '#b98552', 1.35, 0, .4, .3, .3, .3, .4).add('box', '#a67445', 1.42, .3, .42, .22, .22, .22, .8).add('cyl8', '#9a6a42', -1.5, 0, .2, .16, .36, .16);
    if (lv === 3) { k.add('box', th.wall, 0, .03, 0, .72, 2.1, .72).add('cone4', th.roof, 0, 2.12, 0, .68, .9, .68, PI / 4); w.add('cyl12', '#fff4cf', 0, 1.7, .36, .22, .04, .22, 0, PI / 2); k.add('box', '#40304a', 0, 1.7, .41, .03, .16, .02); }
    return [0, 1.2, 1.2, 3][lv];
  }
};
var ASSET = {
  orch: function (k, w, th) { for (var i = 0; i < 9; i++) { var x = -1.2 + (i % 3) * 1.2, z = -1.1 + Math.floor(i / 3) * 1.1; k.add('cyl5', '#8a5a3a', x, 0, z, .07, .4, .07).add('ico1', '#6cb84c', x, .68, z, .38, .36, .38); for (var j = 0; j < 4; j++) k.add('ico0', '#ff5a4a', x + Math.cos(j * 1.6) * .32, .62 + (j % 2) * .16, z + Math.sin(j * 1.6) * .32, .07); } for (i = 0; i < 9; i++) k.add('box', '#f2e6cc', -1.9 + i * .475, 0, 1.75, .06, .32, .06); k.add('box', '#f2e6cc', 0, .2, 1.75, 3.9, .05, .04); },
  shop: function (k, w, th) { house(k, w, th, 0, 0, 0, 1.05, 2, '#ffe9c4'); for (var p = 0; p < 5; p++) k.add('box', p % 2 ? '#fff4e6' : '#3f9ad8', -.4 + p * .2, .68, .66, .2, .05, .44, 0, .3); k.add('box', GOLD, .62, 1.1, .5, .05, .3, .3); },
  hotel: function (k, w, th, lv) { var f = 2 + lv; house(k, w, th, 0, 0, 0, 1.25, f, '#ffe3d6'); k.add('box', '#b8452e', 0, .62, .72, .9, .06, .5).add('cyl5', GOLD, -.4, 0, .9, .03, .64, .03).add('cyl5', GOLD, .4, 0, .9, .03, .64, .03); w.add('box', '#ff8fb8', .82, .9, .3, .06, f * .5, .3); },
  toll: function (k, w, th) { house(k, w, th, 1.75, 0, -.5, .7, 1); k.add('cyl5', '#5a5058', .95, 0, 0, .06, .7, .06); for (var i = 0; i < 7; i++) k.add('box', i % 2 ? '#ffffff' : '#e2574c', .7 - i * .3, .58, 0, .3, .08, .08); },
  smith: function (k, w, th) { house(k, w, th, 0, 0, 0, 1, 1, '#cbb7a4'); k.add('frus6', '#6d6470', .55, 0, -.3, .24, 1.7, .24); w.add('box', '#ff7a2a', .1, .2, .5, .34, .3, .06); k.add('box', '#4a4654', -.55, 0, .75, .14, .22, .14).add('box', '#5d5868', -.55, .22, .75, .42, .1, .18); }
};
function scaffold(k, r, h) {
  for (var i = 0; i < 4; i++) k.add('cyl4', '#d2a05c', i % 2 ? r : -r, 0, i < 2 ? r : -r, .05, h, .05);
  for (var y = .6; y < h; y += .8) { k.add('box', '#e0b878', 0, y, r, r * 2.1, .06, .26).add('box', '#e0b878', 0, y, -r, r * 2.1, .06, .26).add('box', '#c9975a', r, y, 0, .06, .06, r * 2).add('box', '#c9975a', -r, y, 0, .06, .06, r * 2); }
  k.add('cyl5', '#c0803a', r + .35, 0, -r, .08, h + 1.1, .08).add('box', '#c0803a', r - .45, h + 1, -r, 2, .1, .1).add('cyl4', '#5a5058', r - 1.2, h + .3, -r, .015, .7, .015).add('box', '#cfc6b8', r - 1.2, h + .06, -r, .3, .26, .3);
}

/* กำแพงแปดเหลี่ยมใหญ่ 18 ด้าน · ช่อง 0 = ประตู (หันหากล้อง +z) */
var WN = 18, WR = 8.4, WALL_H = [0, 1.1, 1.5, 2.1], STAND = [0, .72, 1.5, 2.1];
function segAng(i) { return PI / 2 + i * TAU / WN; }
function wallSeg(k, th, lv) {
  var L = 2 * WR * Math.tan(PI / WN) + .06, i;
  if (lv === 1) { for (i = 0; i < 10; i++) { var x = -L / 2 + (i + .5) * L / 10, h = 1 + (i % 3) * .06; k.add('cyl6', i % 2 ? WOOD : '#a9764b', x, 0, 0, .15, h, .15).add('cone6', '#c99a68', x, h, 0, .15, .2, .15); } k.add('box', WOOD2, 0, .55, .14, L, .09, .07).add('box', '#b98a5a', 0, .66, -.34, L, .06, .5); return; }
  var H = WALL_H[lv], D = lv === 3 ? .74 : .56;
  k.add('box', th.stone, 0, 0, 0, L, H, D).add('box', th.stone, 0, 0, .1, L, .34, D + .1);
  for (i = 0; i < 7; i++) k.add('box', th.wall, -L / 2 + .3 + ((i * 37) % 10) / 10 * (L - .6), .3 + (i % 4) * (H - .6) / 4, D / 2, .36, .16, .05);
  for (i = 0; i < 5; i++) k.add('box', th.stone, -L / 2 + (i + .5) * L / 5, H, D / 2 - .08, L / 8, .3, .16);
  if (lv === 3) k.add('box', th.roof, 0, H - .22, D / 2 + .02, L, .12, .04).add('box', th.roof, 0, H * .32, D / 2 + .09, .56, H * .56, .04).add('ico0', GOLD, 0, H * .62, D / 2 + .1, .11);
}
function gateSeg(k, w, th, lv) {
  var L = 2 * WR * Math.tan(PI / WN), h = [0, 1.7, 2.4, 3.3][lv], c = lv === 1 ? WOOD : th.stone;
  if (lv === 1) k.add('cyl8', WOOD2, -.95, 0, 0, .22, h, .22).add('cyl8', WOOD2, .95, 0, 0, .22, h, .22).add('box', WOOD, 0, h - .3, 0, 2.5, .26, .3).add('gable', th.roof, 0, h, 0, .8, .36, 2.7, PI / 2).add('box', WOOD, -1.32, 0, 0, .4, 1, .2).add('box', WOOD, 1.32, 0, 0, .4, 1, .2);
  else {
    var r = lv === 3 ? .66 : .5;
    tower(k, w, th, -1.22, 0, r, h, lv === 3); tower(k, w, th, 1.22, 0, r, h, lv === 3);
    k.add('box', c, 0, 1.5, 0, 1.9, h - 2 + .35, .7).add('box', th.roof, 0, h - .5, .37, 1.1, .3, .05);
    for (var i = 0; i < 4; i++) k.add('box', c, -.6 + i * .4, h - .15, .26, .22, .26, .16);
  }
}

/* ธงสะบัด: พื้นสีประจำฝ่าย + ตราทหารประจำเมือง */
function makeFlag(color, art, w, h) {
  var cv = document.createElement('canvas'); cv.width = 192; cv.height = 128;
  var g = cv.getContext('2d'), tx = new T.CanvasTexture(cv);
  tx.colorSpace = T.SRGBColorSpace;
  function paint(img) {
    g.fillStyle = color; g.fillRect(0, 0, 192, 128);
    g.strokeStyle = '#ffd76a'; g.lineWidth = 9; g.strokeRect(4, 4, 184, 120);
    g.save(); g.beginPath(); g.arc(96, 64, 46, 0, TAU); g.fillStyle = '#fff6dc'; g.fill(); g.clip();
    if (img) g.drawImage(img, 50, 18, 92, 92);
    else { g.fillStyle = color; g.beginPath(); for (var i = 0; i < 10; i++) { var r = i % 2 ? 15 : 36, a = -PI / 2 + i * PI / 5; g.lineTo(96 + Math.cos(a) * r, 64 + Math.sin(a) * r); } g.fill(); }
    g.restore(); tx.needsUpdate = true;
  }
  paint(null);
  if (art) { var im = new Image(); im.onload = function () { try { paint(im); } catch (e) { paint(null); } }; im.src = art; }
  var geo = new T.PlaneGeometry(w, h, 10, 2); geo.translate(w / 2, 0, 0);
  var m = new T.Mesh(geo, new T.MeshStandardMaterial({ map: tx, side: T.DoubleSide, roughness: .8 }));
  m.castShadow = true;
  var base = geo.attributes.position.array.slice(), ph = Math.random() * 6;
  m.wave = function (t) {
    var p = geo.attributes.position;
    for (var i = 0; i < p.count; i++) { var x = base[i * 3], q = x / w; p.array[i * 3 + 2] = Math.sin(t * 5 + ph - q * 5) * .16 * q * w; p.array[i * 3 + 1] = base[i * 3 + 1] + Math.sin(t * 3.3 + ph - q * 3) * .05 * q * w; }
    p.needsUpdate = true;
  };
  return m;
}

/* ═══════════ 5. ทหาร/ชาวเมือง (InstancedMesh) ═══════════ */
var FOLK = {};
function folkGeo(kind, main, trim) {
  var key = kind + main + trim; if (FOLK[key]) return FOLK[key];
  var k = new Kit();
  k.add('box', '#4a4152', -.055, 0, 0, .07, .16, .08).add('box', '#4a4152', .055, 0, 0, .07, .16, .08);
  k.add('frus7', main, 0, .13, 0, .15, .26, .12).add('ico1', '#ffd9b8', 0, .47, 0, .115);
  if (kind === 'citizen') k.add('dome7', trim, 0, .49, -.01, .125, .11, .125);
  else {
    k.add('dome7', trim, 0, .49, 0, .135, .13, .135).add('box', GOLD, 0, .6, 0, .03, .09, .12).add('box', trim, 0, .32, 0, .3, .06, .16);
    k.add('box', '#ffd9b8', .17, .24, .06, .06, .06, .12).add('box', '#ffd9b8', -.17, .24, .06, .06, .06, .12);
    if (kind === 'bow') k.add('torus10', WOOD2, -.18, .3, .14, .15, .2, .12, PI / 2);
    else { k.add('cyl5', WOOD, .2, .02, .12, .016, .78, .016).add('cone4', '#e6edf5', .2, .8, .12, .04, .13, .04); k.add('cyl8', trim, -.18, .29, .14, .13, .035, .13, 0, PI / 2).add('ico0', GOLD, -.18, .29, .18, .04); }
  }
  return FOLK[key] = k.geo();
}
function Army(geo, max) {
  this.im = new T.InstancedMesh(geo, MAT, max);
  this.im.castShadow = true; this.im.frustumCulled = false; this.max = max; this.u = [];
  for (var i = 0; i < max; i++) this.im.setMatrixAt(i, ZERO);
}
Army.prototype.put = function (x, y, z, ry, s) {
  if (this.u.length >= this.max) return null;
  var u = { x: x, y: y, z: z, tx: x, tz: z, ty: y, ry: ry || 0, face: ry || 0, v: 1.6, st: 'idle', t: 0, ph: Math.random() * 6, s: s || 1, kx: 0, kz: 0, vy: 0 };
  this.u.push(u); return u;
};
Army.prototype.go = function (u, x, z, v) { u.tx = x; u.tz = z; if (v) u.v = v; u.st = 'walk'; };
Army.prototype.kill = function (u, dx, dz, pow) { if (u.st === 'fall') return false; u.st = 'fall'; u.t = 0; u.kx = dx; u.kz = dz; u.vy = pow || 0; return true; };
Army.prototype.alive = function () { return this.u.filter(function (u) { return u.st !== 'fall'; }); };
Army.prototype.update = function (dt, t) {
  for (var i = 0; i < this.u.length; i++) {
    var u = this.u[i], bob = 0, lean = 0, s = u.s; u.t += dt;
    if (u.st === 'walk') {
      var dx = u.tx - u.x, dz = u.tz - u.z, d = Math.hypot(dx, dz), step = u.v * dt;
      if (d <= step) { u.x = u.tx; u.z = u.tz; u.st = 'idle'; if (u.done) { var fn = u.done; u.done = null; fn(u); } }
      else { u.x += dx / d * step; u.z += dz / d * step; u.ry = Math.atan2(dx, dz); }
      if (u.y !== u.ty) u.y = u.ty;
      bob = Math.abs(Math.sin(t * 9 + u.ph)) * .07; lean = .1;
    } else if (u.st === 'cheer') { bob = Math.abs(Math.sin(t * 7 + u.ph)) * .22; }
    else if (u.st === 'fight') { bob = Math.abs(Math.sin(t * 8 + u.ph)) * .05; lean = Math.sin(t * 8 + u.ph) * .28; }
    else if (u.st === 'fall') {
      u.x += u.kx * dt * Math.max(0, 1 - u.t); u.z += u.kz * dt * Math.max(0, 1 - u.t);
      if (u.vy || u.y > 0) { u.vy -= 9 * dt; u.y = Math.max(0, u.y + u.vy * dt); if (!u.y) u.vy = 0; }
      lean = -Math.min(1, u.t * 3) * 1.5; s *= 1 - smooth(2.2, 2.9, u.t);
    }
    if (s <= 0.001) { this.im.setMatrixAt(i, ZERO); continue; }
    _ie.set(lean, u.ry, 0, 'YXZ');
    this.im.setMatrixAt(i, _im.compose(_ip.set(u.x, u.y + bob, u.z), _iq.setFromEuler(_ie), _is.setScalar(s)));
  }
  _ie.order = 'XYZ';
  this.im.count = Math.max(1, this.u.length);
  this.im.instanceMatrix.needsUpdate = true;
};

/* ═══════════ 6. โลกของเมือง: ท้องฟ้า พื้น แสง ═══════════ */
function World(ch, hour, seed) {
  var th = this.th = THEMES[ch] || THEMES[0], self = this, r = seeded(seed || ch + 7);
  this.ch = ch; this.r = r; this.t = 0; this.shake = 0;
  var night = this.night = 1 - smooth(5.2, 7, hour) * (1 - smooth(17.4, 19.2, hour));
  var dusk = Math.max(0, 1 - Math.abs(hour - 18) / 1.3, 1 - Math.abs(hour - 6.2) / 1.1);
  var sc = this.scene = new T.Scene();
  var top = hex(th.sky[0]).lerp(hex('#070b26'), night * .82), bot = hex(th.sky[1]).lerp(hex('#27305e'), night * .84).lerp(hex('#ffab6b'), dusk * .45);
  this.sky = new T.Mesh(new T.SphereGeometry(120, 24, 16), new T.ShaderMaterial({
    side: T.BackSide, depthWrite: false, uniforms: { a: { value: top }, b: { value: bot }, n: { value: night } },
    vertexShader: 'varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'varying vec3 v;uniform vec3 a,b;uniform float n;float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}void main(){float q=smoothstep(-.02,.55,v.y);vec3 c=mix(b,a,q);vec3 g=floor(v*70.);float s=step(.9965,h(g))*smoothstep(.05,.3,v.y);c+=s*n*(.5+.5*h(g+3.));gl_FragColor=vec4(c,1.);\n#include <colorspace_fragment>\n}'
  }));
  this.sky.renderOrder = -10; sc.add(this.sky);
  sc.fog = new T.Fog(bot.clone(), 34, 92);
  sc.add(new T.HemisphereLight(top.clone().lerp(hex('#ffffff'), .55), hex(th.g).multiplyScalar(.7), lerp(1.55, .95, night)));
  var sun = this.sun = new T.DirectionalLight(hex('#fff1d6').lerp(hex('#9db8ff'), night).lerp(hex('#ffb27a'), dusk * .6), lerp(2.5, 1.0, night));
  sun.position.set(-13, 21, 13); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0006; sun.shadow.normalBias = .03;
  var c = sun.shadow.camera; c.left = -21; c.right = 21; c.top = 21; c.bottom = -21; c.near = 1; c.far = 64;
  sc.add(sun);
  MAT_WIN.color.setScalar(lerp(.92, 1.75, night));
  this.glow = new Parts(700, true); this.puff = new Parts(500, false); this.deb = new Debris(160);
  sc.add(this.glow.obj, this.puff.obj, this.deb.im);

  // พื้น: เรียบในเขตเมือง เป็นเนินไกลออกไป
  var gg = new T.CircleGeometry(100, 72, 0, TAU), rings = 34, seg = 72, p = [], col = [], a1 = hex(th.g), a2 = hex(th.g2), tmp = new T.Color();
  gg.dispose();
  function H(x, z) { var d = Math.hypot(x, z), far = smooth(20, 46, d) * (z > 0 && Math.abs(x) < 13 ? smooth(30, 60, z) : 1); return far * (2.2 * Math.sin(x * .13 + 1.3) * Math.cos(z * .11) + 1.6 * Math.sin(x * .05 + z * .07 + ch) + 1.7) - .001; }
  this.H = H;
  function vert(i, j) { var rad = Math.pow(i / rings, 1.7) * 100, a = j / seg * TAU, x = Math.cos(a) * rad, z = Math.sin(a) * rad; return [x, H(x, z), z]; }
  for (var i = 0; i < rings; i++) for (var j = 0; j < seg; j++) {
    var A = vert(i, j), B = vert(i + 1, j), C = vert(i + 1, j + 1), D = vert(i, j + 1);
    [[A, C, B], [A, D, C]].forEach(function (tr) {
      tmp.copy(a1).lerp(a2, r() * .55 + .1);
      tr.forEach(function (v) { p.push(v[0], v[1], v[2]); col.push(tmp.r, tmp.g, tmp.b); });
    });
  }
  var geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(p, 3)); geo.setAttribute('color', new T.Float32BufferAttribute(col, 3)); geo.computeVertexNormals();
  var ground = new T.Mesh(geo, MAT); ground.receiveShadow = true; sc.add(ground);

  // ถนน + ของประดับรอบเมือง + ภูเขาไกล
  var k = new Kit(), w = new Kit();
  function road(x0, z0, x1, z1, wd) { var dx = x1 - x0, dz = z1 - z0; k.add('box', th.road, (x0 + x1) / 2, -.03, (z0 + z1) / 2, wd, .05, Math.hypot(dx, dz) + wd * .5, Math.atan2(dx, dz)); }
  road(0, 2, 0, 44, 1.7); road(-4, 1.4, 4, 1.4, .8); road(-2.3, 1.4, -3.4, -3.4, .7); road(2.3, 1.4, 3.4, -3.4, .7);
  k.add('cyl20', th.road, 0, -.03, 1.9, 1.75, .06, 1.75);
  for (i = 0; i < 26; i++) { var an = i / 26 * TAU + r() * .1, rr = 62 + r() * 16, hh = 9 + r() * 15; if (Math.sin(an) > .55) hh *= .35; k.add('cone5', i % 2 ? th.stone : th.g, Math.cos(an) * rr, -1, Math.sin(an) * rr, 8 + r() * 7, hh, 8 + r() * 7, r() * 6); }
  for (i = 0; i < 175; i++) {
    var x = 0, z = 0, ok = false;
    for (var tr = 0; tr < 12 && !ok; tr++) { an = r() * TAU; rr = 10.6 + Math.pow(r(), 1.3) * 34; x = Math.cos(an) * rr; z = Math.sin(an) * rr; ok = !(z > 5 && Math.abs(x) < 14 && z < 34) && !(Math.abs(x) > 10 && Math.abs(x) < 16.4 && z > -2.4 && z < 9); }
    if (!ok) continue;
    var ry = r() * 6, s = .8 + r() * .8 + rr * .012, y = H(x, z) - .03;
    k.at(x, y, z, ry, s); w.at(x, y, z, ry, s);
    PROPS[th.prop[Math.floor(r() * th.prop.length)]](k, w, th, r);
  }
  k.at(); w.at();
  for (i = 0; i < 160; i++) { an = r() * TAU; rr = 9.6 + r() * 20; k.add('cone4', th.g2, Math.cos(an) * rr, H(Math.cos(an) * rr, Math.sin(an) * rr), Math.sin(an) * rr, .05, .16 + r() * .14, .05, r() * 3); }
  sc.add(k.mesh(), w.mesh(MAT_WIN));

  // เมฆลอย + นก
  this.clouds = [];
  for (i = 0; i < 9; i++) {
    var ck = new Kit(), cw = night > .5 ? '#6d78a8' : '#ffffff';
    for (j = 0; j < 5; j++) ck.add('ico1', cw, (j - 2) * 1.3 + r(), r() * .5, r(), 1.3 + r() * .7, .7 + r() * .4, 1);
    var cm = ck.mesh(new T.MeshStandardMaterial({ vertexColors: true, roughness: 1, transparent: true, opacity: .9, emissive: cw, emissiveIntensity: .42 })); cm.castShadow = false;
    cm.position.set(rnd(-48, 48), 13 + r() * 9, -14 - r() * 34); sc.add(cm); this.clouds.push(cm);
  }
  this.birds = [];
  if (night < .6) for (i = 0; i < 6; i++) {
    var bg = new T.BufferGeometry(); bg.setAttribute('position', new T.Float32BufferAttribute([-.5, .12, 0, 0, 0, .13, 0, 0, -.13, .5, .12, 0, 0, 0, -.13, 0, 0, .13], 3));
    var bm = new T.Mesh(bg, new T.MeshBasicMaterial({ color: 0xffffff, side: T.DoubleSide })); bm.ph = i * .5; sc.add(bm); this.birds.push(bm);
  }
}
World.prototype.boom = function (x, y, z, pow, stone) {
  for (var i = 0; i < 14 * pow; i++) this.glow.put({ x: x, y: y, z: z, vx: rnd(-2.6, 2.6) * pow, vy: rnd(.4, 4) * pow, vz: rnd(-2.6, 2.6) * pow, g: 3, d: 1.5, life: rnd(.35, .8), s0: rnd(.5, 1.1) * pow, s1: .1, c: i % 3 ? '#ff8a2a' : '#ffe08a', op: .85 });
  this.glow.put({ x: x, y: y, z: z, life: .28, s0: 1.2 * pow, s1: 5 * pow, c: '#fff0c0' });
  for (i = 0; i < 9 * pow; i++) this.puff.put({ x: x + rnd(-.4, .4), y: y, z: z + rnd(-.4, .4), vx: rnd(-1, 1) * pow, vy: rnd(.5, 1.7), vz: rnd(-1, 1) * pow, d: .8, life: rnd(1, 2.1), s0: .6 * pow, s1: 2 * pow, c: i % 2 ? '#8d817a' : '#5f5757', op: .5 });
  for (i = 0; i < 9 * pow; i++) this.deb.put(x, y, z, .24, i % 2 ? (stone || this.th.stone) : '#6a5a52', pow * .85);
  this.shake = Math.max(this.shake, .22 * pow);
};
World.prototype.smoke = function (x, y, z, dark) { this.puff.put({ x: x + rnd(-.1, .1), y: y, z: z + rnd(-.1, .1), vx: rnd(.1, .35), vy: rnd(.45, .8), vz: rnd(-.08, .08), life: rnd(1.8, 3), s0: .22, s1: dark ? 1.5 : .95, c: dark ? '#4b4346' : '#f0ece6', op: dark ? .5 : .32 }); };
World.prototype.fire = function (x, y, z, s) { this.glow.put({ x: x + rnd(-.25, .25) * s, y: y, z: z + rnd(-.25, .25) * s, vy: rnd(.7, 1.6), life: rnd(.4, .8), s0: .75 * s, s1: .1, c: Math.random() < .5 ? '#ff6a1a' : '#ffb84a', op: .7 }); };
World.prototype.firework = function (x, y, z) {
  var cs = this.night > .5 ? ['#ffd24a', '#ff6fae', '#6fd6ff', '#9dff8a', '#c79bff'] : ['#ff9d00', '#f0307c', '#0a84e8', '#23b04a', '#8a3ff0'], P = this.night > .5 ? this.glow : this.puff, c = cs[Math.floor(Math.random() * 5)];
  for (var i = 0; i < 44; i++) { var a = rnd(0, TAU), e = Math.acos(rnd(-1, 1)), v = rnd(2.7, 3.5); P.put({ x: x, y: y, z: z, vx: Math.cos(a) * Math.sin(e) * v, vy: Math.cos(e) * v, vz: Math.sin(a) * Math.sin(e) * v, g: 1.3, d: .7, life: rnd(.9, 1.5), s0: .42, s1: .16, c: i % 5 ? c : '#fff2b0' }); }
  this.glow.put({ x: x, y: y, z: z, life: .3, s0: 1, s1: 5, c: c, op: .8 });
};
World.prototype.tick = function (dt) {
  var t = this.t += dt, i;
  for (i = 0; i < this.clouds.length; i++) { var c = this.clouds[i]; c.position.x += dt * .5; if (c.position.x > 52) c.position.x = -52; }
  for (i = 0; i < this.birds.length; i++) { var b = this.birds[i], a = t * .28 + b.ph; b.position.set(Math.cos(a) * 13, 9 + Math.sin(t + b.ph * 4), Math.sin(a) * 11 - 3); b.rotation.y = -a + PI; b.scale.y = Math.sin(t * 11 + b.ph * 3) * 2.4; }
  this.shake = Math.max(0, this.shake - dt * .75);
  this.glow.update(dt); this.puff.update(dt); this.deb.update(dt);
};
function disposeTree(o) {
  o.traverse(function (n) {
    if (n.geometry && !n.isInstancedMesh) n.geometry.dispose();
    if (n.isInstancedMesh) n.dispose();
    if (n.material && n.material !== MAT && n.material !== MAT_WIN && n.material !== MAT_BAD) { if (n.material.map) n.material.map.dispose(); n.material.dispose(); }
    if (n.shadow && n.shadow.map) n.shadow.map.dispose();
  });
}

/* ═══════════ 7. เมือง ═══════════
   st = { ch, lv:[กำแพง,ค่าย,คลัง,ตลาด], hp:[%×4], build:[กำลังก่อสร้าง×4], assets:[[ชนิด,ระดับ]], farms, mine,
          troops, cap, raid:0/1/2, dis:-1..2, hour, cv, flag, flagArt, foeArt } */
var SPOT = { 1: [-4.75, 1.15], 2: [-4.3, -3.75], 3: [4.75, 1.15] };
var ASPOT = { orch: [-13, 4.2, .2], shop: [2.55, 4.95, -.5], hotel: [4.35, -3.75, -.6], toll: [0, 11.4, 0], smith: [-2.6, 5, .5] };
function City(world, st) {
  var self = this, th = world.th, root = this.root = new T.Group(), r = seeded(st.ch * 31 + 5);
  this.w = world; this.st = st; this.picks = []; this.flags = []; this.smokes = []; this.fires = []; this.grow = []; this.segs = []; this.broken = {}; this.spin = [];
  world.scene.add(root);
  var total = st.lv[0] + st.lv[1] + st.lv[2] + st.lv[3], tier = this.tier = total >= 10 ? 3 : total >= 7 ? 2 : 1;

  function build(id, x, z, ry, make, radius, name) {
    var g = new T.Group(), k = new Kit(), w = new Kit(), hp = id > 0 ? st.hp[id] : 100;
    var h = make(k, w) || 1.5;
    g.add(k.mesh(hp < 50 ? MAT_BAD : MAT)); if (w.p.length) g.add(w.mesh(MAT_WIN));
    g.position.set(x, 0, z); g.rotation.y = ry || 0;
    if (hp <= 0) { g.scale.set(1.05, .5, 1.05); g.rotation.z = .07; }
    root.add(g);
    if (hp < 50) self.smokes.push({ x: x, y: h * (hp <= 0 ? .5 : .8), z: z, dark: 1, n: 0 });
    if (hp < 25) self.fires.push({ x: x, y: h * .35, z: z, s: 1 });
    if (id >= 0 && st.build && st.build[id]) { var sk = new Kit(); scaffold(sk, radius * .8, h + .4); var sm = sk.mesh(); sm.position.set(x, 0, z); root.add(sm); self.work = self.work || []; self.work.push([x, h, z, radius]); }
    if (name !== undefined) self.picks.push({ id: name, x: x, y: h, z: z, box: new T.Box3(new T.Vector3(x - radius, 0, z - radius), new T.Vector3(x + radius, h + .4, z + radius)) });
    return self['b' + name] = { g: g, h: h, x: x, z: z };
  }
  // ปราสาทกลางเมือง โตตามระดับรวมของสิ่งก่อสร้างทั้งสี่
  var keep = build(-1, 0, -2.5, 0, function (k, w) { var h = castle(k, w, th, tier); flagPole(k, 0, h - .3, tier === 1 ? 0 : -.1, 1.7); return h; }, 2, 'keep');
  this.keepFlag = [0, keep.h + 1.0, -2.5 - (tier === 1 ? 0 : .1)];
  this.setFlag(st.flag || '#3f6fd8', st.flagArt);
  [1, 2, 3].forEach(function (i) { build(i, SPOT[i][0], SPOT[i][1], [0, .5, .45, -.5][i], function (k, w) { return BUILD[i](k, w, th, st.lv[i]); }, 1.75, i); });
  (st.assets || []).forEach(function (a) { var p = ASPOT[a[0]]; if (p) build(-1, p[0], p[1], p[2], function (k, w) { ASSET[a[0]](k, w, th, a[1] || 1); return a[0] === 'hotel' ? 2.6 + a[1] * .7 : 1.9; }, a[0] === 'orch' ? 2 : 1, 'a:' + a[0]); if (a[0] === 'smith') self.smokes.push({ x: -2.2, y: 1.8, z: 4.6, n: 0 }); });

  // บ้านเรือน: จำนวนโตตามระดับรวม
  var hk = new Kit(), hw = new Kit(), want = Math.min(15, 3 + Math.round((total - 4) * 1.5));
  for (var i = 0, n = 0; i < 17 && n < want; i++) {
    var idx = [9, 6, 12, 7, 11, 8, 10, 4, 14, 5, 13, 3, 15, 2, 16, 9, 9][i], a = segAng(idx) + PI / WN * (i > 14 ? 1 : 0), R = 7.05;
    if (i > 14) break;
    var x = Math.cos(a) * R, z = Math.sin(a) * R;
    house(hk, hw, th, x, z, Math.atan2(-x, -z), .74, tier > 1 && n % 3 === 0 ? 2 : 1, n % 2 ? th.wall : '#ffe6cf');
    if (n % 2 === 0) this.smokes.push({ x: x, y: 1.5, z: z, n: 0 });
    n++;
  }
  this.houses = n;
  if (hk.p.length) root.add(hk.mesh(), hw.mesh(MAT_WIN));
  // น้ำพุ
  var fk = new Kit(); fk.add('cyl12', th.stone, 0, 0, 1.9, .82, .26, .82).add('cyl12', '#6fd0f0', 0, .2, 1.9, .7, .08, .7).add('cyl8', th.stone, 0, 0, 1.9, .14, .8, .14).add('cyl10', th.stone, 0, .74, 1.9, .36, .08, .36);
  if (tier > 1) fk.add('ico1', GOLD, 0, .98, 1.9, .16);
  root.add(fk.mesh());

  // กำแพง
  for (i = 0; i < WN; i++) {
    var g = new T.Group(), k = new Kit(), w = new Kit(), an = segAng(i);
    if (i === 0) gateSeg(k, w, th, st.lv[0]); else wallSeg(k, th, st.lv[0]);
    g.add(k.mesh(st.hp[0] < 50 ? MAT_BAD : MAT)); if (w.p.length) g.add(w.mesh(MAT_WIN));
    g.position.set(Math.cos(an) * WR, 0, Math.sin(an) * WR); g.rotation.y = PI / 2 - an;
    root.add(g); this.segs.push(g);
  }
  var tk = new Kit(), tw = new Kit(), every = st.lv[0] === 3 ? 2 : 3;
  for (i = 1; i < WN - 1; i += every) { a = segAng(i) + PI / WN; R = WR / Math.cos(PI / WN); if (st.lv[0] === 1) { tk.add('cyl6', WOOD2, Math.cos(a) * R, 0, Math.sin(a) * R, .24, 1.5, .24); } else tower(tk, tw, th, Math.cos(a) * R, Math.sin(a) * R, st.lv[0] === 3 ? .62 : .5, WALL_H[st.lv[0]] + (st.lv[0] === 3 ? .9 : .4), st.lv[0] === 3); }
  root.add(tk.mesh()); if (tw.p.length) root.add(tw.mesh(MAT_WIN));
  this.picks.push({ id: 0, x: 0, y: [0, 2, 2.8, 4.6][st.lv[0]], z: WR, box: new T.Box3(new T.Vector3(-2.4, 0, WR - .8), new T.Vector3(2.4, [0, 2, 2.8, 4][st.lv[0]], WR + .8)) });
  if (st.build && st.build[0]) { var s0 = new Kit(); [3, 15].forEach(function (q) { var an2 = segAng(q); s0.at(Math.cos(an2) * WR, 0, Math.sin(an2) * WR, PI / 2 - an2); scaffold(s0, .9, 2.4); }); root.add(s0.mesh()); this.work = this.work || []; this.work.push([Math.cos(segAng(3)) * WR, 2.2, Math.sin(segAng(3)) * WR, 1]); }
  // บานประตู
  this.doors = [-1, 1].map(function (s) { var g = new T.Group(), k = new Kit(); k.add('box', WOOD, -s * .36, 0, 0, .72, 1.42, .12); k.add('box', '#5a5058', -s * .36, .3, .07, .7, .08, .03).add('box', '#5a5058', -s * .36, 1, .07, .7, .08, .03).add('ico0', GOLD, -s * .62, .7, .1, .06); g.add(k.mesh()); g.position.set(s * .72, 0, WR + .05); g.rotation.y = s * (st.raid === 2 || st.siege ? 0 : -1.9); root.add(g); return g; });
  // กำแพงชำรุด: พังตามความเสียหาย
  var bad = Math.floor((100 - st.hp[0]) / 100 * 11), order = [4, 14, 7, 11, 2, 16, 9, 5, 13, 1, 17];
  for (i = 0; i < bad; i++) this.breakSeg(order[i], true);

  // นา + กังหันลม + เหมือง
  if (st.farms) {
    var kk = new Kit(), nF = Math.min(4, st.farms);
    for (i = 0; i < nF; i++) { var fx = 11.9 + (i % 2) * 2.7, fz = 1 + Math.floor(i / 2) * 3.3; kk.add('box', '#9a7146', fx, -.02, fz, 2.4, .06, 2.9); for (var q = 0; q < 42; q++) kk.add('cone4', q % 4 ? '#f0c84a' : '#e0b038', fx - 1 + (q % 6) * .4, .03, fz - 1.2 + Math.floor(q / 6) * .4, .09, .4 + (q % 3) * .06, .09); }
    kk.add('frus8', th.wall, 16, 0, -.8, .75, 2.4, .75).add('cone8', th.roof, 16, 2.4, -.8, .7, .8, .7);
    root.add(kk.mesh());
    var bl = new Kit(); for (i = 0; i < 4; i++) bl.add('box', '#fff6e2', 0, 0, 0, .3, 1.5, .05, 0, 0, i * PI / 2); var bm = bl.mesh(); bm.position.set(16, 2.4, .05); root.add(bm); this.spin.push(bm);
  }
  if (st.mine) { var mk = new Kit(), mw = new Kit(); mk.add('ico0', th.stone, -13, .7, -2.6, 1.9, 1.7, 1.5).add('box', WOOD2, -12.5, 0, -1.15, .16, 1, .3).add('box', WOOD2, -13.5, 0, -1.15, .16, 1, .3).add('box', WOOD2, -13, 1, -1.15, 1.3, .16, .3).add('box', '#241c2c', -13, 0, -1.2, .86, 1, .2); mw.add('cone5', '#8fe0ff', -12, .1, -.9, .13, .5, .13, 0, .2).add('cone5', '#c79bff', -14, .1, -.8, .15, .6, .15, 0, 0, .3); root.add(mk.mesh(), mw.mesh(MAT_WIN)); }

  if (st.siege) return;
  // ชาวเมืองเดินตามถนน
  var nodes = [[0, 7.2], [0, 3.5], [-2.2, 1.5], [2.2, 1.5], [-2.7, -1], [2.7, -1], [-2.7, -5.2], [2.7, -5.2], [0, -5.6], [0, 13], [-3.4, 2.9], [3.4, 2.9], [0, 22]];
  var link = [[1, 9], [0, 2, 3, 10, 11], [1, 4, 10], [1, 5, 11], [2, 6], [3, 7], [4, 8], [5, 8], [6, 7], [0, 12], [1, 2], [1, 3], [9]];
  this.folk = [['#e2705c', '#6b4530'], ['#4f9fd0', '#e8c25a'], ['#7ab85a', '#8a5a3a']].map(function (c, gi) {
    var A = new Army(folkGeo('citizen', c[0], c[1]), 14), cnt = Math.round((st.dis >= 0 && st.dis !== 2 ? 2 : 3) + total * .55);
    function next(u) { var o = link[u.at], to = o[Math.floor(Math.random() * o.length)]; if (st.raid && to === 9) to = o[0]; u.at = to; A.go(u, nodes[to][0] + rnd(-.45, .45), nodes[to][1] + rnd(-.45, .45), rnd(.5, .95)); u.done = next; }
    for (var i = 0; i < Math.min(14, cnt); i++) { var at = (i * 5 + gi * 3) % 9, u = A.put(nodes[at][0] + rnd(-.4, .4), 0, nodes[at][1] + rnd(-.4, .4), 0, rnd(.88, 1.08)); u.at = at; next(u); }
    root.add(A.im); return A;
  });
  // ทหารฝึกหน้าค่าย + ยามบนกำแพง
  if (st.troops > 0) {
    var S = this.guard = new Army(folkGeo('spear', st.flag || '#3f6fd8', '#c9d4e6'), 40), m = clamp(Math.ceil(st.troops / Math.max(1, st.cap) * 16), 2, 16), bx = SPOT[1][0], bz = SPOT[1][1];
    for (i = 0; i < m; i++) { var u = S.put(bx + 1.15 + (i % 4) * .4, 0, bz + 1.55 + Math.floor(i / 4) * .42, 0); u.st = 'fight'; u.ph = Math.floor(i / 4) * .2; }
    [1, 2, 16, 17, 4, 14].slice(0, clamp(Math.ceil(m / 2.4), 1, 6)).forEach(function (q) { if (self.broken[q]) return; var a = segAng(q); S.put(Math.cos(a) * (WR - .05), STAND[st.lv[0]], Math.sin(a) * (WR - .05), PI / 2 - a); });
    root.add(S.im);
  }
  // ศัตรู: 1 = เห็นกองไฟไกล ๆ · 2 = ตั้งทัพหน้าประตู
  if (st.raid) {
    var E = this.foe = new Army(folkGeo('spear', '#a5303a', '#3a3340'), 60), ez = st.raid === 2 ? 14.5 : 27, ek = new Kit();
    for (i = 0; i < 48; i++) E.put((i % 12 - 5.5) * .72 + rnd(-.1, .1), 0, ez + Math.floor(i / 12) * .72, PI, 1.02);
    [-5.6, -2, 2.4, 5.8].forEach(function (x, i) { ek.at(x, 0, ez + 4.2 + (i % 2), i); ek.add('gable', i % 2 ? '#7a2a34' : '#5a2430', 0, 0, 0, 1.5, 1.2, 1.7); }); ek.at();
    [-3.6, 4.2].forEach(function (x) { ek.add('cyl5', WOOD2, x, 0, ez - .7, .04, 2.2, .04); var f = makeFlag('#a5303a', st.foeArt, 1.2, .8); f.position.set(x, 1.8, ez - .7); root.add(f); self.flags.push(f); self.fires.push({ x: x + 1, y: .2, z: ez + 3.4, s: .8 }); });
    root.add(E.im, ek.mesh());
  }
  if (st.cv) { var cg = this.cart = new T.Group(), ck = new Kit(); ck.add('box', WOOD, 0, .24, 0, .62, .28, 1).add('cyl10', '#fff2d8', 0, .62, -.5, .36, 1, .34, 0, PI / 2); [-.36, .36].forEach(function (x) { [-.3, .3].forEach(function (z) { ck.add('cyl10', WOOD2, x - .03, .2, z, .2, .07, .2, 0, 0, PI / 2); }); }); ck.add('box', '#8a5a3a', 0, .3, 1.05, .24, .26, .56).add('box', '#8a5a3a', 0, .5, 1.36, .16, .26, .2).add('box', '#5a3a28', 0, 0, 1.05, .2, .3, .4); cg.add(ck.mesh()); root.add(cg); }
}
City.prototype.setFlag = function (color, art) {
  if (this.kf) { this.root.remove(this.kf); this.flags.splice(this.flags.indexOf(this.kf), 1); disposeTree(this.kf); }
  var f = this.kf = makeFlag(color, art, 1.5, 1);
  f.position.set(this.keepFlag[0], this.keepFlag[1], this.keepFlag[2]);
  this.root.add(f); this.flags.push(f);
};
City.prototype.breakSeg = function (i, quiet) {
  if (this.broken[i] || !this.segs[i]) return;
  this.broken[i] = 1;
  var g = this.segs[i], k = new Kit(), c = this.st.lv[0] === 1 ? WOOD : this.w.th.stone;
  while (g.children.length) { var o = g.children[0]; g.remove(o); o.geometry.dispose(); }
  for (var n = 0; n < 13; n++) k.add('box', n % 3 ? c : '#7d736c', rnd(-1.3, 1.3), 0, rnd(-.6, .7), rnd(.25, .6), rnd(.15, .5), rnd(.25, .5), rnd(0, 3), rnd(-.3, .3));
  if (i) k.add('box', c, -1.25, 0, 0, .5, WALL_H[this.st.lv[0]] * .8, .5).add('box', c, 1.25, 0, 0, .5, WALL_H[this.st.lv[0]] * .55, .5);
  else k.add('box', c, -1.3, 0, 0, .7, 1.5, .7).add('box', c, 1.3, 0, 0, .7, 1.1, .7);
  g.add(k.mesh());
  if (!quiet) for (n = 0; n < 3; n++) this.w.boom(g.position.x + rnd(-1, 1), .8, g.position.z, 1.1);
};
/* สิ่งก่อสร้างที่เพิ่งอัปเกรด: ผุดขึ้นจากพื้นพร้อมฝุ่นและประกายทอง */
City.prototype.rise = function (id, wait) {
  var list = id === 0 ? this.segs.map(function (g, i) { return { g: g, x: g.position.x, z: g.position.z, h: 1.5, w: wait + Math.min(i, WN - i) * .07 }; }) : [this['b' + id]].filter(Boolean).map(function (b) { return { g: b.g, x: b.x, z: b.z, h: b.h, w: wait }; });
  var self = this; list.forEach(function (o) { o.t = -o.w; o.sy = o.g.scale.y; o.g.scale.y = .001; self.grow.push(o); });
};
City.prototype.update = function (dt) {
  var w = this.w, t = w.t, i, self = this;
  this.flags.forEach(function (f) { f.wave(t); });
  this.spin.forEach(function (m) { m.rotation.z += dt * .9; });
  if (this.folk) this.folk.forEach(function (A) { A.update(dt, t); });
  if (this.guard) this.guard.update(dt, t);
  if (this.foe) this.foe.update(dt, t);
  for (i = this.grow.length - 1; i >= 0; i--) {
    var o = this.grow[i], was = o.t; o.t += dt;
    if (o.t < 0) continue;
    o.g.scale.y = Math.max(.001, o.sy * backOut(o.t / .9));
    if (was < 0) for (var n = 0; n < 12; n++) w.puff.put({ x: o.x + rnd(-1.3, 1.3), y: .1, z: o.z + rnd(-1.3, 1.3), vx: rnd(-1, 1), vy: rnd(.2, .8), vz: rnd(-1, 1), d: 1, life: rnd(.8, 1.5), s0: .5, s1: 1.7, c: '#e6d8bf', op: .6 });
    if (o.t < 1.2 && Math.random() < .5) w.glow.put({ x: o.x + rnd(-1.4, 1.4), y: rnd(.2, o.h + .6), z: o.z + rnd(-1.4, 1.4), vy: rnd(.6, 1.6), life: rnd(.6, 1.1), s0: .34, s1: .05, c: '#ffe08a' });
    if (o.t > .9) { o.g.scale.y = o.sy; if (o.t > 1.2) this.grow.splice(i, 1); }
  }
  this.smokes.forEach(function (s) { s.n -= dt; if (s.n <= 0) { s.n = s.dark ? rnd(.14, .3) : rnd(.5, 1.1); w.smoke(s.x, s.y, s.z, s.dark); } });
  this.fires.forEach(function (f) { if (Math.random() < dt * 22) w.fire(f.x, f.y, f.z, f.s); });
  if (Math.random() < dt * 26) w.glow.put({ x: rnd(-.1, .1), y: .86, z: 1.9 + rnd(-.1, .1), vx: rnd(-.6, .6), vy: rnd(1.3, 2), vz: rnd(-.6, .6), g: 5, life: .7, s0: .13, s1: .08, c: '#aee9ff', op: .8 });
  if (!this.st.siege && Math.random() < dt * 5) { var f = this.st.lv[1] >= 1 ? SPOT[1] : [0, 0]; w.fire(f[0] - .05, .2, f[1] + .3, .34); }
  if (this.work) this.work.forEach(function (p) { if (Math.random() < dt * 3) for (var n = 0; n < 4; n++) w.glow.put({ x: p[0] + rnd(-p[3], p[3]), y: rnd(.4, p[1]), z: p[2] + p[3] * .7, vx: rnd(-1, 1), vy: rnd(.4, 1.4), g: 5, life: .4, s0: .16, c: '#ffd27a' }); });
  if (this.st.dis === 0 && Math.random() < dt * 7) w.puff.put({ x: rnd(-6, 6), y: rnd(.2, .8), z: rnd(-6, 6), vx: rnd(-.2, .2), vy: .16, life: 3.4, s0: .6, s1: 2.2, c: '#8fbf5a', op: .3 });
  if (this.st.dis === 1) [[-6, -3], [5.6, -4.4], [1.6, -6.9], [6.7, 2.2]].forEach(function (p) { if (Math.random() < dt * 30) w.fire(p[0], .9, p[1], 1.5); if (Math.random() < dt * 5) w.smoke(p[0], 1.7, p[1], 1); });
  if (this.st.dis === 2 && Math.random() < dt * 12) w.glow.put({ x: rnd(-1.8, 1.8), y: .75, z: 3 + rnd(-.8, .8), vy: rnd(.3, .7), life: .5, s0: .3, s1: .06, c: '#ff9a3a' });
  if (this.cart) { var q = (t * .035) % 1, out = q < .5, z = lerp(9, 40, out ? q * 2 : 2 - q * 2); this.cart.position.set(out ? .35 : -.35, Math.abs(Math.sin(t * 8)) * .03, z); this.cart.rotation.y = out ? 0 : PI; }
};

/* ═══════════ 8. เวที: ผืนผ้าใบเดียวใช้ร่วมกันทั้งเมืองและฉากศึก ═══════════ */
var R = null, canvas = null, cur = null, host = null, last = 0, vw = 0, vh = 0;
function lowfx() { return document.body.classList.contains('v8-lowfx'); }
function ensure() {
  if (R) return true;
  try { R = new T.WebGLRenderer({ antialias: true }); } catch (e) { API.ok = false; return false; }
  R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.08;
  R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap;
  canvas = R.domElement; canvas.className = 'vq27-canvas';
  canvas.addEventListener('webglcontextlost', function (e) { e.preventDefault(); });
  requestAnimationFrame(loop);
  return true;
}
function fit() {
  var w = host.clientWidth, h = host.clientHeight; if (!w || !h) return false;
  if (w !== vw || h !== vh) {
    vw = w; vh = h; R.setPixelRatio(lowfx() ? 1 : Math.min(window.devicePixelRatio || 1, 2)); R.setSize(w, h, false);
    cur.camera.aspect = w / h; if (cur.onSize) cur.onSize(w / h); cur.camera.updateProjectionMatrix();
  }
  return true;
}
function draw(dt) {
  if (!fit()) return;
  cur.update(dt);
  R.render(cur.scene, cur.camera);
}
function loop(now) {
  requestAnimationFrame(loop);
  var dt = Math.min(.05, (now - last) / 1000); last = now;
  if (!cur || !canvas.isConnected || API.pause) return;
  var b = canvas.getBoundingClientRect();
  if (!b.width || b.bottom < 0 || b.top > window.innerHeight) return;   // เลื่อนพ้นจอ = ไม่วาด
  draw(dt);
}
function mount(el, view) {
  if (!ensure()) return false;
  if (cur && cur !== view) cur.dispose();
  cur = view; host = el; vw = vh = 0;
  if (canvas.parentNode !== el) el.insertBefore(canvas, el.firstChild);
  return true;
}
API.unmount = function () { if (cur) { cur.dispose(); cur = null; } if (canvas && canvas.parentNode) canvas.parentNode.removeChild(canvas); };
/* ใช้ตอนทดสอบ: เดินเวลาเองทีละเฟรม + ถ่ายภาพ (หน้าต่างที่ซ่อนอยู่ rAF เหลือ 1fps) */
API.step = function (sec) { for (var t = 0; t < sec; t += 1 / 30) if (cur && fit()) cur.update(1 / 30); if (cur) R.render(cur.scene, cur.camera); return cur && cur.t; };
API.snap = function () { R.render(cur.scene, cur.camera); return canvas.toDataURL('image/jpeg', .9); };
API.info = function () { return R && { calls: R.info.render.calls, tris: R.info.render.triangles, geo: R.info.memory.geometries, tex: R.info.memory.textures }; };

/* ── มุมมองเมือง: ลากหมุน · ล้อ/สองนิ้วซูม · แตะสิ่งก่อสร้าง ── */
function CityView(st, opt) {
  var self = this;
  this.opt = opt; this.reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  this.camera = new T.PerspectiveCamera(36, 1.6, .5, 260);
  this.yaw = .5; this.pitch = .56; this.dist = 27; this.tyaw = .5; this.tpitch = .56; this.tdist = 27; this.idle = 0; this.focus = new T.Vector3(0, .8, 1.2); this.tfocus = this.focus.clone();
  this.set(st);
}
CityView.prototype.set = function (st, rises) {
  var key = JSON.stringify(st);
  if (key === this.key) return;
  this.key = key;
  if (this.world) disposeTree(this.world.scene);
  this.world = new World(st.ch, st.hour, st.ch * 97 + 13); this.scene = this.world.scene;
  this.city = new City(this.world, st);
  var c = this.city; (rises || []).forEach(function (id, i) { c.rise(id, .7 + i * .5); });
  if (!this.sel) this.look(null);
};
CityView.prototype.onSize = function (a) { this.wide = a; this.camera.fov = a > 1.3 ? 34 : a > 1 ? 40 : a > .75 ? 52 : 64; };
CityView.prototype.look = function (id) {
  var p = this.city.picks.filter(function (x) { return x.id === id; })[0];
  this.sel = p || null;
  if (!p) { var far = this.city.st.raid; this.tfocus.set(0, .8, far ? 5 : 1.2); this.tdist = far ? 33 : 27; this.tpitch = far ? .5 : .56; return; }   // มีศัตรู = ถอยให้เห็นทัพหน้าประตู
  this.tfocus.set(p.x, p.y * .4, p.z); this.tdist = id === 'keep' ? 15 : 12; this.tpitch = .46; this.idle = -6;
  this.tyaw = this.yaw + Math.atan2(Math.sin(p.x * .06 - this.yaw), Math.cos(p.x * .06 - this.yaw));
};
CityView.prototype.pick = function (nx, ny) {
  var ray = new T.Raycaster(), hit = null, best = 1e9, v = new T.Vector3(); ray.setFromCamera(new T.Vector2(nx, ny), this.camera);
  this.city.picks.forEach(function (p) { var h = ray.ray.intersectBox(p.box, v); if (h) { var d = h.distanceTo(ray.ray.origin); if (d < best) { best = d; hit = p; } } });
  return hit && hit.id;
};
CityView.prototype.update = function (dt) {
  this.idle += dt;
  if (this.idle > 3 && !this.sel && !this.reduced) this.tyaw += dt * (this.city.st.raid ? Math.cos(this.world.t * .12) * .03 : .05);
  var q = 1 - Math.exp(-dt * 7);
  this.yaw += (this.tyaw - this.yaw) * q; this.pitch += (this.tpitch - this.pitch) * q; this.dist += (this.tdist - this.dist) * q; this.focus.lerp(this.tfocus, q);
  this.world.tick(dt); this.city.update(dt);
  var c = this.camera, cp = Math.cos(this.pitch); c.position.set(this.focus.x + Math.sin(this.yaw) * cp * this.dist, this.focus.y + Math.sin(this.pitch) * this.dist, this.focus.z + Math.cos(this.yaw) * cp * this.dist);
  c.lookAt(this.focus); c.updateMatrixWorld();
  this.t = this.world.t;
  if (this.opt.onFrame) {
    var s = this.sel, v = null; if (s) { v = new T.Vector3(s.x, s.y + .35, s.z).project(c); }
    this.opt.onFrame(v ? { id: s.id, x: v.x * .5 + .5, y: .5 - v.y * .5 } : null);
  }
};
CityView.prototype.dispose = function () { if (this.world) disposeTree(this.world.scene); this.world = null; this.key = ''; };
API.city = function (el, st, opt, rises) {
  if (!API.ok) return null;
  var v = cur instanceof CityView && cur.world ? cur : null;
  if (v) { v.opt = opt; v.set(st, rises); } else { if (!ensure()) return null; v = new CityView(st, opt); if (rises && rises.length) { v.key = ''; v.set(st, rises); } }
  mount(el, v); bind(el);
  return v;
};
function bind(el) {
  if (el.vq27bound) return; el.vq27bound = true;
  var pts = {}, moved = 0, pinch = 0;
  function n() { return Object.keys(pts).length; }
  el.addEventListener('pointerdown', function (e) { if (!(cur instanceof CityView) || e.target !== canvas) return; pts[e.pointerId] = [e.clientX, e.clientY]; if (n() === 1) moved = 0; pinch = 0; try { el.setPointerCapture(e.pointerId); } catch (x) {} });
  el.addEventListener('pointermove', function (e) {
    var p = pts[e.pointerId]; if (!p || !(cur instanceof CityView)) return;
    var dx = e.clientX - p[0], dy = e.clientY - p[1]; p[0] = e.clientX; p[1] = e.clientY; moved += Math.abs(dx) + Math.abs(dy); cur.idle = 0;
    if (n() > 1) { var a = Object.keys(pts).map(function (k) { return pts[k]; }), d = Math.hypot(a[0][0] - a[1][0], a[0][1] - a[1][1]); if (pinch) cur.tdist = clamp(cur.tdist * pinch / Math.max(20, d), 8, 40); pinch = d; return; }
    cur.tyaw -= dx * .008; cur.tpitch = clamp(cur.tpitch + dy * .005, .12, 1.25);
  });
  function up(e) {
    if (!pts[e.pointerId]) return; delete pts[e.pointerId]; pinch = 0;
    if (e.type === 'pointerup' && moved < 8 && cur instanceof CityView) { var b = canvas.getBoundingClientRect(), id = cur.pick((e.clientX - b.left) / b.width * 2 - 1, 1 - (e.clientY - b.top) / b.height * 2); if (cur.opt.onPick) cur.opt.onPick(id); }
  }
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  el.addEventListener('wheel', function (e) { if (!(cur instanceof CityView) || !(el.dataset.full || e.ctrlKey)) return; e.preventDefault(); cur.idle = 0; cur.tdist = clamp(cur.tdist * Math.exp(e.deltaY * .001), 8, 40); }, { passive: false });
}
API._ = { T: T, Kit: Kit, Parts: Parts, Army: Army, World: World, City: City, Debris: Debris, folkGeo: folkGeo, makeFlag: makeFlag, disposeTree: disposeTree, mount: mount, MAT: MAT, rnd: rnd, clamp: clamp, lerp: lerp, smooth: smooth, backOut: backOut, segAng: segAng, WR: WR, STAND: STAND, WN: WN };
})();

/* ════════════════════════════════════════════════════════════════════════════
   V27 · ฉากล้อมเมือง + ท่าไม้ตายเทพ (ต่อท้าย v27-scene3d.js ตอน build)
   ผลแพ้ชนะตัดสินมาจากกติกาเมืองแล้ว ไฟล์นี้แค่เล่าให้เห็น
   ════════════════════════════════════════════════════════════════════════════ */
(function () {
'use strict';
var API = window.VQ27; if (!API || !API._) return;
var L = API._, T = L.T, rnd = L.rnd, clamp = L.clamp, lerp = L.lerp, smooth = L.smooth, PI = Math.PI, TAU = PI * 2;
var OURS = '#3f6fd8', FOE = '#a5303a', ARROW = null;

/* o = { st: สภาพเมือง (เหมือน VQ27.city), live: true = สดระหว่างตอบคำถาม, attack: เราเป็นฝ่ายบุก, win: เราชนะ,
         atkN, defN, atkArt, defArt, quick: ข้ามช่วงยกทัพ, snd(ชนิด), onEnd() } */
function Siege(o) {
  this.o = o; this.t = 0; this.camera = new T.PerspectiveCamera(42, 1.6, .3, 260);
  o.st.siege = true; o.st.raid = 0; o.st.flag = o.attack ? FOE : OURS; o.st.flagArt = o.defArt;
  var w = this.world = new L.World(o.st.ch, o.st.hour, o.st.ch * 97 + 13); this.scene = w.scene;
  this.city = new L.City(w, o.st);
  this.lv = o.st.lv[0]; this.aw = o.live ? null : (o.attack ? o.win : !o.win);      // aw = ฝ่ายบุกชนะ
  var ac = this.ac = o.attack ? OURS : FOE, dc = this.dc = o.attack ? FOE : OURS, at = o.attack ? '#c9d4e6' : '#3a3340', dt = o.attack ? '#3a3340' : '#c9d4e6';
  var nA = clamp(Math.round(o.atkN || 50), 26, 84), nD = clamp(Math.round(o.defN || 40), 12, 40), i, u;
  this.A = new L.Army(L.folkGeo('spear', ac, at), 90); this.AB = new L.Army(L.folkGeo('bow', ac, at), 30);
  this.D = new L.Army(L.folkGeo('bow', dc, dt), 40); this.DI = new L.Army(L.folkGeo('spear', dc, dt), 40);
  this.start = o.quick || o.live ? 0 : 12;
  for (i = 0; i < nA; i++) { var c = i % 14, r = Math.floor(i / 14), x = (c - 6.5) * .76 + (c < 7 ? -.75 : .75); u = this.A.put(x + rnd(-.1, .1), 0, 12.6 + r * .78 + this.start, PI, 1.05); u.hx = u.x; u.hz = 12.6 + r * .78; }
  for (i = 0; i < 22; i++) { u = this.AB.put((i % 11 - 5) * 1.05, 0, 17.4 + Math.floor(i / 11) * .8 + this.start, PI, 1.05); u.hx = u.x; u.hz = 17.4 + Math.floor(i / 11) * .8; }
  for (i = 0; i < Math.min(28, nD); i++) { var q = [1, 17, 2, 16, 3, 15, 4][i % 7], an = L.segAng(q), off = (Math.floor(i / 7) - 1.5) * .62; u = this.D.put(Math.cos(an) * (L.WR - .12) - Math.sin(an) * off, L.STAND[this.lv], Math.sin(an) * (L.WR - .12) + Math.cos(an) * off, PI / 2 - an, 1.05); u.seg = q; u.ty = u.y; }
  for (i = 0; i < 24; i++) this.DI.put((i % 6 - 2.5) * .62, 0, 6.6 - Math.floor(i / 6) * .6, 0, 1.05);
  this.city.root.add(this.A.im, this.AB.im, this.D.im, this.DI.im);
  // ธงประจำทัพบุก
  this.std = [-5.6, 5.6].map(function (x) { var g = new T.Group(), k = new L.Kit(); k.add('cyl6', '#7c5233', 0, 0, 0, .05, 3, .05).add('ico0', '#ffc94a', 0, 3.05, 0, .1); g.add(k.mesh()); var f = L.makeFlag(ac, o.atkArt, 1.5, 1); f.position.set(0, 2.45, 0); g.add(f); g.position.set(x, 0, 16.6); g.f = f; w.scene.add(g); return g; });
  // เครื่องยิงหิน 2 เครื่อง + ซุงกระทุ้งประตู
  this.cats = [-8, 8].map(function (x) { return catapult(w.scene, x, 17.6); });
  this.ram = ramGroup(w.scene); this.ram.position.set(0, 0, 13.5 + this.start);
  // ลูกธนู
  this.arrows = []; this.arrowIm = new T.InstancedMesh(ARROW || (ARROW = (function () { var k = new L.Kit(); k.add('cyl4', '#c79a62', 0, 0, 0, .018, .62, .018).add('cone4', '#eef3f8', 0, .62, 0, .045, .13, .045).add('box', '#ffffff', 0, 0, 0, .11, .13, .012); var g = k.geo(); g.rotateX(PI / 2); return g; })()), L.MAT, 220);
  this.arrowIm.frustumCulled = false; w.scene.add(this.arrowIm); this.zero = new T.Matrix4().makeScale(0, 0, 0);
  for (i = 0; i < 220; i++) this.arrowIm.setMatrixAt(i, this.zero);
  this.stones = []; this.q = []; this.idle = 0; this.miss = 0; this.shot = 0; this.pos = new T.Vector3(); this.look = new T.Vector3(); this.cut = -1;
  if (o.live) this.city.doors.forEach(function (d) { d.rotation.y = 0; });
  else this.script();
}
function catapult(scene, x, z) {
  var g = new T.Group(), k = new L.Kit(), W = '#9a6a42', W2 = '#7c5233';
  k.add('box', W, -.45, .24, 0, .14, .16, 1.9).add('box', W, .45, .24, 0, .14, .16, 1.9).add('box', W2, 0, .24, .8, 1, .14, .14).add('box', W2, 0, .24, -.8, 1, .14, .14).add('box', W, -.45, .3, -.2, .12, 1, .16).add('box', W, .45, .3, -.2, .12, 1, .16).add('box', W2, 0, 1.22, -.2, 1.1, .13, .16);
  [-.62, .62].forEach(function (a) { [-.6, .6].forEach(function (b) { k.add('cyl10', '#5d4030', a - .05, .26, b, .26, .1, .26, 0, 0, -PI / 2); }); });
  g.add(k.mesh());
  var arm = new T.Group(), ak = new L.Kit(); ak.add('box', W2, 0, 0, 0, .13, 1.75, .13).add('frus8', '#5d4030', 0, 1.68, 0, .27, .16, .27); arm.add(ak.mesh()); arm.position.set(0, .42, -.1); arm.rotation.x = 1.2; g.add(arm);
  g.position.set(x, 0, z); scene.add(g);
  return { g: g, arm: arm, x: x, z: z, k: 9 };
}
function ramGroup(scene) {
  var g = new T.Group(), k = new L.Kit(), W = '#9a6a42';
  [-.6, .6].forEach(function (x) { [-.9, .9].forEach(function (z) { k.add('cyl5', '#7c5233', x, 0, z, .06, 1.25, .06).add('cyl10', '#5d4030', x - .05, .24, z, .24, .1, .24, 0, 0, -PI / 2); }); });
  k.add('gable', '#8a3a3a', 0, 1.2, 0, 1.6, .55, 2.4); g.add(k.mesh());
  var log = new T.Group(), lk = new L.Kit(); lk.add('cyl9', W, 0, 0, -1.3, .2, 2.6, .2, 0, PI / 2).add('cone8', '#59616f', 0, 0, -1.25, .25, .5, .25, 0, -PI / 2); log.add(lk.mesh()); log.position.y = .74; g.add(log); g.log = log; g.hit = 9;
  scene.add(g); return g;
}
var S = Siege.prototype;
S.at = function (t, fn) { this.q.push([this.t + t, fn]); };
S.snd = function (k) { if (this.o.snd) this.o.snd(k); };
S.onSize = function (a) { this.asp = a; this.camera.fov = a > 1.4 ? 42 : a > 1 ? 50 : 66; };
S.arrow = function (x, y, z, tx, ty, tz, wait, fn) { this.arrows.push({ a: [x, y, z], b: [tx, ty, tz], h: rnd(1.6, 3), t: -(wait || 0), d: rnd(.7, .95), fn: fn }); };
/* ระดมธนู: side 'd' = จากกำแพงลงไป · kill = ให้ล้มกี่นาย */
S.volley = function (side, n, kill) {
  var self = this, src = side === 'd' ? this.D.alive() : this.AB.alive(), foe = (side === 'd' ? this.A.alive() : this.D.alive()); if (!src.length || !foe.length) return;
  this.snd('arrow');
  for (var i = 0; i < n; i++) (function (i) {
    var s = src[i % src.length], v = foe[Math.floor(Math.random() * foe.length)], hit = i < (kill || 0), army = side === 'd' ? self.A : self.D;
    self.arrow(s.x, s.y + .45, s.z, v.x + (hit ? 0 : rnd(-.8, .8)), hit ? v.y + .3 : 0, v.z + (hit ? 0 : rnd(-.8, .8)), rnd(0, .32), function () { if (hit) army.kill(v, 0, side === 'd' ? .8 : -.8, 1); else self.world.puff.put({ x: v.x, y: .1, z: v.z, vy: .4, life: .5, s0: .15, s1: .5, c: '#d8c8a8', op: .4 }); });
  })(i);
};
S.stone = function (from, to, fire, fn) { var k = new L.Kit(); k.add('ico0', '#6d655f', 0, 0, 0, .34, .32, .34); var m = k.mesh(); this.world.scene.add(m); this.stones.push({ m: m, a: from, b: to, t: 0, d: 1.05, h: 5, fire: fire, fn: fn }); };
S.launch = function (i, seg, crack, fn) {
  var c = this.cats[i], self = this, g = this.city.segs[seg]; if (c.dead) return; c.k = 0;
  this.at(.16, function () { self.snd('launch'); self.stone([c.x, 2.1, c.z], [g.position.x, 1, g.position.z + .2], true, function () { self.world.boom(g.position.x, 1.1, g.position.z + .3, 1.15); self.snd('boom'); self.D.u.forEach(function (u) { if (u.seg === seg && (crack || Math.random() < .4)) self.D.kill(u, rnd(-1, 1), -1.5, 2.5); }); if (crack) self.city.breakSeg(seg); if (fn) fn(); }); });
};
/* หินไฟจากในเมืองตกกลางทัพบุก */
S.answer = function (x, z, r, kill) {
  var self = this; this.snd('launch');
  this.stone([rnd(-2, 2), 4.6, -1], [x, .1, z], true, function () { self.world.boom(x, .3, z, 1.5, '#8a6a4a'); self.snd('boom'); var n = 0; [self.A, self.AB].forEach(function (a) { a.alive().forEach(function (u) { var dx = u.x - x, dz = u.z - z, d = Math.hypot(dx, dz); if (d < r && n < kill) { n++; a.kill(u, dx / (d + .2) * 2.4, dz / (d + .2) * 2.4, rnd(2.5, 4.5)); } }); }); });
};
S.bash = function () { var self = this; this.ram.hit = 0; this.at(.2, function () { self.snd('ram'); self.world.shake = Math.max(self.world.shake, .16); for (var i = 0; i < 8; i++) self.world.deb.put(rnd(-.5, .5), rnd(.5, 1.2), L.WR + .4, .13, '#9a6a42', .7); for (i = 0; i < 5; i++) self.world.puff.put({ x: rnd(-.7, .7), y: .5, z: L.WR + .5, vx: rnd(-1, 1), vy: .5, vz: .6, life: .8, s0: .3, s1: 1.1, c: '#cbb898', op: .5 }); }); };

/* ── ลำดับเรื่อง (แบบเต็ม ~9 วิ · แบบต่อจากตอบคำถาม ~6 วิ) ── */
S.script = function () {
  var s = this, z0 = this.o.quick ? -1.7 : 0, aw = this.aw;
  this.z0 = z0;
  function A(t, fn) { s.at(Math.max(.02, t + z0), fn); }
  if (!this.o.quick) {
    this.snd('horn');
    [this.A, this.AB].forEach(function (a) { a.u.forEach(function (u) { a.go(u, u.hx, u.hz, 6 + rnd(-.3, .3)); }); });
  }
  A(1.9, function () { s.volley('d', 24, 4); });
  A(2.3, function () { s.launch(0, 2, false); });
  A(2.7, function () { s.volley('a', 20, 2); });
  A(3.2, function () { s.launch(1, 16, aw); });
  A(3.6, function () { s.volley('d', 26, 6); });
  A(3.9, function () { s.answer(-3.6, 14, 1.5, 6); });
  A(4.5, function () { s.bash(); }); A(5.1, function () { s.bash(); s.volley('a', 16, 2); }); A(5.7, function () { s.bash(); });
  A(6.1, function () {
    if (aw) {
      s.city.breakSeg(0); s.city.doors.forEach(function (d) { d.visible = false; }); s.snd('boom'); s.ram.visible = false;
      s.launch(0, 1, true); s.launch(1, 17, true); if (s.lv < 3) s.at(.8, function () { s.launch(0, 2, true); });
      s.A.alive().forEach(function (u, i) { s.at(.5 + rnd(0, .8), function () { if (u.st === 'fall') return; s.A.go(u, rnd(-1.1, 1.1), 7.2, rnd(2.8, 3.6)); u.done = function (v) { s.A.go(v, rnd(-3, 3), rnd(-.4, 5.4), 2.8); v.done = function (x) { x.st = 'fight'; }; }; }); });
      s.DI.u.forEach(function (u, i) { s.at(1 + rnd(0, 1.3), function () { if (i % 2) s.DI.kill(u, rnd(-1, 1), -1.4, 1.5); else { s.DI.go(u, rnd(-2.4, 2.4), -4.6, 2.6); } }); });
      s.D.u.forEach(function (u) { s.at(1.2 + rnd(0, 1.4), function () { s.D.kill(u, rnd(-1, 1), -2, 1); }); });
    } else {
      s.volley('d', 40, 10); s.answer(3.4, 14.4, 1.9, 8); s.answer(-.4, 15.4, 2, 8); s.answer(-5.4, 13.6, 1.8, 8);
      s.at(1.1, function () { s.ram.dead = true; s.world.boom(0, .8, s.ram.position.z, 1.6, '#9a6a42'); s.ram.visible = false; s.snd('boom'); });
      s.at(1.5, function () { [s.A, s.AB].forEach(function (a) { a.alive().forEach(function (u) { a.go(u, u.x * 1.5, 44, rnd(3.4, 4.6)); }); }); });
      s.at(1.7, function () { s.cats.forEach(function (c, i) { c.dead = true; s.world.boom(c.x, .8, c.z, 1.5, '#9a6a42'); c.g.visible = false; }); s.std.forEach(function (g) { g.falling = true; }); });
    }
  });
  A(8.1, function () {
    if (aw) {
      s.city.setFlag(s.ac, s.o.atkArt); s.A.alive().forEach(function (u) { if (u.st !== 'walk') u.st = 'cheer'; }); s.cheer = 'A';
      if (!s.o.attack) { s.burn = true; }
    } else { s.D.alive().concat(s.DI.alive()).forEach(function (u) { u.st = 'cheer'; }); }
    if (s.o.win) { s.party = true; s.snd('win'); } else s.snd('lose');
  });
  A(8.7, function () { s.ended = true; if (s.o.onEnd) s.o.onEnd(); });
};
/* ── แบบสด: ตอบถูก = กำแพงตอบโต้ · ตอบผิด = โดนหินถล่ม ── */
S.react = function (ok) {
  var s = this;
  if (ok) { this.volley('d', 22, 3); var l = this.A.alive(), v = l[Math.floor(Math.random() * l.length)]; this.at(.25, function () { if (v) s.answer(v.x, v.z, 1.5, 4); }); }
  else { this.miss++; var seg = [2, 16, 3, 15, 1, 17][(this.miss - 1) % 6]; this.launch(this.miss % 2, seg, this.miss % 2 === 0); this.bash(); }
};
var _v = new T.Vector3(), _w = new T.Vector3(), _m = new T.Matrix4(), _q = new T.Quaternion(), _one = new T.Vector3(1, 1, 1), _z = new T.Vector3(0, 0, 1);
S.update = function (dt) {
  var s = this, w = this.world, i; this.t += dt; var t = this.t;
  w.tick(dt); this.city.update(dt);
  for (i = this.q.length - 1; i >= 0; i--) if (t >= this.q[i][0]) { var f = this.q.splice(i, 1)[0][1]; f(); }
  this.A.update(dt, w.t); this.AB.update(dt, w.t); this.D.update(dt, w.t); this.DI.update(dt, w.t);
  this.std.forEach(function (g) { g.f.wave(w.t); if (g.falling) g.rotation.z = Math.min(1.45, g.rotation.z + dt * 1.6); });
  if (this.ram.position.z > 10.35 && this.t + (this.z0 || 0) > (this.o.live ? 0 : 1)) this.ram.position.z = Math.max(10.35, this.ram.position.z - dt * 5.6);
  this.ram.hit += dt; this.ram.log.position.z = this.ram.hit < .2 ? -.75 * (this.ram.hit / .2) : -.75 * Math.max(0, 1 - (this.ram.hit - .2) / .35);
  this.cats.forEach(function (c) { c.k += dt; c.arm.rotation.x = c.k < .18 ? lerp(1.2, -.35, c.k / .18) : lerp(-.35, 1.2, smooth(.5, 1.8, c.k)); });
  // ธนู
  for (i = 0; i < 220; i++) {
    var a = this.arrows[i]; if (!a) { this.arrowIm.setMatrixAt(i, this.zero); continue; }
    a.t += dt; if (a.t < 0) { this.arrowIm.setMatrixAt(i, this.zero); continue; }
    var q = Math.min(1, a.t / a.d); _v.set(lerp(a.a[0], a.b[0], q), lerp(a.a[1], a.b[1], q) + a.h * 4 * q * (1 - q), lerp(a.a[2], a.b[2], q));
    if (q >= 1 && a.fn) { a.fn(); a.fn = null; }
    if (a.t > a.d + 1.2) { a.dead = true; }
    var qq = Math.min(.98, q); _w.set((a.b[0] - a.a[0]), (a.b[1] - a.a[1]) + a.h * 4 * (1 - 2 * qq), (a.b[2] - a.a[2])).normalize();
    this.arrowIm.setMatrixAt(i, _m.compose(_v, _q.setFromUnitVectors(_z, _w), _one));
  }
  this.arrows = this.arrows.filter(function (a) { return !a.dead; }); this.arrowIm.instanceMatrix.needsUpdate = true;
  for (i = this.stones.length - 1; i >= 0; i--) {
    var b = this.stones[i]; b.t += dt; q = Math.min(1, b.t / b.d);
    b.m.position.set(lerp(b.a[0], b.b[0], q), lerp(b.a[1], b.b[1], q) + b.h * 4 * q * (1 - q), lerp(b.a[2], b.b[2], q)); b.m.rotation.x += dt * 9;
    if (b.fire) { w.fire(b.m.position.x, b.m.position.y, b.m.position.z, .8); w.fire(b.m.position.x, b.m.position.y, b.m.position.z, .6); if (Math.random() < .5) w.smoke(b.m.position.x, b.m.position.y, b.m.position.z, 1); }
    if (q >= 1) { w.scene.remove(b.m); b.m.geometry.dispose(); this.stones.splice(i, 1); if (b.fn) b.fn(); }
  }
  if (this.party && Math.random() < dt * 2.6) w.firework(rnd(-8, 8), rnd(8, 13), rnd(-7, 3));
  if (this.burn) [[-5, 0], [4.6, -2], [0, -2], [-3, 5], [3.4, 4.6]].forEach(function (p) { if (Math.random() < dt * 26) w.fire(p[0], 1.2, p[1], 1.7); if (Math.random() < dt * 5) w.smoke(p[0], 2.2, p[1], 1); });
  if (this.o.live) { this.idle -= dt; if (this.idle < 0) { this.idle = rnd(1.1, 2); this.volley(Math.random() < .5 ? 'a' : 'd', 5, 0); } }
  if (this.cheer === 'A') this.A.u.forEach(function (u) { if (u.st === 'idle' || u.st === 'fight') u.st = 'cheer'; });
  this.cam(dt);
};
S.cam = function (dt) {
  var t = this.t, p = this.pos, l = this.look, shot, tall = (this.asp || 1.6) < 1;
  if (this.o.live) { p.set(Math.sin(t * .16) * 3.4 + 7.4, 6.2, 22.4); l.set(0, 1.2, 10); }
  else {
    var T0 = t - (this.z0 || 0);
    if (T0 < 1.8) { shot = 0; p.set(-6.4 + T0 * 1.5, 2.5 + T0 * .5, 32 - T0 * 4.2); l.set(0, 2.1, 6); }
    else if (T0 < 3.3) { shot = 1; q = T0 - 1.8; p.set(3 - q * .7, 5.2 + this.lv * .5, 3.4); l.set(-1.2, .4, 17); }
    else if (T0 < 4.6) { shot = 2; q = T0 - 3.3; p.set(13.4 - q * 1.5, 4.7, 19 - q); l.set(-1, 1.1, 10); }
    else if (T0 < 6.1) { shot = 3; q = T0 - 4.6; p.set(3.6 - q * .5, 1.7, 14.2 - q * .3); l.set(0, 1.1, 8.8); }
    else if (T0 < 8.1) { shot = 4; q = T0 - 6.1; p.set(-3 + q * 1.6, 7.4 + q * .7, 23.6 + q * .7); l.set(0, 1.2, this.aw ? 6.4 : 10); }
    else { shot = 5; q = T0 - 8.1; var a = .45 + q * .09; p.set(Math.sin(a) * 18.5, 9.4, Math.cos(a) * 18.5 - 1); l.set(0, tall ? .6 : 1.5, .5); }
  }
  var q, sh = this.world.shake, c = this.camera;
  if (tall && shot !== 1 && shot !== 3) p.sub(l).multiplyScalar(1.12).add(l);
  c.position.set(p.x + rnd(-sh, sh), Math.max(.6, p.y + rnd(-sh, sh)), p.z + rnd(-sh, sh)); c.lookAt(l); c.updateMatrixWorld();
};
S.dispose = function () { if (this.world) L.disposeTree(this.world.scene); this.world = null; this.q = []; };
S.skip = function () { if (this.ended) return; var g = 0; var snd = this.o.snd; this.o.snd = null; while (!this.ended && g++ < 600) this.update(1 / 30); this.o.snd = snd; };
API.siege = function (el, o) { if (!API.ok) return null; var v = new Siege(o); if (!L.mount(el, v)) { v.dispose(); return null; } return v; };

/* ═══════════ ท่าไม้ตายเทพ ═══════════
   คืนเอฟเฟกต์ให้ BATTLE3D ใช้ (root / update / done / dispose) · ผลกระทบตกที่วินาที DIVINE_HIT พอดี
   ctx = { mob: Vector3 เท้ามอนสเตอร์, h: ความสูงมอนสเตอร์, img: ภาพเทพ, camera } */
var HIT = API.DIVINE_HIT = 1.6;
var ULT = API.DIVINE = {
  sun: { name: 'สุริยันพิพากษา', c: ['#ff6537', '#ffd36a', '#fff3c0'], sky: ['#5a0f10', '#ff8a3a'] },
  tide: { name: 'มหาธาราล้างปฐพี', c: ['#208cec', '#7ff0ff', '#ffffff'], sky: ['#031f4a', '#2aa6e8'] },
  stone: { name: 'ศิลาถล่มพิภพ', c: ['#ed9135', '#ffd98a', '#fff1c4'], sky: ['#2f1a12', '#c9803a'] },
  wind: { name: 'วายุหมื่นใบมีด', c: ['#16c998', '#bdffcf', '#ffffff'], sky: ['#06392f', '#5fd8a4'] },
  moon: { name: 'จันทราพิฆาตราตรี', c: ['#a470ff', '#ffd4fa', '#fff8dc'], sky: ['#0d0730', '#6d46c4'] },
  storm: { name: 'อัสนีบาตสะท้านฟ้า', c: ['#426eff', '#89faff', '#ffffff'], sky: ['#070b2c', '#3f56d8'] }
};
function glowMat(c, op) { return new T.MeshBasicMaterial({ color: c, transparent: true, opacity: op === undefined ? 1 : op, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide, fog: false, toneMapped: false }); }
function litMat(c, em) { return new T.MeshStandardMaterial({ color: c, emissive: em || '#000000', emissiveIntensity: .55, roughness: .55, flatShading: true, fog: false, transparent: true }); }
function crescent(r, d) { var s = new T.Shape(); s.absarc(0, 0, r, .62, TAU - .62, false); s.absarc(r * .52, 0, r * .72, TAU - 1.02, 1.02, true); return new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelSize: r * .03, bevelThickness: r * .03, bevelSegments: 1, curveSegments: 28 }); }
/* รอยฟันบาง: เสี้ยวปลายแหลมแบน ๆ */
function slash(r) { var s = new T.Shape(); s.absarc(0, 0, r, .5, PI - .5, false); s.absarc(0, -r * .34, r * 1.13, PI - .72, .72, true); var g = new T.ShapeGeometry(s, 24); g.translate(0, -r * .8, 0); return g; }
API.divine = function (id, ctx) {
  var U = ULT[id]; if (!U || !API.ok) return null;
  var g = new T.Group(), m = ctx.mob, cam = ctx.camera, t = 0, fired = false, ups = [], cx = 0, cz = 0;
  /* สนามรบกว้าง/แคบไม่เท่ากันทุกจอ: วัดขอบบน-ล่างที่กล้องเห็นจริง แล้วย่อทั้งท่าให้พอดี (F = พิกัดท่า จุดศูนย์กลางอยู่ที่เท้ามอนสเตอร์ สูง 4.2 = ขอบบน) */
  function edge(ndc, z) { if (!cam) return ndc > 0 ? 4.2 : 0; cam.updateMatrixWorld(); var p = new T.Vector3(0, ndc, .5).unproject(cam).sub(cam.position); return cam.position.y + p.y * (z - cam.position.z) / p.z; }
  var K = clamp(edge(1, m.z) / 4.2, .3, 1.4), F = new T.Group(), mid = Math.max(.6, ctx.h || 2) * .5 / K; F.position.set(m.x, 0, m.z); F.scale.setScalar(K); g.add(F);
  var P = new L.Parts(700, true), base = cam && { p: cam.position.clone(), f: cam.fov }, shake = 0, c = U.c;
  P.obj.renderOrder = 140; F.add(P.obj);
  var pb = P.obj.onBeforeRender; P.obj.onBeforeRender = function (r, s, cm) { pb(r, s, cm); P.mat.uniforms.uK.value *= K; };
  // แผ่นภาพฮีโร่/มอนสเตอร์เขียนความลึกเต็มกรอบ จะตัดเอฟเฟกต์เป็นรอยตรง · ล้างความลึกก่อนวาดท่า
  var wipe = new T.Mesh(new T.PlaneGeometry(.01, .01), new T.MeshBasicMaterial({ colorWrite: false, depthWrite: false, transparent: true })); wipe.frustumCulled = false; wipe.renderOrder = 123; wipe.onBeforeRender = function (r) { r.state.buffers.depth.setMask(true); r.clearDepth(); }; g.add(wipe);
  function add(o, order) { if (order === undefined) order = 24; o.renderOrder = order > 0 ? order + 100 : order; (order < -40 ? g : F).add(o); return o; }
  // ฉากหลังมืดลงเป็นสีของเทพ
  var sky = add(new T.Mesh(new T.PlaneGeometry(46, 24), new T.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, uniforms: { a: { value: new T.Color(U.sky[0]) }, b: { value: new T.Color(U.sky[1]) }, o: { value: 0 }, t: { value: 0 } },
    vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'varying vec2 v;uniform vec3 a,b;uniform float o,t;void main(){vec2 p=(v-vec2(.5,.62))*vec2(46.,24.);float d=length(p),an=atan(p.y,p.x);float r=.5+.5*sin(an*14.+t*.7)*sin(an*9.-t*.5);vec3 c=mix(b,a,smoothstep(.5,7.5,d));c+=b*r*.4*smoothstep(8.,1.5,d);gl_FragColor=vec4(c,o*.93);\n#include <colorspace_fragment>\n}' })), -60);
  sky.position.set(0, 1.4, -7);
  // ร่างเทพปรากฏบนฟ้า
  var ready = 0, tx = new T.TextureLoader().load(ctx.img || '', function () { ready = .01; }); tx.colorSpace = T.SRGBColorSpace;
  var god = add(new T.Mesh(new T.PlaneGeometry(1, 1), new T.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, uniforms: { m: { value: tx }, o: { value: 0 }, g: { value: new T.Color(c[1]) }, t: { value: 0 } },
    vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'varying vec2 v;uniform sampler2D m;uniform vec3 g;uniform float o,t;void main(){vec2 p=v-.5;float d=length(p*vec2(1.,.96))*2.;float w=.035*sin(atan(p.y,p.x)*11.+t*4.)+.02*sin(atan(p.y,p.x)*23.-t*6.);float a=smoothstep(1.,.74,d+w);vec3 c=texture2D(m,v).rgb;c=c*1.06+g*smoothstep(.6,1.,d+w)*.75;gl_FragColor=vec4(c,a*o);\n#include <colorspace_fragment>\n}' })), -50);
  var gT = edge(1, -4.6), gB = edge(-1, -4.6), gS = (gT - gB) * .66, gY = gT - gS * .53, GX = lerp(0, m.x, .3), gx = (GX - m.x) / K; god.position.set(GX, gY, -4.6);
  // วงแหวนรัศมีหลังเทพ
  var halo = add(new T.Group(), -55), hm = glowMat(c[1], 0), hm2 = glowMat(c[0], 0); halo.position.set(GX, gY, -4.9);
  halo.add(new T.Mesh(new T.TorusGeometry(2.05, .035, 6, 72), hm), new T.Mesh(new T.TorusGeometry(2.42, .07, 6, 72), hm2));
  for (var i = 0; i < 24; i++) { var sp = new T.Mesh(new T.ConeGeometry(i % 2 ? .07 : .12, i % 2 ? .4 : .85, 4), i % 2 ? hm : hm2), an = i / 24 * TAU; sp.position.set(Math.cos(an) * 2.75, Math.sin(an) * 2.75, 0); sp.rotation.z = an - PI / 2; halo.add(sp); }
  halo.traverse(function (n) { n.renderOrder = -55; });
  var seal = add(new T.Mesh(new T.RingGeometry(.9, 1, 56), glowMat(c[1], 0)), 23.5), seal2 = add(new T.Mesh(new T.RingGeometry(.5, .56, 6), glowMat(c[0], 0)), 23.5); [seal, seal2].forEach(function (s) { s.rotation.x = -PI / 2; s.position.set(cx, .04, cz); });
  function burst(n, v, s, cols) { for (var i = 0; i < n; i++) { var a = rnd(0, TAU), e = rnd(-.2, 1.2), q = rnd(.4, 1) * v; P.put({ x: cx, y: mid, z: cz, vx: Math.cos(a) * q, vy: e * q, vz: Math.sin(a) * q * .6, g: 3, d: 1.3, life: rnd(.4, 1), s0: s * rnd(.6, 1.3), s1: .04, c: (cols || c)[i % 3] }); } }
  function ring(at, r1, life, col, y) { r1 *= .62; var r = add(new T.Mesh(new T.RingGeometry(.86, 1, 64), glowMat(col, 0)), 30); r.rotation.x = -PI / 2; r.position.set(cx, y || .1, cz); ups.push(function (t) { var q = (t - at) / life; r.visible = q > 0 && q < 1; if (r.visible) { var e = 1 - (1 - q) * (1 - q); r.scale.setScalar(.2 + r1 * e); r.material.opacity = (1 - q) * .85; } }); }

  var MAKE = {
    sun: function () {
      var ball = add(new T.Mesh(new T.IcosahedronGeometry(1, 4), new T.ShaderMaterial({ transparent: true, depthTest: false, uniforms: { t: { value: 0 } }, vertexShader: 'varying vec3 p,n;uniform float t;void main(){p=position;n=normalize(normalMatrix*normal);vec3 q=position*(1.+.05*sin(position.x*7.+t*9.)*sin(position.y*8.-t*7.));gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);}', fragmentShader: 'varying vec3 p,n;uniform float t;float f(vec3 q){return sin(q.x*4.+t*3.)*sin(q.y*5.-t*4.)*sin(q.z*4.+t*2.);}void main(){float a=f(p)+.5*f(p*2.1+3.)+.25*f(p*4.3);vec3 c=mix(vec3(1.,.24,.03),vec3(1.,.86,.36),smoothstep(-.5,.7,a));float r=pow(1.-abs(n.z),2.);c=mix(c,vec3(1.,.97,.78),r*.8);gl_FragColor=vec4(c,1.);\n#include <colorspace_fragment>\n}' })), 26);
      var cor = add(new T.Group(), 25), cm = glowMat('#ff7a1a', .6); for (var i = 0; i < 18; i++) { var s = new T.Mesh(new T.ConeGeometry(.13, i % 2 ? .6 : 1.15, 4), cm), a = i / 18 * TAU; s.position.set(Math.cos(a) * 1.4, Math.sin(a) * 1.4, 0); s.rotation.z = a - PI / 2; s.renderOrder = 125; cor.add(s); }
      var pil = []; for (i = 0; i < 9; i++) { var p = add(new T.Mesh(new T.ConeGeometry(.3, 1, 7, 1, true), glowMat(i % 2 ? '#ff4a0a' : '#ff9a2a', .5)), 27); a = i / 9 * TAU; p.position.set(cx + Math.cos(a) * 1.05, 0, cz + Math.sin(a) * .7); pil.push(p); }
      ring(HIT, 4.4, .7, c[1]); ring(HIT + .12, 3, .7, c[0], mid);
      ups.push(function (t, dt) {
        var q = smooth(.35, 1.1, t), f = Math.pow(clamp((t - 1.15) / (HIT - 1.15), 0, 1), 2.4), y = lerp(3.55, mid, f), x = lerp(gx + 1, cx, f), z = lerp(-2.4, cz, f), s = .82 * q * (1 + f * .35);
        ball.visible = cor.visible = t > .35 && t < HIT + .1; ball.material.uniforms.t.value = t;
        ball.position.set(x, y, z); ball.scale.setScalar(Math.max(.01, s)); cor.position.copy(ball.position); cor.scale.setScalar(Math.max(.01, s)); cor.rotation.z += dt * 2.4;
        if (ball.visible) for (var k = 0; k < 3; k++) { a = rnd(0, TAU); P.put({ x: x + Math.cos(a) * s, y: y + Math.sin(a) * s, z: z, vx: Math.cos(a) * .8, vy: Math.sin(a) * .8 + (f ? 2.4 : .3), life: .5, s0: .6, s1: .05, c: c[k], op: .7 }); }
        pil.forEach(function (p, i) { var u = (t - HIT - i * .03) / .85; p.visible = u > 0 && u < 1; if (p.visible) { var h = Math.sin(u * PI) * (2 + (i % 3) * .55); p.scale.set(1 + u * .4, h, 1 + u * .4); p.position.y = h / 2; p.material.opacity = .5 * (1 - u); } });
        if (t > HIT && t < HIT + .8) for (k = 0; k < 4; k++) P.put({ x: cx + rnd(-1.2, 1.2), y: rnd(0, .5), z: cz + rnd(-.7, .7), vy: rnd(1.5, 3.4), life: rnd(.4, .8), s0: .65, s1: .05, c: c[k % 3], op: .7 });
      });
    },
    tide: function () {
      var pts = []; for (var i = 0; i <= 60; i++) { var q = i / 60, a = q * TAU * 2.1 - 1.2, r = 1.35 - q * .35; pts.push(new T.Vector3(cx + Math.cos(a) * r, -.5 + q * 3.7, cz + Math.sin(a) * r * .8)); }
      pts.push(new T.Vector3(cx + .2, 3.7, cz), new T.Vector3(cx, 3.2, cz + .1), new T.Vector3(cx, 1.6, cz + .1), new T.Vector3(cx, -.4, cz + .1));
      var cv = new T.CatmullRomCurve3(pts), geo = new T.TubeGeometry(cv, 220, .2, 9), full = geo.index.count, w = geo.attributes.position, n = geo.attributes.normal;
      for (i = 0; i < w.count; i++) { var k = Math.floor(i / 10) / 220, s = .55 + .5 * Math.sin(k * PI) + .14 * Math.sin(k * 150); w.setXYZ(i, w.getX(i) + n.getX(i) * .2 * (s - 1), w.getY(i) + n.getY(i) * .2 * (s - 1), w.getZ(i) + n.getZ(i) * .2 * (s - 1)); }
      var body = add(new T.Mesh(geo, new T.MeshStandardMaterial({ color: '#2f9df0', emissive: '#0e5fc0', emissiveIntensity: .9, roughness: .12, metalness: .2, transparent: true, opacity: .9, fog: false })), 26);
      var head = add(new T.Group(), 27), hk = new L.Kit(); hk.add('ico1', '#59c4ff', 0, 0, 0, .3, .26, .4).add('box', '#aef0ff', 0, -.14, .3, .28, .13, .44).add('box', '#59c4ff', 0, .02, .34, .3, .13, .48).add('cone5', '#ffe9a8', .15, .2, -.1, .06, .56, .06, 0, -.7).add('cone5', '#ffe9a8', -.15, .2, -.1, .06, .56, .06, 0, -.7).add('ico0', '#fff6c0', .19, .1, .2, .07).add('ico0', '#fff6c0', -.19, .1, .2, .07).add('cone4', '#ff8955', .3, 0, -.12, .1, .5, .03, 0, 0, -1.1).add('cone4', '#ff8955', -.3, 0, -.12, .1, .5, .03, 0, 0, 1.1);
      var hm = hk.mesh(new T.MeshBasicMaterial({ vertexColors: true, fog: false, toneMapped: false, transparent: true })); hm.renderOrder = 127; head.add(hm);
      var col = add(new T.Mesh(new T.CylinderGeometry(.8, 1.15, 4.6, 22, 1, true), glowMat('#1f86d8', .5)), 28); col.position.set(cx, 2.1, cz);
      ring(HIT, 4.6, .8, c[1]); ring(HIT + .14, 3.4, .8, c[2], .2);
      var a0 = new T.Vector3(), b0 = new T.Vector3();
      ups.push(function (t, dt) {
        var q = clamp((t - .4) / (HIT - .4), 0, 1), hd = q * .98; hd = Math.pow(hd, .85); var tail = clamp((t - HIT) / .5, 0, 1), st = Math.floor(tail * 220) * 54;
        body.visible = t > .4 && tail < 1; geo.setDrawRange(st, Math.max(0, Math.floor(hd * 220) * 54 - st));
        head.visible = t > .4 && q < 1; cv.getPoint(Math.min(.999, hd), a0); cv.getPoint(Math.min(1, hd + .012), b0); head.position.copy(a0); head.lookAt(b0); head.scale.setScalar(1.15);
        if (head.visible) for (var k = 0; k < 3; k++) P.put({ x: a0.x + rnd(-.2, .2), y: a0.y + rnd(-.2, .2), z: a0.z, vx: rnd(-.6, .6), vy: rnd(-.2, .7), g: 2, life: .6, s0: .3, s1: .04, c: c[k], op: .8 });
        var u = (t - HIT) / .8; col.visible = u > 0 && u < 1; if (col.visible) { col.scale.set(.5 + u * .9, Math.min(1, u * 5), .5 + u * .9); col.position.y = 2.3 * Math.min(1, u * 5); col.material.opacity = .5 * (1 - u); col.rotation.y += dt * 5; for (k = 0; k < 5; k++) { var a = rnd(0, TAU); P.put({ x: cx + Math.cos(a) * .8, y: .2, z: cz + Math.sin(a) * .6, vx: Math.cos(a) * 1.4, vy: rnd(2.6, 5), g: 6, life: .9, s0: .34, s1: .06, c: c[1 + k % 2], op: .8 }); } }
      });
    },
    stone: function () {
      var rk = litMat('#8d6a4c', '#2a1608'), am = litMat('#ffb43f', '#d96a10'), pil = [], sh = [];
      for (var i = 0; i < 9; i++) { var a = -.35 + i / 8 * (PI + .7), p = add(new T.Mesh(new T.CylinderGeometry(.13, .33, 1, 6), i % 3 ? rk : am), -10); p.rotation.z = Math.cos(a) * -.22; p.userData = { x: cx + Math.cos(a) * 1.35, z: cz - Math.sin(a) * .9 - .1, h: 1.2 + (i % 3) * .5 }; pil.push(p); }
      var rock = add(new T.Mesh(new T.DodecahedronGeometry(.95, 1), rk), 26), cr = new T.Group(), pa = rock.geometry.attributes.position; for (i = 0; i < pa.count; i++) { var f = 1 + .12 * Math.sin(pa.getX(i) * 9 + pa.getY(i) * 7) * Math.cos(pa.getZ(i) * 8); pa.setXYZ(i, pa.getX(i) * f, pa.getY(i) * f, pa.getZ(i) * f); } rock.geometry.computeVertexNormals();
      for (i = 0; i < 11; i++) { var s = new T.Mesh(new T.OctahedronGeometry(.26), am); a = i * 2.4; var y = 1 - 2 * (i + .5) / 11, r = Math.sqrt(1 - y * y); s.position.set(Math.cos(a) * r * .9, y * .9, Math.sin(a) * r * .9); s.scale.y = 1.7; s.lookAt(0, 0, 0); s.rotateX(PI / 2); cr.add(s); } rock.add(cr);
      for (i = 0; i < 18; i++) { s = add(new T.Mesh(i % 2 ? new T.OctahedronGeometry(rnd(.1, .24)) : new T.DodecahedronGeometry(rnd(.12, .26)), i % 2 ? am : rk), 27); a = i / 18 * TAU; s.userData = { v: new T.Vector3(Math.cos(a) * rnd(1.4, 3), rnd(2, 4.6), Math.sin(a) * rnd(.6, 1.6)), w: rnd(-8, 8) }; sh.push(s); }
      ring(HIT, 4.4, .65, c[1]); ring(HIT + .1, 3, .7, c[0]);
      ups.push(function (t, dt) {
        pil.forEach(function (p, i) { var q = clamp((t - .4 - i * .055) / .24, 0, 1), dn = smooth(2.1, 2.6, t), u = p.userData; p.visible = q > 0 && dn < 1; p.scale.set(1, u.h, 1); p.position.set(u.x, u.h * (.5 - (1 - q) - dn), u.z); if (q > 0 && q < 1) { P.put({ x: u.x, y: .1, z: u.z, vx: rnd(-1, 1), vy: rnd(.5, 2), g: 3, life: .5, s0: .4, s1: .05, c: c[1], op: .6 }); shake = Math.max(shake, .035); } });
        var f = Math.pow(clamp((t - 1.2) / (HIT - 1.2), 0, 1), 2), q = smooth(.7, 1.15, t); rock.visible = t > .7 && t < HIT; rock.scale.setScalar(Math.max(.01, q)); rock.position.set(cx, lerp(3.75, mid + .35, f), cz); rock.rotation.y += dt * 1.6; rock.rotation.x += dt;
        if (rock.visible) for (var k = 0; k < 2; k++) P.put({ x: cx + rnd(-1, 1), y: rock.position.y + rnd(-.5, 1), z: cz, vy: f ? 2 : -.6, life: .5, s0: .3, s1: .04, c: c[1], op: .7 });
        sh.forEach(function (s) { s.visible = t > HIT && t < HIT + 1.2; if (!s.visible) return; var z = t - HIT, u = s.userData; s.position.set(cx + u.v.x * z, Math.max(.08, mid + u.v.y * z - 4.6 * z * z), cz + u.v.z * z); s.rotation.x = u.w * z; s.rotation.z = u.w * z * .7; s.scale.setScalar(1 - smooth(.8, 1.2, z)); });
      });
    },
    wind: function () {
      var rings = [], blades = [], lf = new T.InstancedMesh(new T.OctahedronGeometry(.09), new T.MeshBasicMaterial({ color: '#8dff9f', fog: false, toneMapped: false, transparent: true }), 46), M = new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler(), V = new T.Vector3(), Z = new T.Vector3(); lf.frustumCulled = false; add(lf, 28);
      for (var i = 0; i < 26; i++) { var r = add(new T.Mesh(new T.TorusGeometry(1, .1, 5, 34, 4.2), glowMat(i % 3 === 0 ? '#5fe8b4' : i % 3 === 1 ? '#0fa87c' : '#35cfa0', .3)), 26); r.rotation.x = -PI / 2; rings.push(r); }
      for (i = 0; i < 6; i++) { var b = add(new T.Mesh(slash(1.5), glowMat(i % 2 ? '#35e0a8' : '#c8ffe6', 0)), 30); b.rotation.set(rnd(-.4, .4), rnd(-.3, .3), i * 1.05 + .3); blades.push(b); }
      ring(HIT, 4.8, .6, c[1]); ring(HIT + .2, 4, .6, c[2], mid);
      ups.push(function (t, dt) {
        var g0 = smooth(.35, 1, t) * (1 - smooth(2, 2.55, t));
        rings.forEach(function (r, i) { var q = i / 26; r.visible = g0 > .01; var rr = (.24 + q * q * 1.35) * (.4 + .6 * g0) * (t > HIT ? 1 + (t - HIT) * .7 : 1); r.position.set(cx + Math.sin(t * 5 + q * 5) * .14 * q, q * 3.7 * g0 + .05, cz + Math.cos(t * 4 + q * 5) * .1); r.scale.set(rr, rr, 1); r.rotation.z -= dt * (13 - q * 6); r.material.opacity = .3 * g0; });
        for (var i = 0; i < 46; i++) { var q = ((i * .731 + t * .55) % 1), a = i * 2.4 - t * (8 - q * 3), rr = (.5 + q * 1.5) * g0; V.set(cx + Math.cos(a) * rr, q * 3.6 * g0, cz + Math.sin(a) * rr * .8); M.compose(V, Q.setFromEuler(E.set(t * 6 + i, t * 4, i)), Z.set(1, .25, 1.9).multiplyScalar(g0 || .001)); lf.setMatrixAt(i, M); } lf.instanceMatrix.needsUpdate = true; lf.visible = g0 > .01;
        blades.forEach(function (b, i) { var u = (t - (HIT - .22) - i * .1) / .32; b.visible = u > 0 && u < 1; if (b.visible) { var a = b.rotation.z, d = lerp(-1.7, 1.7, u); b.position.set(cx + Math.cos(a) * d, mid + Math.sin(a) * d, cz + .5); b.material.opacity = Math.sin(u * PI) * .8; shake = Math.max(shake, .05); } });
        if (g0 > .2) for (i = 0; i < 2; i++) { a = rnd(0, TAU); P.put({ x: cx + Math.cos(a) * 1.4, y: rnd(0, 3), z: cz + Math.sin(a), vx: -Math.sin(a) * 3, vy: 1, vz: Math.cos(a) * 2, life: .5, s0: .26, s1: .03, c: c[1], op: .6 }); }
      });
    },
    moon: function () {
      var mg = crescent(1, .22), big = add(new T.Mesh(mg, new T.MeshStandardMaterial({ transparent: true, color: '#ffd060', emissive: '#8a4a08', emissiveIntensity: .6, roughness: .35, metalness: .3, fog: false })), 26), aura = add(new T.Mesh(mg, glowMat(c[0], .3)), 25), sm = crescent(.42, .05), bl = [];
      for (var i = 0; i < 11; i++) { var b = add(new T.Mesh(sm, glowMat(i % 2 ? '#b06af0' : '#e0b050', .55)), 29); b.userData = { a: rnd(-1.4, 1.4), z: rnd(-.5, .5), w: .75 + i * .075 }; bl.push(b); }
      var beam = add(new T.Mesh(new T.CylinderGeometry(.75, .95, 9, 24, 1, true), glowMat('#8a4fe0', .5)), 27), core = add(new T.Mesh(new T.CylinderGeometry(.3, .42, 9, 16, 1, true), glowMat('#c9a0ff', .6)), 28); beam.position.set(cx, 4.4, cz); core.position.copy(beam.position);
      ring(HIT, 4.4, .7, c[1]); ring(HIT + .15, 3, .7, '#ffe9a8', mid);
      ups.push(function (t, dt) {
        var q = L.backOut((t - .35) / .5), out = 1 - smooth(2.15, 2.6, t); big.visible = aura.visible = t > .35 && out > 0; var s = Math.max(.01, q * out); big.position.set(cx - .1, 3.35, cz - .7); big.rotation.set(.15, Math.sin(t * 2) * .5, -.6 + t * .35); big.scale.setScalar(s * .86); aura.position.copy(big.position); aura.position.z -= .12; aura.rotation.copy(big.rotation); aura.scale.setScalar(s * 1.0);
        bl.forEach(function (b, i) { var u = (t - b.userData.w) / .3; b.visible = u > 0 && u < 1; if (!b.visible) { if (u >= 1 && !b.userData.d) { b.userData.d = 1; shake = Math.max(shake, .05); for (var k = 0; k < 7; k++) P.put({ x: cx + b.userData.a * .5, y: mid, z: cz, vx: rnd(-2, 2), vy: rnd(-.5, 2), life: .5, s0: .35, s1: .03, c: c[k % 3] }); } return; } b.position.set(cx + b.userData.a * (1.6 - u), lerp(3.7, mid, u), cz + b.userData.z); b.rotation.set(0, t * 12, t * 16 + i); });
        var v = (t - HIT + .06) / .85; beam.visible = core.visible = v > 0 && v < 1; if (beam.visible) { var w = v < .15 ? v / .15 : 1 - (v - .15) / .85; beam.scale.set(w * 1.15, 1, w * 1.15); core.scale.set(w, 1, w); beam.material.opacity = .42 * w; core.material.opacity = .5 * w; for (var k = 0; k < 3; k++) P.put({ x: cx + rnd(-.9, .9), y: rnd(0, 1), z: cz + rnd(-.5, .5), vy: rnd(1.4, 3.6), life: .7, s0: .32, s1: .03, c: c[k] }); }
        if (t > .4 && t < 2.2 && Math.random() < .7) P.put({ x: gx + rnd(-3, 3), y: rnd(1.6, 4), z: -3, life: .7, s0: .3, s1: .05, c: c[2] });
      });
    },
    storm: function () {
      var bolts = [], times = [[.7, -.8, .06], [.95, .8, .06], [1.2, -.3, .07], [HIT, 0, .16], [HIT + .14, .5, .1], [HIT + .27, -.5, .1], [HIT + .42, .1, .12]];
      function geo(x, r) { var p = [], n = 9; for (var i = 0; i <= n; i++) { var q = i / n; p.push(new T.Vector3(cx + x * q + (i && i < n ? rnd(-.38, .38) : 0) + (1 - q) * x * -.7, lerp(5, .05, q), cz + (i && i < n ? rnd(-.2, .2) : 0))); } var pp = new T.CurvePath(); for (i = 0; i < n; i++) pp.add(new T.LineCurve3(p[i], p[i + 1])); return new T.TubeGeometry(pp, 54, r, 5); }
      times.forEach(function (b) { var a = add(new T.Mesh(geo(b[1], b[2]), glowMat('#e8f6ff', 1)), 31), h = add(new T.Mesh(geo(b[1], b[2] * 2.6), glowMat('#2f56d8', .4)), 30); bolts.push({ b: b, a: a, h: h, n: 0 }); });
      var ck = new L.Kit(); for (var i = 0; i < 22; i++) { var a = i / 22 * TAU; ck.add('ico1', i % 2 ? '#3a4488' : '#262d66', Math.cos(a) * rnd(1.2, 2.3), rnd(-.12, .2), Math.sin(a) * rnd(.6, 1.2), rnd(.5, .8), rnd(.3, .45), .5); }
      var cloud = add(new T.Mesh(ck.geo(), new T.MeshStandardMaterial({ vertexColors: true, roughness: 1, transparent: true, opacity: 0, fog: false, emissive: '#5f7cff', emissiveIntensity: 0 })), 24); cloud.position.set(cx, 3.95, cz - .5);
      var spear = add(new T.Group(), 32), sk = new L.Kit(); sk.add('cyl6', '#ffffff', 0, 0, 0, .06, 2.4, .06).add('cone4', '#bff4ff', 0, 0, 0, .2, .8, .2, 0, PI).add('box', '#ffd76a', 0, .1, 0, .62, .09, .1).add('box', '#ffd76a', 0, .3, 0, .4, .08, .1); var sm = sk.mesh(new T.MeshBasicMaterial({ vertexColors: true, fog: false, toneMapped: false, transparent: true })); sm.renderOrder = 132; spear.add(sm);
      ring(HIT, 4.8, .55, c[1]); ring(HIT + .14, 3.8, .55, c[0], .2);
      ups.push(function (t, dt) {
        var fl = 0; bolts.forEach(function (o) { var u = (t - o.b[0]) / .2; o.a.visible = o.h.visible = u > 0 && u < 1; if (!o.a.visible) return; fl = 1 - u; o.a.material.opacity = 1 - u * u; o.h.material.opacity = .4 * (1 - u); if (!o.n) { o.n = 1; shake = Math.max(shake, o.b[2] * .8); for (var k = 0; k < 16; k++) P.put({ x: cx + o.b[1], y: .15, z: cz, vx: rnd(-3, 3), vy: rnd(.5, 3), g: 5, life: .5, s0: .3, s1: .03, c: c[k % 3] }); } });
        cloud.visible = t > .3; cloud.material.opacity = smooth(.3, .7, t) * (1 - smooth(2.2, 2.65, t)); cloud.material.emissiveIntensity = fl * 1.6; cloud.rotation.y += dt * .5;
        var f = Math.pow(clamp((t - 1.35) / (HIT - 1.35), 0, 1), 2); spear.visible = t > .8 && t < HIT + .55; spear.position.set(cx, lerp(3, .5, f), cz + .35); spear.scale.setScalar(smooth(.8, 1.1, t)); spear.rotation.y = t * 7;
        if (spear.visible && Math.random() < .8) P.put({ x: cx + rnd(-.3, .3), y: spear.position.y + rnd(0, 2), z: cz + .3, vx: rnd(-1, 1), vy: rnd(-1, 1), life: .25, s0: .35, s1: .05, c: c[1] });
      });
    }
  };
  MAKE[id]();
  var o = { root: g, done: false, t: 0 };
  o.dispose = function () { if (o.dead) return; o.dead = true; if (cam) { cam.position.copy(base.p); cam.fov = base.f; cam.updateProjectionMatrix(); } g.traverse(function (n) { if (n.geometry) n.geometry.dispose(); if (n.isInstancedMesh) n.dispose(); if (n.material && n.material !== L.MAT) n.material.dispose(); }); tx.dispose(); };
  o.update = function (dt) {
    if (o.dead) { o.done = true; return; }
    t += dt; o.t = t;
    var on = smooth(0, .4, t) * (1 - smooth(2.35, 2.9, t)), pop = L.backOut(t / .6), hitq = t > HIT ? Math.exp(-(t - HIT) * 5) : 0;
    sky.material.uniforms.o.value = on; sky.material.uniforms.t.value = t;
    if (ready) ready = Math.min(1, ready + dt * 4); god.material.uniforms.o.value = on * ready; god.material.uniforms.t.value = t; god.scale.setScalar(gS * pop * (1 + hitq * .06)); god.position.y = gY + Math.sin(t * 2) * .04;
    halo.rotation.z += dt * .5; halo.scale.setScalar(gS / 3.9 * pop * (1 + hitq * .14)); hm.opacity = on * .95; hm2.opacity = on * .75;
    var sq = smooth(.2, .8, t) * (1 - smooth(2, 2.5, t)); seal.scale.setScalar(.3 + sq * 1.5); seal2.scale.setScalar(.3 + sq * 1.9); seal.rotation.z += dt * 1.2; seal2.rotation.z -= dt * 1.9; seal.material.opacity = seal2.material.opacity = sq * .9;
    for (var i = 0; i < ups.length; i++) ups[i](t, dt);
    if (!fired && t >= HIT) { fired = true; shake = .13; burst(70, 4.4, .5); P.put({ x: cx, y: mid, z: cz, life: .3, s0: 2, s1: 6, c: c[1], op: .8 }); P.put({ x: cx, y: mid, z: cz, life: .6, s0: 1.4, s1: 5, c: c[0], op: .7 }); if (ctx.onHit) ctx.onHit(); }
    P.update(dt); shake = Math.max(0, shake - dt * .22);
    if (cam) { cam.position.set(base.p.x + rnd(-shake, shake), base.p.y + rnd(-shake, shake), base.p.z); cam.fov = base.f * (1 - .05 * smooth(.2, HIT, t) * (1 - smooth(HIT, HIT + .5, t)) + hitq * .035); cam.updateProjectionMatrix(); }
    if (t > 2.95) { o.done = true; o.dispose(); }
  };
  o.update(0);
  return o;
};
})();
