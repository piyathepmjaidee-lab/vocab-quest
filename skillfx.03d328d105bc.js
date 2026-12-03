/* ════════════════════════════════════════════════════════════════════════════
   V19 · เอฟเฟกต์สกิลเฉพาะอาชีพ 15 คลาส (คลาส 1 → 2 → 3 → 4)
   วาดด้วย Canvas 2D Procedural Textures + ระบบอนุภาค 3D & วงเวทบนพื้น
   ใช้ได้ทั้งใน BATTLE3D ของเกมจริง และ tools/v19-skill-fx-preview.html
   ════════════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var META = {
    /* ── คลาสที่ 1 (Tier 1) ── */
    novice: {
      tier: 1, tierLabel: '✦ คลาสที่ 1 · ท่าไม้ตาย ✦',
      c1: '#ffc837', c2: '#fff3a8', deep: '#241442', glow: '#ffd866',
      tagline: 'ลำแสงอักษรสีทองแห่งผู้ฝึกหัด'
    },

    /* ── คลาสที่ 2 (Tier 2) ── */
    arcanist: {
      tier: 2, tierLabel: '✦✦ คลาสที่ 2 · ท่าไม้ตายธาตุ ✦✦',
      c1: '#ff7a3c', c2: '#ffd166', deep: '#3a0e06', glow: '#ff9642',
      tagline: 'ฝนอุกกาบาตเพลิงอักษราล้างผลาญ'
    },
    warden: {
      tier: 2, tierLabel: '✦✦ คลาสที่ 2 · ท่าไม้ตายธาตุ ✦✦',
      c1: '#5bc8ff', c2: '#d6f2ff', deep: '#071f3b', glow: '#7be0ff',
      tagline: 'กำแพงผลึกน้ำแข็งพิทักษ์อักษรา'
    },

    /* ── คลาสที่ 3 (Tier 3) ── */
    pyre: {
      tier: 3, tierLabel: '✧✦ คลาสที่ 3 · มหาอาคม ✦✧',
      c1: '#ff5a2c', c2: '#ffd166', deep: '#3d0704', glow: '#ff6f2c',
      tagline: 'เสาเพลิงภูเขาไฟอัคนีประลัยกัลป์'
    },
    cadence: {
      tier: 3, tierLabel: '✧✦ คลาสที่ 3 · มหาอาคม ✦✧',
      c1: '#b57cff', c2: '#e6d1ff', deep: '#220b45', glow: '#c996ff',
      tagline: 'ท่วงทำนองคลื่นเวทหกจังหวะไร้สิ้นสุด'
    },
    aegis: {
      tier: 3, tierLabel: '✧✦ คลาสที่ 3 · มหาอาคม ✦✧',
      c1: '#4fc3ff', c2: '#d6f2ff', deep: '#061a3d', glow: '#66d6ff',
      tagline: 'ปราการผลึกหกเหลี่ยมพิพากษาอมตะ'
    },
    mercy: {
      tier: 3, tierLabel: '✧✦ คลาสที่ 3 · มหาอาคม ✦✧',
      c1: '#7dd3c0', c2: '#fff4c8', deep: '#092e28', glow: '#9bf0db',
      tagline: 'ลำแสงศักดิ์สิทธิ์ชำระล้างและโอบอุ้ม'
    },

    /* ── คลาสที่ 4 (Tier 4) ── */
    solaris: {
      tier: 4, tierLabel: '👑 คลาสที่ 4 · อาคมราชันย์ 👑',
      c1: '#ffb300', c2: '#fff4b8', deep: '#401500', glow: '#ffd24c',
      tagline: 'ดวงตะวันจำลองแผดเผาพิพากษาทั่วปฐพี'
    },
    everflame: {
      tier: 4, tierLabel: '👑 คลาสที่ 4 · อาคมราชันย์ 👑',
      c1: '#ff6d00', c2: '#ffd166', deep: '#3e0902', glow: '#ff8a33',
      tagline: 'สยายปีกวิหคเพลิงอมตะแผดเผาและคืนชีพ'
    },
    maestro: {
      tier: 4, tierLabel: '👑 คลาสที่ 4 · อาคมราชันย์ 👑',
      c1: '#9b6dff', c2: '#ffe49e', deep: '#19083e', glow: '#b794ff',
      tagline: 'ซิมโฟนีดวงดาวเจ็ดท่วงทำนองแห่งฟากฟ้า'
    },
    hexbard: {
      tier: 4, tierLabel: '👑 คลาสที่ 4 · อาคมราชันย์ 👑',
      c1: '#d14fd8', c2: '#ffd1fb', deep: '#2e0533', glow: '#ef76f5',
      tagline: 'กวีอักขระต้องสาปหกบรรทัดสะบั้นวิญญาณ'
    },
    citadel: {
      tier: 4, tierLabel: '👑 คลาสที่ 4 · อาคมราชันย์ 👑',
      c1: '#3aa0ff', c2: '#d6f2ff', deep: '#041438', glow: '#61bdff',
      tagline: 'ป้อมปราการผลึกนิรันดร์ทลายและปกป้อง'
    },
    mirrorguard: {
      tier: 4, tierLabel: '👑 คลาสที่ 4 · อาคมราชันย์ 👑',
      c1: '#7fe0ff', c2: '#ffffff', deep: '#072233', glow: '#a8f0ff',
      tagline: 'กระจกผลึกแปดทิศสะท้อนแสงพันคมดาบ'
    },
    saint: {
      tier: 4, tierLabel: '👑 คลาสที่ 4 · อาคมราชันย์ 👑',
      c1: '#ffe08a', c2: '#fffbe6', deep: '#2e2206', glow: '#ffe9a8',
      tagline: 'ปีกแสงแห่งนักบุญและคัมภีร์อักษรศักดิ์สิทธิ์'
    },
    beacon: {
      tier: 4, tierLabel: '👑 คลาสที่ 4 · อาคมราชันย์ 👑',
      c1: '#8ff0c8', c2: '#ffe599', deep: '#062926', glow: '#a8ffdc',
      tagline: 'เข็มทิศดาราและลำแสงประภาคารส่องนำชัย'
    }
  };

  var reduced = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function cnt(n) { return reduced ? Math.max(1, Math.round(n * 0.45)) : n; }
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function T() { return window.THREE || null; }
  function metaOf(id) { return META[id] || META.novice; }

  /* ════════════════════════════════════════════════════════════
     1. คลังเท็กซ์เจอร์ภาพวาดอนิเมะ (Canvas 2D · แคชใช้ซ้ำ)
     ════════════════════════════════════════════════════════════ */
  var _tex = {};
  var _planeGeo = null;

  function planeGeo(t) {
    if (!_planeGeo) _planeGeo = new t.PlaneGeometry(1, 1);
    return _planeGeo;
  }

  function makeCanvas(w, h, draw) {
    var c = document.createElement('canvas');
    c.width = w; c.height = h;
    var g = c.getContext('2d');
    draw(g, w, h);
    var t = T();
    var tx = new t.CanvasTexture(c);
    if (t.SRGBColorSpace) tx.colorSpace = t.SRGBColorSpace;
    tx.magFilter = t.LinearFilter;
    tx.minFilter = t.LinearMipmapLinearFilter || t.LinearFilter;
    return tx;
  }

  function blob(g, x, y, r, sx, sy, stops) {
    g.save();
    g.translate(x, y);
    g.scale(sx, sy);
    var q = g.createRadialGradient(0, 0, 0, 0, 0, r);
    for (var i = 0; i < stops.length; i++) q.addColorStop(stops[i][0], stops[i][1]);
    g.fillStyle = q;
    g.beginPath();
    g.arc(0, 0, r, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }

  function tex(kind) {
    if (_tex[kind]) return _tex[kind];
    var tx;
    if (kind === 'glow') {
      tx = makeCanvas(128, 128, function (g, n) {
        blob(g, n / 2, n / 2, n / 2, 1, 1, [
          [0, 'rgba(255,255,255,1)'],
          [0.24, 'rgba(255,255,255,.68)'],
          [0.58, 'rgba(255,255,255,.16)'],
          [1, 'rgba(255,255,255,0)']
        ]);
      });
    } else if (kind === 'spark') {
      tx = makeCanvas(128, 128, function (g, n) {
        var h = n / 2;
        blob(g, h, h, 26, 1, 1, [[0, 'rgba(255,255,255,1)'], [0.45, 'rgba(255,255,255,.4)'], [1, 'rgba(255,255,255,0)']]);
        blob(g, h, h, 60, 0.08, 1, [[0, 'rgba(255,255,255,1)'], [1, 'rgba(255,255,255,0)']]);
        blob(g, h, h, 60, 1, 0.08, [[0, 'rgba(255,255,255,1)'], [1, 'rgba(255,255,255,0)']]);
      });
    } else if (kind === 'star8') {
      tx = makeCanvas(128, 128, function (g, n) {
        var h = n / 2;
        blob(g, h, h, 36, 1, 1, [[0, 'rgba(255,255,255,1)'], [0.4, 'rgba(255,255,255,.45)'], [1, 'rgba(255,255,255,0)']]);
        for (var i = 0; i < 8; i++) {
          g.save(); g.translate(h, h); g.rotate((i * Math.PI) / 4);
          var len = i % 2 === 0 ? 58 : 38;
          g.fillStyle = 'rgba(255,255,255,.95)';
          g.beginPath(); g.moveTo(0, -len); g.lineTo(5, -6); g.lineTo(0, 0); g.lineTo(-5, -6); g.closePath(); g.fill();
          g.restore();
        }
      });
    } else if (kind === 'ring') {
      tx = makeCanvas(128, 128, function (g, n) {
        var h = n / 2;
        var gr = g.createRadialGradient(h, h, 24, h, h, 62);
        gr.addColorStop(0, 'rgba(255,255,255,0)');
        gr.addColorStop(0.52, 'rgba(255,255,255,.15)');
        gr.addColorStop(0.74, 'rgba(255,255,255,1)');
        gr.addColorStop(0.86, 'rgba(255,255,255,.7)');
        gr.addColorStop(1, 'rgba(255,255,255,0)');
        g.fillStyle = gr; g.fillRect(0, 0, n, n);
      });
    } else if (kind === 'magicCircle') {
      tx = makeCanvas(256, 256, function (g, n) {
        var c = n / 2;
        blob(g, c, c, c - 4, 1, 1, [[0, 'rgba(255,255,255,.08)'], [0.7, 'rgba(255,255,255,.14)'], [1, 'rgba(255,255,255,0)']]);
        g.strokeStyle = '#fff';
        g.shadowColor = '#fff';
        g.shadowBlur = 8;
        g.lineWidth = 4; g.beginPath(); g.arc(c, c, c - 14, 0, Math.PI * 2); g.stroke();
        g.lineWidth = 2; g.beginPath(); g.arc(c, c, c - 26, 0, Math.PI * 2); g.stroke();
        g.lineWidth = 2.5; g.beginPath(); g.arc(c, c, c - 56, 0, Math.PI * 2); g.stroke();
        // รูปหกแฉกคู่ตรงกลาง
        for (var k = 0; k < 2; k++) {
          g.beginPath();
          for (var i = 0; i <= 3; i++) {
            var a = (i * Math.PI * 2) / 3 + (k ? Math.PI / 3 : 0);
            var px = c + Math.cos(a) * (c - 28), py = c + Math.sin(a) * (c - 28);
            if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
          }
          g.stroke();
        }
        // ขีดรูนรอบวงนอก
        for (var j = 0; j < 24; j++) {
          var b = (j * Math.PI * 2) / 24;
          g.lineWidth = j % 3 === 0 ? 3 : 1.5;
          g.beginPath();
          g.moveTo(c + Math.cos(b) * (c - 24), c + Math.sin(b) * (c - 24));
          g.lineTo(c + Math.cos(b) * (c - 15), c + Math.sin(b) * (c - 15));
          g.stroke();
        }
      });
    } else if (kind === 'solarSeal') {
      tx = makeCanvas(256, 256, function (g, n) {
        var c = n / 2;
        blob(g, c, c, c - 6, 1, 1, [[0, 'rgba(255,255,255,.3)'], [0.55, 'rgba(255,255,255,.12)'], [1, 'rgba(255,255,255,0)']]);
        g.strokeStyle = '#fff'; g.fillStyle = '#fff'; g.shadowColor = '#fff'; g.shadowBlur = 10;
        g.lineWidth = 4; g.beginPath(); g.arc(c, c, c - 24, 0, Math.PI * 2); g.stroke();
        g.lineWidth = 2; g.beginPath(); g.arc(c, c, c - 40, 0, Math.PI * 2); g.stroke();
        g.lineWidth = 2.5; g.beginPath(); g.arc(c, c, 46, 0, Math.PI * 2); g.stroke();
        for (var i = 0; i < 12; i++) {
          var a = (i / 12) * Math.PI * 2;
          var r0 = c - 36, r1 = i % 2 === 0 ? c - 3 : c - 13, s = 0.085;
          g.beginPath();
          g.moveTo(c + Math.cos(a - s) * r0, c + Math.sin(a - s) * r0);
          g.lineTo(c + Math.cos(a) * r1, c + Math.sin(a) * r1);
          g.lineTo(c + Math.cos(a + s) * r0, c + Math.sin(a + s) * r0);
          g.closePath(); g.fill();
        }
        // สัญลักษณ์ดวงอาทิตย์ 8 แฉกกลางวง
        for (var j = 0; j < 8; j++) {
          var b = (j / 8) * Math.PI * 2;
          g.lineWidth = 2;
          g.beginPath();
          g.moveTo(c + Math.cos(b) * 16, c + Math.sin(b) * 16);
          g.lineTo(c + Math.cos(b) * 44, c + Math.sin(b) * 44);
          g.stroke();
        }
      });
    } else if (kind === 'flame') {
      tx = makeCanvas(128, 128, function (g, n) {
        var h = n / 2;
        blob(g, h, 80, 40, 0.78, 1, [[0, 'rgba(255,195,95,.92)'], [0.5, 'rgba(255,110,30,.56)'], [1, 'rgba(200,35,10,0)']]);
        blob(g, h, 50, 34, 0.5, 1.25, [[0, 'rgba(255,170,70,.78)'], [0.55, 'rgba(255,90,25,.35)'], [1, 'rgba(190,30,10,0)']]);
        blob(g, h, 84, 22, 0.8, 1, [[0, 'rgba(255,255,235,1)'], [0.45, 'rgba(255,236,150,.82)'], [1, 'rgba(255,190,80,0)']]);
        blob(g, h, 60, 14, 0.6, 1.4, [[0, 'rgba(255,250,215,.85)'], [1, 'rgba(255,210,110,0)']]);
      });
    } else if (kind === 'pillarFire') {
      tx = makeCanvas(128, 256, function (g, w, h) {
        var gx = g.createLinearGradient(0, 0, w, 0);
        gx.addColorStop(0, 'rgba(255,80,20,0)');
        gx.addColorStop(0.24, 'rgba(255,120,30,.68)');
        gx.addColorStop(0.5, 'rgba(255,248,215,1)');
        gx.addColorStop(0.76, 'rgba(255,120,30,.68)');
        gx.addColorStop(1, 'rgba(255,80,20,0)');
        g.fillStyle = gx; g.fillRect(0, 0, w, h);
        // ริ้วเปลวไฟหมุนวน
        for (var i = 0; i < 5; i++) {
          blob(g, w * (0.3 + (i % 3) * 0.2), h * (0.2 + i * 0.16), 34, 0.55, 1.8,
            [[0, 'rgba(255,255,230,.85)'], [0.5, 'rgba(255,150,40,.45)'], [1, 'rgba(255,60,10,0)']]);
        }
        g.globalCompositeOperation = 'destination-in';
        var gy = g.createLinearGradient(0, 0, 0, h);
        gy.addColorStop(0, 'rgba(255,255,255,0)');
        gy.addColorStop(0.2, 'rgba(255,255,255,.8)');
        gy.addColorStop(0.85, 'rgba(255,255,255,1)');
        gy.addColorStop(1, 'rgba(255,255,255,0)');
        g.fillStyle = gy; g.fillRect(0, 0, w, h);
      });
    } else if (kind === 'smoke') {
      tx = makeCanvas(128, 128, function (g) {
        var P = [[64, 70, 34], [44, 60, 24], [84, 58, 26], [58, 44, 22], [76, 82, 20]];
        for (var i = 0; i < P.length; i++) {
          blob(g, P[i][0], P[i][1], P[i][2], 1, 1, [[0, 'rgba(255,255,255,.55)'], [0.6, 'rgba(255,255,255,.22)'], [1, 'rgba(255,255,255,0)']]);
        }
      });
    } else if (kind === 'ember') {
      tx = makeCanvas(64, 128, function (g, w, h) {
        var gy = g.createLinearGradient(0, 0, 0, h);
        gy.addColorStop(0, 'rgba(255,255,255,1)');
        gy.addColorStop(0.35, 'rgba(255,230,170,.75)');
        gy.addColorStop(1, 'rgba(255,120,40,0)');
        g.fillStyle = gy;
        g.beginPath(); g.ellipse(w / 2, h / 2, w * 0.24, h * 0.46, 0, 0, Math.PI * 2); g.fill();
      });
    } else if (kind === 'shard') {
      tx = makeCanvas(128, 128, function (g, n) {
        var h = n / 2;
        blob(g, h, h, 60, 0.34, 1, [[0, 'rgba(150,220,255,.55)'], [1, 'rgba(90,170,255,0)']]);
        g.beginPath(); g.moveTo(h, 6); g.lineTo(h + 17, 70); g.lineTo(h, 122); g.lineTo(h - 17, 70); g.closePath();
        var gr = g.createLinearGradient(h - 17, 0, h + 17, 0);
        gr.addColorStop(0, 'rgba(120,200,255,.95)'); gr.addColorStop(0.48, 'rgba(235,250,255,1)');
        gr.addColorStop(0.52, 'rgba(160,215,255,1)'); gr.addColorStop(1, 'rgba(60,130,235,.95)');
        g.fillStyle = gr; g.fill();
        g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 2;
        g.beginPath(); g.moveTo(h, 10); g.lineTo(h, 118); g.stroke();
        g.strokeStyle = 'rgba(40,110,220,.8)'; g.lineWidth = 1.5;
        g.beginPath(); g.moveTo(h, 6); g.lineTo(h + 17, 70); g.lineTo(h, 122); g.lineTo(h - 17, 70); g.closePath(); g.stroke();
      });
    } else if (kind === 'snow') {
      tx = makeCanvas(128, 128, function (g, n) {
        var h = n / 2;
        blob(g, h, h, 44, 1, 1, [[0, 'rgba(170,225,255,.6)'], [1, 'rgba(120,200,255,0)']]);
        g.strokeStyle = '#fff'; g.lineCap = 'round';
        for (var i = 0; i < 6; i++) {
          g.save(); g.translate(h, h); g.rotate((i * Math.PI) / 3);
          g.lineWidth = 5; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -44); g.stroke();
          g.lineWidth = 3.5;
          g.beginPath(); g.moveTo(0, -20); g.lineTo(-11, -31); g.moveTo(0, -20); g.lineTo(11, -31); g.stroke();
          g.beginPath(); g.moveTo(0, -32); g.lineTo(-7, -40); g.moveTo(0, -32); g.lineTo(7, -40); g.stroke();
          g.restore();
        }
      });
    } else if (kind === 'mist') {
      tx = makeCanvas(128, 128, function (g) {
        var M = [[64, 64, 40], [40, 70, 28], [88, 68, 28], [60, 46, 24]];
        for (var i = 0; i < M.length; i++) {
          blob(g, M[i][0], M[i][1], M[i][2], 1, 0.8, [[0, 'rgba(235,250,255,.6)'], [0.6, 'rgba(200,235,255,.25)'], [1, 'rgba(180,225,255,0)']]);
        }
      });
    } else if (kind === 'hexShield') {
      tx = makeCanvas(256, 256, function (g, n) {
        var c = n / 2, r = c - 18;
        function hexPath(rad) {
          g.beginPath();
          for (var i = 0; i < 6; i++) {
            var a = (i / 6) * Math.PI * 2 - Math.PI / 2;
            var px = c + Math.cos(a) * rad, py = c + Math.sin(a) * rad;
            if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
          }
          g.closePath();
        }
        hexPath(r);
        var gr = g.createLinearGradient(0, 18, 0, n - 18);
        gr.addColorStop(0, 'rgba(220,248,255,.78)');
        gr.addColorStop(0.5, 'rgba(120,205,255,.34)');
        gr.addColorStop(1, 'rgba(70,150,255,.68)');
        g.fillStyle = gr; g.fill();
        g.shadowColor = '#fff'; g.shadowBlur = 10;
        g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 6; g.stroke();
        hexPath(r * 0.72);
        g.lineWidth = 2.5; g.strokeStyle = 'rgba(255,255,255,.82)'; g.stroke();
        // เส้นแฉกคริสตัล
        for (var i = 0; i < 6; i++) {
          var a = (i / 6) * Math.PI * 2 - Math.PI / 2;
          g.beginPath();
          g.moveTo(c + Math.cos(a) * r * 0.72, c + Math.sin(a) * r * 0.72);
          g.lineTo(c + Math.cos(a) * r, c + Math.sin(a) * r);
          g.stroke();
        }
      });
    } else if (kind === 'castleTower') {
      tx = makeCanvas(128, 256, function (g, w, h) {
        blob(g, w / 2, h * 0.52, 62, 0.9, 1.7, [[0, 'rgba(130,210,255,.45)'], [1, 'rgba(60,140,255,0)']]);
        var gr = g.createLinearGradient(20, 0, w - 20, 0);
        gr.addColorStop(0, 'rgba(70,155,255,.95)');
        gr.addColorStop(0.45, 'rgba(225,248,255,.98)');
        gr.addColorStop(1, 'rgba(45,115,235,.95)');
        g.fillStyle = gr;
        // ตัวหอคอย + ใบเสมาบนยอด
        g.beginPath();
        g.moveTo(24, h - 10); g.lineTo(28, 52); g.lineTo(20, 52); g.lineTo(20, 22);
        g.lineTo(36, 22); g.lineTo(36, 38); g.lineTo(52, 38); g.lineTo(52, 18);
        g.lineTo(76, 18); g.lineTo(76, 38); g.lineTo(92, 38); g.lineTo(92, 22);
        g.lineTo(108, 22); g.lineTo(108, 52); g.lineTo(100, 52); g.lineTo(104, h - 10);
        g.closePath(); g.fill();
        g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 3; g.stroke();
        // ประตูโค้งเรืองแสง
        g.fillStyle = 'rgba(255,255,255,.92)';
        g.beginPath(); g.arc(w / 2, h - 42, 16, Math.PI, 0); g.lineTo(w / 2 + 16, h - 10); g.lineTo(w / 2 - 16, h - 10); g.closePath(); g.fill();
        // เส้นรูนกลางหอคอย
        g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 2;
        g.beginPath(); g.moveTo(w / 2, 54); g.lineTo(w / 2, h - 72); g.stroke();
      });
    } else if (kind === 'mirrorShard') {
      tx = makeCanvas(128, 128, function (g, n) {
        var c = n / 2;
        blob(g, c, c, 54, 0.65, 1, [[0, 'rgba(180,250,255,.55)'], [1, 'rgba(120,220,255,0)']]);
        g.beginPath(); g.moveTo(c, 8); g.lineTo(c + 34, c - 4); g.lineTo(c, n - 8); g.lineTo(c - 34, c + 4); g.closePath();
        var gr = g.createLinearGradient(28, 14, 100, 114);
        gr.addColorStop(0, 'rgba(255,255,255,1)');
        gr.addColorStop(0.45, 'rgba(185,248,255,.94)');
        gr.addColorStop(0.55, 'rgba(255,255,255,.98)');
        gr.addColorStop(1, 'rgba(110,210,255,.9)');
        g.fillStyle = gr; g.fill();
        g.strokeStyle = '#fff'; g.lineWidth = 3; g.stroke();
        // สันเหลี่ยมสะท้อนแสง
        g.beginPath(); g.moveTo(c, 8); g.lineTo(c, n - 8); g.moveTo(c - 34, c + 4); g.lineTo(c + 34, c - 4);
        g.lineWidth = 1.6; g.strokeStyle = 'rgba(255,255,255,.85)'; g.stroke();
      });
    } else if (kind === 'slashArc') {
      tx = makeCanvas(256, 128, function (g, w, h) {
        g.save();
        g.shadowColor = '#fff'; g.shadowBlur = 14;
        g.fillStyle = '#fff';
        g.beginPath();
        g.moveTo(14, h * 0.78);
        g.quadraticCurveTo(w * 0.5, 6, w - 14, h * 0.78);
        g.quadraticCurveTo(w * 0.5, 42, 14, h * 0.78);
        g.closePath();
        g.fill();
        g.restore();
      });
    } else if (kind === 'beam') {
      tx = makeCanvas(128, 256, function (g, w, h) {
        var gx = g.createLinearGradient(0, 0, w, 0);
        gx.addColorStop(0, 'rgba(255,255,255,0)');
        gx.addColorStop(0.28, 'rgba(255,255,255,.45)');
        gx.addColorStop(0.5, 'rgba(255,255,255,1)');
        gx.addColorStop(0.72, 'rgba(255,255,255,.45)');
        gx.addColorStop(1, 'rgba(255,255,255,0)');
        g.fillStyle = gx; g.fillRect(0, 0, w, h);
        g.globalCompositeOperation = 'destination-in';
        var gy = g.createLinearGradient(0, 0, 0, h);
        gy.addColorStop(0, 'rgba(255,255,255,0)');
        gy.addColorStop(0.12, 'rgba(255,255,255,1)');
        gy.addColorStop(0.88, 'rgba(255,255,255,1)');
        gy.addColorStop(1, 'rgba(255,255,255,0)');
        g.fillStyle = gy; g.fillRect(0, 0, w, h);
      });
    } else if (kind === 'note1' || kind === 'note2') {
      tx = makeCanvas(128, 128, function (g, n) {
        blob(g, n / 2, n / 2, 50, 1, 1, [[0, 'rgba(255,255,255,.55)'], [1, 'rgba(255,255,255,0)']]);
        g.fillStyle = '#fff'; g.strokeStyle = '#fff'; g.shadowColor = '#fff'; g.shadowBlur = 10;
        if (kind === 'note1') {
          g.save(); g.translate(48, 86); g.rotate(-0.35);
          g.beginPath(); g.ellipse(0, 0, 17, 12, 0, 0, Math.PI * 2); g.fill();
          g.restore();
          g.lineWidth = 7; g.lineCap = 'round';
          g.beginPath(); g.moveTo(61, 82); g.lineTo(61, 26); g.quadraticCurveTo(92, 34, 86, 56); g.stroke();
        } else {
          g.save(); g.translate(36, 90); g.rotate(-0.35);
          g.beginPath(); g.ellipse(0, 0, 14, 10, 0, 0, Math.PI * 2); g.fill();
          g.restore();
          g.save(); g.translate(82, 82); g.rotate(-0.35);
          g.beginPath(); g.ellipse(0, 0, 14, 10, 0, 0, Math.PI * 2); g.fill();
          g.restore();
          g.lineWidth = 6; g.lineCap = 'round';
          g.beginPath(); g.moveTo(47, 86); g.lineTo(47, 32); g.lineTo(93, 24); g.lineTo(93, 78); g.stroke();
          g.lineWidth = 9; g.beginPath(); g.moveTo(47, 34); g.lineTo(93, 26); g.stroke();
        }
      });
    } else if (kind === 'treble') {
      tx = makeCanvas(128, 128, function (g, n) {
        var c = n / 2;
        blob(g, c, c, 54, 1, 1, [[0, 'rgba(255,255,255,.65)'], [1, 'rgba(255,255,255,0)']]);
        g.strokeStyle = '#fff'; g.fillStyle = '#fff'; g.shadowColor = '#fff'; g.shadowBlur = 12;
        g.lineWidth = 6; g.lineCap = 'round';
        g.beginPath();
        g.moveTo(c + 4, 104);
        g.bezierCurveTo(c - 18, 104, c - 14, 84, c, 86);
        g.lineTo(c + 2, 22);
        g.bezierCurveTo(c + 24, 24, c + 24, 52, c - 12, 62);
        g.bezierCurveTo(c - 34, 68, c - 26, 96, c + 10, 92);
        g.bezierCurveTo(c + 28, 90, c + 24, 66, c + 4, 68);
        g.stroke();
      });
    } else if (kind === 'runeGlyph') {
      tx = makeCanvas(128, 128, function (g, n) {
        var c = n / 2;
        blob(g, c, c, 56, 1, 1, [[0, 'rgba(255,255,255,.45)'], [1, 'rgba(255,255,255,0)']]);
        g.strokeStyle = '#fff'; g.shadowColor = '#fff'; g.shadowBlur = 10; g.lineWidth = 4;
        g.strokeRect(26, 20, n - 52, n - 40);
        g.lineWidth = 3.5; g.lineCap = 'round';
        g.beginPath();
        g.moveTo(c, 30); g.lineTo(c, 98);
        g.moveTo(38, 48); g.lineTo(c, 34); g.lineTo(90, 48);
        g.moveTo(42, 74); g.lineTo(c, 60); g.lineTo(86, 74);
        g.stroke();
      });
    } else if (kind === 'quillFeather') {
      tx = makeCanvas(128, 128, function (g) {
        blob(g, 64, 64, 54, 0.7, 1, [[0, 'rgba(255,255,255,.55)'], [1, 'rgba(255,255,255,0)']]);
        g.fillStyle = '#fff'; g.shadowColor = '#fff'; g.shadowBlur = 8;
        g.beginPath();
        g.moveTo(64, 10);
        g.bezierCurveTo(96, 36, 92, 78, 64, 108);
        g.bezierCurveTo(36, 78, 32, 36, 64, 10);
        g.fill();
        g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 3;
        g.beginPath(); g.moveTo(64, 16); g.lineTo(64, 118); g.stroke();
      });
    } else if (kind === 'wing') {
      tx = makeCanvas(256, 256, function (g, n) {
        // ปีกฝั่งซ้าย (ปลายปีกชี้ขึ้นซ้าย โคนปีกอยู่ขวาล่าง) — ใช้ flipX สร้างปีกขวาคู่กัน
        blob(g, 130, 128, 120, 1, 0.9, [[0, 'rgba(255,255,255,.45)'], [1, 'rgba(255,255,255,0)']]);
        g.fillStyle = '#fff'; g.shadowColor = '#fff'; g.shadowBlur = 12;
        var feathers = [
          [236, 206, 26, 30, 56, 72],
          [226, 200, 14, 72, 48, 104],
          [214, 194, 24, 114, 62, 136],
          [202, 188, 46, 152, 82, 164],
          [190, 182, 74, 184, 108, 190]
        ];
        for (var i = 0; i < feathers.length; i++) {
          var f = feathers[i];
          g.beginPath();
          g.moveTo(f[0], f[1]);
          g.quadraticCurveTo(f[4], f[5] - 32, f[2], f[3]);
          g.quadraticCurveTo(f[4] - 12, f[5] + 12, f[0] - 16, f[1] + 10);
          g.closePath();
          g.fill();
        }
      });
    } else if (kind === 'sunDisc') {
      tx = makeCanvas(256, 256, function (g, n) {
        var c = n / 2;
        blob(g, c, c, c, 1, 1, [
          [0, 'rgba(255,255,255,1)'],
          [0.34, 'rgba(255,244,185,.95)'],
          [0.62, 'rgba(255,180,40,.55)'],
          [1, 'rgba(255,110,10,0)']
        ]);
        g.fillStyle = '#fff'; g.shadowColor = '#fff'; g.shadowBlur = 14;
        for (var i = 0; i < 16; i++) {
          var a = (i / 16) * Math.PI * 2;
          var r0 = 56, r1 = i % 2 === 0 ? 122 : 92, s = 0.09;
          g.beginPath();
          g.moveTo(c + Math.cos(a - s) * r0, c + Math.sin(a - s) * r0);
          g.lineTo(c + Math.cos(a) * r1, c + Math.sin(a) * r1);
          g.lineTo(c + Math.cos(a + s) * r0, c + Math.sin(a + s) * r0);
          g.closePath(); g.fill();
        }
        g.beginPath(); g.arc(c, c, 58, 0, Math.PI * 2); g.fill();
      });
    } else if (kind === 'compassRose') {
      tx = makeCanvas(256, 256, function (g, n) {
        var c = n / 2;
        blob(g, c, c, c - 8, 1, 1, [[0, 'rgba(255,255,255,.32)'], [0.7, 'rgba(255,255,255,.12)'], [1, 'rgba(255,255,255,0)']]);
        g.strokeStyle = '#fff'; g.fillStyle = '#fff'; g.shadowColor = '#fff'; g.shadowBlur = 10;
        g.lineWidth = 4; g.beginPath(); g.arc(c, c, c - 26, 0, Math.PI * 2); g.stroke();
        g.lineWidth = 2; g.beginPath(); g.arc(c, c, c - 40, 0, Math.PI * 2); g.stroke();
        for (var i = 0; i < 8; i++) {
          var a = (i / 8) * Math.PI * 2;
          var len = i % 2 === 0 ? c - 10 : c - 44, s = i % 2 === 0 ? 15 : 10;
          g.save(); g.translate(c, c); g.rotate(a);
          g.beginPath(); g.moveTo(0, -len); g.lineTo(s, 0); g.lineTo(0, 0); g.closePath(); g.fill();
          g.globalAlpha = 0.55;
          g.beginPath(); g.moveTo(0, -len); g.lineTo(-s, 0); g.lineTo(0, 0); g.closePath(); g.fill();
          g.globalAlpha = 1;
          g.restore();
        }
      });
    } else if (kind === 'lightCone') {
      tx = makeCanvas(128, 256, function (g, w, h) {
        var gy = g.createLinearGradient(0, 0, 0, h);
        gy.addColorStop(0, 'rgba(255,255,255,1)');
        gy.addColorStop(0.55, 'rgba(255,255,255,.55)');
        gy.addColorStop(1, 'rgba(255,255,255,0)');
        g.fillStyle = gy;
        g.beginPath();
        g.moveTo(w * 0.42, 4);
        g.lineTo(w * 0.58, 4);
        g.lineTo(w * 0.96, h - 4);
        g.lineTo(w * 0.04, h - 4);
        g.closePath();
        g.fill();
      });
    } else if (kind === 'holyBook') {
      tx = makeCanvas(128, 128, function (g, n) {
        var c = n / 2;
        blob(g, c, c, 58, 1, 1, [[0, 'rgba(255,255,255,.72)'], [1, 'rgba(255,255,255,0)']]);
        g.fillStyle = '#fff'; g.strokeStyle = '#fff'; g.shadowColor = '#fff'; g.shadowBlur = 10;
        g.lineWidth = 3;
        // หน้าหนังสือสองฝั่งโค้งเปิด
        g.beginPath();
        g.moveTo(c, 40); g.quadraticCurveTo(36, 30, 18, 44); g.lineTo(18, 90);
        g.quadraticCurveTo(38, 76, c, 90); g.quadraticCurveTo(90, 76, 110, 90);
        g.lineTo(110, 44); g.quadraticCurveTo(92, 30, c, 40);
        g.closePath(); g.fill();
        g.lineWidth = 2;
        for (var i = 0; i < 4; i++) {
          var a = -0.9 + i * 0.6;
          g.beginPath(); g.moveTo(c, 34); g.lineTo(c + Math.sin(a) * 32, 10 + Math.abs(Math.sin(a)) * 12); g.stroke();
        }
      });
    } else {
      // runeLetter: ประกายอักษรเวท
      tx = makeCanvas(128, 128, function (g, n) {
        var c = n / 2;
        blob(g, c, c, 48, 1, 1, [[0, 'rgba(255,255,255,.5)'], [1, 'rgba(255,255,255,0)']]);
        g.strokeStyle = '#fff'; g.shadowColor = '#fff'; g.shadowBlur = 10;
        g.lineWidth = 6; g.lineCap = 'round'; g.lineJoin = 'round';
        g.beginPath();
        g.moveTo(36, 94); g.lineTo(c, 26); g.lineTo(92, 94);
        g.moveTo(46, 70); g.lineTo(82, 70);
        g.stroke();
      });
    }
    _tex[kind] = tx;
    return tx;
  }

  /* ════════════════════════════════════════════════════════════
     2. เครื่องยนต์อนุภาค 3D และระนาบพื้น (Zero Camera Mutation)
     ════════════════════════════════════════════════════════════ */
  function ePart(g, list, kind, o) {
    var t = T();
    var m = new t.SpriteMaterial({
      map: tex(kind),
      color: new t.Color(o.color || '#ffffff'),
      transparent: true,
      opacity: 0,
      blending: o.blend === 'normal' ? t.NormalBlending : t.AdditiveBlending,
      depthWrite: false,
      depthTest: !!o.depth,
      fog: false,
      toneMapped: false
    });
    var s = new t.Sprite(m);
    s.renderOrder = o.order === undefined ? 20 : o.order;
    if (o.center) s.center.set(o.center[0], o.center[1]);
    var pos = o.pos ? o.pos.clone() : new t.Vector3();
    s.position.copy(pos);
    s.visible = false;
    var s0 = o.size || 0.35, s1 = o.size1 === undefined ? s0 : o.size1;
    var asp = o.aspect || 1;
    var flip = o.flipX ? -1 : 1;
    s.userData = {
      isSpritePart: true,
      v: o.vel ? o.vel.clone() : new t.Vector3(),
      age: -(o.delay || 0),
      life: o.life || 0.6,
      sx0: o.sx0 !== undefined ? o.sx0 * flip : s0 * flip,
      sx1: o.sx1 !== undefined ? o.sx1 * flip : s1 * flip,
      sy0: o.sy0 !== undefined ? o.sy0 : s0 * asp,
      sy1: o.sy1 !== undefined ? o.sy1 : s1 * asp,
      op: o.op === undefined ? 1 : o.op,
      grav: o.grav || 0,
      drag: o.drag || 0,
      spin: o.spin || 0,
      rot: o.rot || 0,
      align: !!o.align,
      fi: o.fadeIn === undefined ? 0.12 : o.fadeIn,
      fp: o.fp === undefined ? 1 : o.fp,
      keep: !!o.keep,
      orbit: o.orbit || null
    };
    m.rotation = s.userData.rot;
    g.add(s);
    list.push(s);
    return s;
  }

  function ePlane(g, list, kind, o) {
    var t = T();
    var m = new t.MeshBasicMaterial({
      map: tex(kind),
      color: new t.Color(o.color || '#ffffff'),
      transparent: true,
      opacity: 0,
      blending: o.blend === 'normal' ? t.NormalBlending : t.AdditiveBlending,
      depthWrite: false,
      depthTest: !!o.depth,
      side: t.DoubleSide,
      fog: false,
      toneMapped: false
    });
    var mesh = new t.Mesh(planeGeo(t), m);
    mesh.renderOrder = o.order === undefined ? 18 : o.order;
    mesh.position.copy(o.pos || new t.Vector3());
    mesh.rotation.set(o.rx === undefined ? -Math.PI / 2 : o.rx, o.ry || 0, o.rz || 0);
    mesh.visible = false;
    var s0 = o.s0 === undefined ? 0.6 : o.s0;
    var s1 = o.s1 === undefined ? s0 : o.s1;
    mesh.userData = {
      isPlanePart: true,
      age: -(o.delay || 0),
      life: o.life || 0.9,
      s0: s0,
      s1: s1,
      sy0: o.sy0 !== undefined ? o.sy0 : s0,
      sy1: o.sy1 !== undefined ? o.sy1 : s1,
      op: o.op === undefined ? 0.9 : o.op,
      fi: o.fadeIn === undefined ? 0.15 : o.fadeIn,
      fp: o.fp === undefined ? 1.1 : o.fp,
      rotZ: o.rotSpeed || 0,
      rotY: o.rotYSpeed || 0
    };
    g.add(mesh);
    list.push(mesh);
    return mesh;
  }

  function stepParts(list, dt) {
    var alive = 0;
    for (var i = 0; i < list.length; i++) {
      var p = list[i], u = p.userData;
      u.age += dt;
      if (u.age < 0) { alive++; continue; }
      var q = u.age / u.life;
      if (q >= 1) { p.visible = false; continue; }
      alive++; p.visible = true;
      var fade = (u.fi > 0 ? Math.min(1, q / u.fi) : 1) * Math.pow(1 - q, u.fp);
      p.material.opacity = u.op * fade;

      if (u.isPlanePart) {
        var sx = u.s0 + (u.s1 - u.s0) * q;
        var sy = u.sy0 + (u.sy1 - u.sy0) * q;
        p.scale.set(sx, sy, 1);
        p.rotation.z += u.rotZ * dt;
        p.rotation.y += u.rotY * dt;
        continue;
      }

      if (u.orbit) {
        var ob = u.orbit;
        var ang = ob.a0 + ob.speed * u.age;
        var rad = ob.r0 + (ob.r1 - ob.r0) * q;
        var oy = ob.cy + (ob.ySpeed || 0) * u.age;
        p.position.set(ob.cx + Math.cos(ang) * rad, oy, ob.cz + Math.sin(ang) * rad * (ob.zScale === undefined ? 0.55 : ob.zScale));
      } else if (!u.keep) {
        u.v.y -= u.grav * dt;
        if (u.drag) u.v.multiplyScalar(Math.max(0, 1 - u.drag * dt));
        p.position.addScaledVector(u.v, dt);
      }

      var wsx = u.sx0 + (u.sx1 - u.sx0) * q;
      var wsy = u.sy0 + (u.sy1 - u.sy0) * q;
      p.scale.set(wsx, wsy, 1);
      p.material.rotation = u.align ? Math.atan2(u.v.y, u.v.x) - Math.PI / 2 : u.rot + u.spin * u.age;
    }
    return alive;
  }

  function eFx(dur, build) {
    var t = T();
    var g = new t.Group(), list = [], disposed = false;
    var o = { root: g, t: 0, done: false };
    var tick = build(g, list, o);
    o.dispose = function () {
      if (disposed) return;
      disposed = true;
      for (var i = 0; i < list.length; i++) {
        if (list[i].material) list[i].material.dispose();
      }
    };
    o.update = function (dt) {
      if (disposed) { o.done = true; return; }
      o.t += dt;
      if (tick) tick(o.t, dt);
      var alive = stepParts(list, dt);
      if ((o.t >= dur && !alive) || o.t > dur + 4) {
        o.done = true;
        o.dispose();
      }
    };
    return o;
  }

  function eDir(spreadY) {
    var t = T();
    var a = Math.random() * Math.PI * 2, e = rnd(-0.35, spreadY === undefined ? 0.9 : spreadY);
    return new t.Vector3(Math.cos(a), e, Math.sin(a) * 0.6).normalize();
  }

  /* ── ตัวช่วยประกอบที่ใช้ซ้ำ ── */
  function eSeal(g, list, at, kind, color, s0, s1, life, delay, rotSpeed) {
    var t = T();
    var pos = new t.Vector3(at.x, 0.03, at.z);
    return ePlane(g, list, kind, {
      pos: pos, color: color, s0: s0, s1: s1, life: life, delay: delay || 0,
      op: 0.9, fadeIn: 0.16, fp: 1.0, rotSpeed: rotSpeed || 1.6, order: 17
    });
  }

  function eTraveler(g, list, opts) {
    var t = T();
    var from = opts.from, to = opts.to, t0 = opts.t0 || 0, dur = opts.dur || 0.28, k = opts.k || 1;
    var dir = new t.Vector3().subVectors(to, from).normalize();
    var ang = Math.atan2(dir.y, dir.x);
    var head = [], hit = false, lastSpawn = -1;
    var life = dur + 0.02, p0 = from.clone();

    if (opts.head) {
      for (var i = 0; i < opts.head.length; i++) {
        var h = opts.head[i];
        head.push(ePart(g, list, h.kind, {
          pos: p0, life: life, delay: t0,
          sx0: (h.sx || h.size || 0.7) * k, sx1: (h.sx || h.size || 0.7) * k,
          sy0: (h.sy || h.size || 0.7) * k, sy1: (h.sy || h.size || 0.7) * k,
          color: h.color || '#ffffff', op: h.op === undefined ? 1 : h.op,
          fp: 0, fadeIn: 0, keep: true, blend: h.blend || 'add',
          rot: h.rotOffset !== undefined ? ang + h.rotOffset : (h.spin ? 0 : 0),
          spin: h.spin || 0, order: h.order === undefined ? 21 : h.order
        }));
      }
    }

    return function (time) {
      var q = (time - t0) / dur;
      if (q < 0) return;
      var pos = new t.Vector3().lerpVectors(from, to, Math.min(1, q));
      for (var i = 0; i < head.length; i++) head[i].position.copy(pos);
      if (q < 1 && time - lastSpawn > (opts.interval || 0.018)) {
        lastSpawn = time;
        if (opts.trail) opts.trail(pos, dir, ang, k);
      }
      if (q >= 1 && !hit) {
        hit = true;
        if (opts.onHit) opts.onHit(to.clone());
      }
    };
  }

  function eTwinWings(g, list, centerPos, color1, color2, scale, delay, life, order) {
    var t = T();
    var ord = order === undefined ? -1 : order;
    var wL = ePart(g, list, 'wing', {
      pos: centerPos.clone().add(new t.Vector3(-0.18 * scale, 0.06 * scale, -0.05)),
      life: life, delay: delay, sx0: 0.4 * scale, sx1: 1.55 * scale, sy0: 0.4 * scale, sy1: 1.55 * scale,
      color: color1, op: 0.95, fadeIn: 0.16, fp: 1.2, rot: 0.12, spin: -0.18, keep: true, order: ord
    });
    var wR = ePart(g, list, 'wing', {
      pos: centerPos.clone().add(new t.Vector3(0.18 * scale, 0.06 * scale, -0.05)),
      life: life, delay: delay, sx0: 0.4 * scale, sx1: 1.55 * scale, sy0: 0.4 * scale, sy1: 1.55 * scale,
      color: color1, op: 0.95, fadeIn: 0.16, fp: 1.2, rot: -0.12, spin: 0.18, keep: true, flipX: true, order: ord
    });
    // ชั้นในสีขาว-ทอง
    ePart(g, list, 'wing', {
      pos: centerPos.clone().add(new t.Vector3(-0.12 * scale, 0.04 * scale, -0.04)),
      life: life * 0.9, delay: delay + 0.04, sx0: 0.28 * scale, sx1: 1.15 * scale, sy0: 0.28 * scale, sy1: 1.15 * scale,
      color: color2, op: 0.85, fadeIn: 0.16, fp: 1.3, rot: 0.14, spin: -0.16, keep: true, order: ord
    });
    ePart(g, list, 'wing', {
      pos: centerPos.clone().add(new t.Vector3(0.12 * scale, 0.04 * scale, -0.04)),
      life: life * 0.9, delay: delay + 0.04, sx0: 0.28 * scale, sx1: 1.15 * scale, sy0: 0.28 * scale, sy1: 1.15 * scale,
      color: color2, op: 0.85, fadeIn: 0.16, fp: 1.3, rot: -0.14, spin: 0.16, keep: true, flipX: true, order: ord
    });
    return [wL, wR];
  }

  function eBurst(g, list, at, o) {
    var t = T();
    var k = o.k || 1, d = o.delay || 0, c1 = o.c1 || '#ffc837', c2 = o.c2 || '#ffffff';
    ePart(g, list, 'glow', { pos: at, life: 0.26, delay: d, size: 0.45 * k, size1: 2.1 * k, color: c2, op: 0.95, fadeIn: 0, fp: 2 });
    ePart(g, list, 'glow', { pos: at, life: 0.46, delay: d, size: 0.85 * k, size1: 2.3 * k, color: c1, op: 0.78, fadeIn: 0.04 });
    ePart(g, list, 'ring', { pos: at, life: 0.44, delay: d, size: 0.35 * k, size1: 2.35 * k, color: c1, op: 0.9, fadeIn: 0.04, fp: 1.2 });
    var n = cnt(o.count || 14);
    var pKind = o.partKind || 'spark';
    for (var i = 0; i < n; i++) {
      ePart(g, list, pKind, {
        pos: at.clone().add(eDir().multiplyScalar(rnd(0, 0.18) * k)),
        vel: eDir(o.spreadY === undefined ? 1.1 : o.spreadY).multiplyScalar(rnd(1.6, 3.6) * k),
        life: rnd(0.4, 0.78), delay: d + rnd(0, 0.06),
        size: rnd(0.18, 0.36) * k, size1: 0.05 * k,
        color: i % 2 ? c1 : c2, grav: o.grav === undefined ? 2.4 : o.grav,
        drag: 1.0, align: !!o.align, rot: rnd(0, 6), spin: o.align ? 0 : rnd(-4, 4), fadeIn: 0.04,
        blend: o.blend || 'add'
      });
    }
  }

  function eFireBurst(g, list, at, big, delay, c1, c2) {
    var t = T(), d = delay || 0, k = big ? 1.42 : 1.0;
    var col1 = c1 || '#ff7a2e', col2 = c2 || '#ffe0a0';
    ePart(g, list, 'glow', { pos: at, life: 0.25, delay: d, size: 0.5 * k, size1: 1.9 * k, color: col2, op: 0.8, fadeIn: 0, fp: 2 });
    ePart(g, list, 'glow', { pos: at, life: 0.5, delay: d, size: 1.0 * k, size1: 2.3 * k, color: col1, op: 0.8, fadeIn: 0.05 });
    ePart(g, list, 'flame', { pos: at.clone().add(new t.Vector3(0, -0.22 * k, 0)), life: 0.55, delay: d, size: 0.9 * k, size1: 1.4 * k, op: 0.72, fadeIn: 0.08, grav: -0.6 });
    var fn = cnt(big ? 30 : 20);
    for (var i = 0; i < fn; i++) {
      ePart(g, list, 'flame', {
        pos: at.clone().add(eDir().multiplyScalar(rnd(0, 0.25) * k)),
        vel: eDir().multiplyScalar(rnd(1.4, 3.1) * k),
        life: rnd(0.4, 0.75), delay: d + rnd(0, 0.06),
        size: rnd(0.45, 0.8) * k, size1: 0.12, drag: 2, grav: -1.3, rot: rnd(-0.6, 0.6), spin: rnd(-1, 1), fadeIn: 0.06
      });
    }
    var en = cnt(big ? 16 : 9);
    for (var e = 0; e < en; e++) {
      ePart(g, list, 'glow', {
        pos: at, vel: eDir(1.3).multiplyScalar(rnd(2.4, 4.6) * k),
        life: rnd(0.55, 0.95), delay: d, size: rnd(0.06, 0.11),
        color: e % 2 ? col2 : col1, grav: 4.2, drag: 0.6, fadeIn: 0
      });
    }
    for (var s = 0; s < cnt(big ? 6 : 3); s++) {
      ePart(g, list, 'smoke', {
        pos: at.clone().add(new t.Vector3(rnd(-0.3, 0.3), rnd(0, 0.3), 0)), delay: d + 0.12,
        vel: new t.Vector3(rnd(-0.3, 0.3), rnd(0.4, 0.8), 0), life: rnd(0.8, 1.2),
        size: 0.4 * k, size1: 1.2 * k, color: '#3d302c', op: 0.3, blend: 'normal', order: 19, rot: rnd(0, 6), fadeIn: 0.2
      });
    }
  }

  function eIceBurst(g, list, at, big, delay, c1, c2) {
    var d = delay || 0, k = big ? 1.4 : 1.0;
    var col1 = c1 || '#5cc4ff', col2 = c2 || '#eafaff';
    ePart(g, list, 'glow', { pos: at, life: 0.25, delay: d, size: 0.6 * k, size1: 2.4 * k, color: col2, op: 0.95, fadeIn: 0, fp: 2 });
    ePart(g, list, 'glow', { pos: at, life: 0.45, delay: d, size: 0.9 * k, size1: 1.9 * k, color: col1, op: 0.7, fadeIn: 0.05 });
    for (var i = 0; i < cnt(big ? 18 : 11); i++) {
      ePart(g, list, 'shard', {
        pos: at, vel: eDir(1.1).multiplyScalar(rnd(2.4, 4.4) * k),
        life: rnd(0.45, 0.8), delay: d, size: rnd(0.2, 0.36) * k, size1: 0.12,
        grav: 5, drag: 0.8, align: true, blend: 'normal', fadeIn: 0
      });
    }
    for (var m = 0; m < cnt(big ? 6 : 4); m++) {
      ePart(g, list, 'mist', {
        pos: at, vel: eDir(0.4).multiplyScalar(rnd(0.4, 0.9)),
        life: rnd(0.6, 0.9), delay: d + 0.04, size: 0.4 * k, size1: 1.3 * k,
        op: 0.55, blend: 'normal', order: 19, rot: rnd(0, 6)
      });
    }
    for (var s = 0; s < cnt(big ? 10 : 6); s++) {
      ePart(g, list, 'snow', {
        pos: at.clone().add(new (T().Vector3)(rnd(-0.5, 0.5), rnd(-0.2, 0.5), 0).multiplyScalar(k)),
        delay: d + rnd(0.05, 0.2), vel: new (T().Vector3)(rnd(-0.3, 0.3), rnd(-0.5, -0.15), 0),
        life: rnd(0.9, 1.4), size: rnd(0.09, 0.16) * k, spin: rnd(-3, 3), rot: rnd(0, 6), fadeIn: 0.15
      });
    }
  }

  /* ════════════════════════════════════════════════════════════
     3. เอฟเฟกต์ทั้ง 15 อาชีพ (ไต่ความอลังการตาม Tier 1 → 4)
     ════════════════════════════════════════════════════════════ */
  function makeCastBase(cls, feet, tip, crit) {
    var m = metaOf(cls), tier = m.tier, t = T();
    var scale = 0.85 + tier * 0.18 + (crit ? 0.18 : 0);
    return eFx(0.65 + tier * 0.08, function (g, list) {
      // วงเวทใต้เท้าตามระดับคลาส (Tier 1 = วงแหวน, Tier 2 = วงแหวนคู่, Tier 3-4 = วงเวทเต็มรูปแบบ)
      if (tier >= 3) {
        var sealKind = cls === 'solaris' || cls === 'saint' ? 'solarSeal' : (cls === 'beacon' ? 'compassRose' : 'magicCircle');
        eSeal(g, list, feet, sealKind, m.c1, 0.45 * scale, 1.35 * scale, 0.65, 0, 1.9);
      } else {
        eSeal(g, list, feet, 'ring', m.c1, 0.35 * scale, 1.05 * scale, 0.5, 0, 1.2);
      }
      if (tier === 4) {
        eSeal(g, list, feet, 'ring', m.c2, 0.55 * scale, 1.65 * scale, 0.62, 0.04, -2.4);
      }
      // ประกายที่ปลายคทา
      ePart(g, list, tier >= 3 ? 'star8' : 'spark', {
        pos: tip, life: 0.36, size: 0.25 * scale, size1: 0.85 * scale, color: m.c2, op: 0.95, spin: 3
      });
      ePart(g, list, 'glow', {
        pos: tip, life: 0.4, size: 0.2 * scale, size1: 1.05 * scale, color: m.c1, op: 0.88
      });
      // ลายเซ็นเฉพาะคลาสตอนร่าย
      var orbN = cnt(4 + tier * 2);
      for (var i = 0; i < orbN; i++) {
        var a = (i / orbN) * Math.PI * 2;
        var pk = 'spark';
        if (cls === 'arcanist' || cls === 'pyre' || cls === 'solaris') pk = 'flame';
        else if (cls === 'everflame') pk = i % 2 ? 'quillFeather' : 'flame';
        else if (cls === 'warden') pk = i % 2 ? 'shard' : 'snow';
        else if (cls === 'aegis' || cls === 'citadel') pk = i % 2 ? 'hexShield' : 'shard';
        else if (cls === 'mirrorguard') pk = 'mirrorShard';
        else if (cls === 'cadence' || cls === 'maestro') pk = i % 2 ? 'note1' : 'note2';
        else if (cls === 'hexbard') pk = i % 2 ? 'runeGlyph' : 'quillFeather';
        else if (cls === 'mercy' || cls === 'saint') pk = i % 2 ? 'quillFeather' : 'runeLetter';
        else if (cls === 'beacon') pk = i % 2 ? 'star8' : 'spark';
        else if (cls === 'novice') pk = 'runeLetter';

        ePart(g, list, pk, {
          pos: feet.clone().add(new t.Vector3(Math.cos(a) * 0.45, 0.12, Math.sin(a) * 0.28)),
          vel: new t.Vector3(-Math.cos(a) * 0.25, rnd(0.8, 1.5), 0),
          life: rnd(0.38, 0.58), delay: i * 0.02,
          size: (0.16 + tier * 0.03) * (crit ? 1.2 : 1), size1: 0.06,
          color: pk === 'flame' || pk === 'shard' ? '#ffffff' : (i % 2 ? m.c1 : m.c2),
          rot: rnd(-0.4, 0.4), spin: rnd(-2.5, 2.5), fadeIn: 0.1
        });
      }
      if (tier === 4 && crit) {
        ePart(g, list, 'slashArc', {
          pos: tip, life: 0.28, sx0: 0.4, sx1: 1.25, sy0: 0.28, sy1: 0.55,
          color: m.c2, rot: rnd(-0.4, 0.4), op: 0.9
        });
      }
    });
  }

  function makeBoltBase(cls, from, to, dur, crit) {
    var m = metaOf(cls), tier = m.tier, t = T();
    var k = (0.85 + tier * 0.14) * (crit ? 1.25 : 1);
    var head = [
      { kind: 'glow', size: 0.72 * k, color: m.c1, op: 0.92 },
      { kind: 'glow', size: 0.32 * k, color: '#ffffff', op: 1 }
    ];
    var trailKind = 'spark';
    if (cls === 'novice') {
      head.push({ kind: 'star8', size: 0.52 * k, color: m.c2, spin: 8 });
      trailKind = 'runeLetter';
    } else if (cls === 'arcanist' || cls === 'pyre') {
      head.push({ kind: 'flame', size: 0.85 * k, rotOffset: Math.PI / 2 });
      trailKind = 'flame';
    } else if (cls === 'solaris') {
      head.push({ kind: 'sunDisc', size: 0.88 * k, color: m.c2, spin: 6 });
      head.push({ kind: 'slashArc', sx: 1.05 * k, sy: 0.45 * k, color: m.c1, rotOffset: -Math.PI / 2 });
      trailKind = 'ember';
    } else if (cls === 'everflame') {
      head.push({ kind: 'quillFeather', size: 0.86 * k, color: m.c2, rotOffset: -Math.PI / 2 });
      trailKind = 'flame';
    } else if (cls === 'warden') {
      head.push({ kind: 'shard', size: 0.95 * k, blend: 'normal', rotOffset: -Math.PI / 2 });
      trailKind = 'snow';
    } else if (cls === 'aegis' || cls === 'citadel') {
      head.push({ kind: 'hexShield', size: 0.78 * k, color: m.c2, spin: 4 });
      head.push({ kind: 'shard', size: 0.85 * k, blend: 'normal', rotOffset: -Math.PI / 2 });
      trailKind = 'hexShield';
    } else if (cls === 'mirrorguard') {
      head.push({ kind: 'mirrorShard', size: 0.9 * k, color: m.c2, rotOffset: -Math.PI / 2 });
      head.push({ kind: 'slashArc', sx: 1.0 * k, sy: 0.42 * k, color: '#ffffff', rotOffset: -Math.PI / 2 });
      trailKind = 'mirrorShard';
    } else if (cls === 'cadence' || cls === 'maestro') {
      head.push({ kind: cls === 'maestro' ? 'treble' : 'note2', size: 0.72 * k, color: m.c2, spin: 3 });
      trailKind = 'note1';
    } else if (cls === 'hexbard') {
      head.push({ kind: 'runeGlyph', size: 0.75 * k, color: m.c2, spin: 5 });
      trailKind = 'quillFeather';
    } else if (cls === 'mercy') {
      head.push({ kind: 'quillFeather', size: 0.72 * k, color: m.c2, rotOffset: -Math.PI / 2 });
      trailKind = 'spark';
    } else if (cls === 'saint') {
      head.push({ kind: 'holyBook', size: 0.78 * k, color: m.c2 });
      trailKind = 'runeLetter';
    } else if (cls === 'beacon') {
      head.push({ kind: 'star8', size: 0.82 * k, color: m.c2, spin: 5 });
      head.push({ kind: 'beam', sx: 0.34 * k, sy: 1.15 * k, color: m.c1, rotOffset: -Math.PI / 2 });
      trailKind = 'spark';
    }

    return eFx(dur + 0.14, function (g, list) {
      return eTraveler(g, list, {
        from: from, to: to, dur: dur, k: 1, head: head, interval: tier >= 3 ? 0.015 : 0.022,
        trail: function (pos, dir, ang) {
          var back = dir.clone().multiplyScalar(-rnd(0.35, 0.9));
          ePart(g, list, trailKind, {
            pos: pos.clone().add(new t.Vector3(rnd(-0.08, 0.08), rnd(-0.08, 0.08), 0).multiplyScalar(k)),
            vel: back.add(new t.Vector3(0, rnd(-0.2, 0.5), 0)),
            life: rnd(0.24, 0.42), size: 0.28 * k, size1: 0.06 * k,
            color: trailKind === 'flame' ? '#ffffff' : (Math.random() < 0.5 ? m.c1 : m.c2),
            rot: ang - Math.PI / 2 + rnd(-0.3, 0.3), spin: rnd(-4, 4), fadeIn: 0.04
          });
          if (tier >= 3 && Math.random() < 0.45) {
            ePart(g, list, 'ring', {
              pos: pos.clone(), life: 0.22, size: 0.15 * k, size1: 0.55 * k, color: m.c1, op: 0.65, fadeIn: 0.02
            });
          }
        }
      });
    });
  }

  function makeImpactBase(cls, at, big, heroFeet) {
    var m = metaOf(cls), tier = m.tier, t = T();
    var k = (0.85 + tier * 0.15) * (big ? 1.35 : 1);
    return eFx(0.6 + tier * 0.08, function (g, list) {
      if (cls === 'arcanist' || cls === 'pyre' || cls === 'solaris' || cls === 'everflame') {
        eFireBurst(g, list, at, big || tier >= 3, 0, m.c1, m.c2);
        if (cls === 'solaris') {
          ePart(g, list, 'star8', { pos: at, life: 0.38, size: 0.6 * k, size1: 2.3 * k, color: '#fff8cc', spin: 4, fadeIn: 0 });
        }
        if (cls === 'everflame' && heroFeet) {
          // สะเก็ดอุ่นลอยฟื้นพลังเล็ก ๆ ฝั่งฮีโร่
          for (var i = 0; i < cnt(4); i++) {
            ePart(g, list, 'quillFeather', {
              pos: heroFeet.clone().add(new t.Vector3(rnd(-0.35, 0.35), rnd(0.2, 0.9), 0)),
              vel: new t.Vector3(0, rnd(0.4, 0.8), 0), life: 0.55, size: 0.22, size1: 0.08, color: m.c2, spin: rnd(-2, 2)
            });
          }
        }
        return;
      }
      if (cls === 'warden' || cls === 'aegis' || cls === 'citadel' || cls === 'mirrorguard') {
        eIceBurst(g, list, at, big || tier >= 3, 0, m.c1, m.c2);
        if (cls === 'aegis' || cls === 'citadel') {
          ePart(g, list, 'hexShield', { pos: at, life: 0.42, size: 0.45 * k, size1: 1.55 * k, color: m.c2, op: 0.88, spin: 1.5 });
        }
        if (cls === 'mirrorguard') {
          ePart(g, list, 'slashArc', { pos: at, life: 0.28, sx0: 0.6 * k, sx1: 1.9 * k, sy0: 0.35 * k, sy1: 0.7 * k, color: '#ffffff', rot: rnd(-0.7, 0.7) });
          for (var j = 0; j < cnt(8); j++) {
            ePart(g, list, 'mirrorShard', {
              pos: at, vel: eDir(1).multiplyScalar(rnd(2.2, 4.0) * k), life: 0.48, size: 0.24 * k, size1: 0.08,
              color: j % 2 ? '#ffffff' : m.c1, spin: rnd(-6, 6), rot: rnd(0, 6)
            });
          }
        }
        return;
      }
      // กลุ่มเวทอักษร / ดนตรี / ศักดิ์สิทธิ์ / นำทาง
      var pk = 'spark';
      if (cls === 'cadence' || cls === 'maestro') pk = Math.random() < 0.5 ? 'note1' : 'note2';
      else if (cls === 'hexbard') pk = 'runeGlyph';
      else if (cls === 'mercy' || cls === 'saint') pk = 'quillFeather';
      else if (cls === 'novice') pk = 'runeLetter';
      else if (cls === 'beacon') pk = 'star8';
      eBurst(g, list, at, { k: k, c1: m.c1, c2: m.c2, count: 8 + tier * 3, partKind: pk, grav: 1.2 });
      if (cls === 'hexbard') {
        ePart(g, list, 'slashArc', { pos: at, life: 0.28, sx0: 0.5 * k, sx1: 1.65 * k, sy0: 0.3 * k, sy1: 0.6 * k, color: m.c2, rot: rnd(-0.6, 0.6) });
      }
    });
  }

  /* ── ท่าไม้ตายทั้ง 15 อาชีพ (ความอลังการแยกชัดเจนตาม Tier 1..4) ── */
  function makeUlt(cls, at, heroFeet, mobH, staffPos, heroH) {
    var m = metaOf(cls), t = T();
    mobH = mobH || 2.0;
    heroH = heroH || 1.6;
    var foeCenter = new t.Vector3(at.x, mobH * 0.48, at.z);
    var heroCenter = new t.Vector3(heroFeet.x, heroH * 0.52, heroFeet.z);

    /* TIER 1 · novice: อักษราวินาศ (3 ลำแสง + ประกายอักษรสีทอง) */
    if (cls === 'novice') {
      return eFx(1.15, function (g, list) {
        eSeal(g, list, heroFeet, 'ring', m.c1, 0.5, 1.3, 0.7, 0, 2);
        eSeal(g, list, at, 'ring', m.c1, 0.4, 1.8, 0.85, 0.1, -2);
        for (var i = 0; i < 3; i++) {
          var d = i * 0.16;
          var pos = new t.Vector3(at.x + (i - 1) * 0.32, mobH * 0.55 + (i % 2 ? 0.15 : -0.1), at.z);
          ePart(g, list, 'beam', {
            pos: pos.clone().add(new t.Vector3(0, 1.2, 0)), life: 0.38, delay: d,
            sx0: 0.38, sx1: 0.08, sy0: 3.4, sy1: 3.8, color: i === 1 ? '#ffffff' : m.c1, op: 0.95, fadeIn: 0.05
          });
          eBurst(g, list, pos, { k: 0.9, delay: d + 0.05, c1: m.c1, c2: m.c2, count: 9, partKind: 'runeLetter', grav: 1.5 });
        }
      });
    }

    /* TIER 2 · arcanist: มหาอักษราลัย (ฝนอุกกาบาตเพลิง 6 ลูก) */
    if (cls === 'arcanist') {
      return eFx(1.45, function (g, list) {
        var ticks = [];
        for (var i = 0; i < 6; i++) {
          var land = new t.Vector3(at.x + 0.18 + (i - 2.5) * 0.25 + rnd(-0.08, 0.08), 0.35 + rnd(0, 0.5), at.z + rnd(-0.28, 0.28));
          var sky = land.clone().add(new t.Vector3(1.8, 6.2, 0));
          ticks.push(eTraveler(g, list, {
            from: sky, to: land, t0: i * 0.12, dur: 0.38, k: 1.15,
            head: [
              { kind: 'glow', size: 0.85, color: '#ffc46b' },
              { kind: 'flame', size: 0.92, rotOffset: Math.PI / 2 },
              { kind: 'glow', size: 0.36, color: '#fffbe8' }
            ],
            trail: function (p, dir) {
              ePart(g, list, 'flame', {
                pos: p.clone(), vel: dir.clone().multiplyScalar(-0.7), life: 0.28, size: 0.52, size1: 0.08, fadeIn: 0.04
              });
            },
            onHit: function (p) { eFireBurst(g, list, p, false, 0, m.c1, m.c2); }
          }));
        }
        for (var f = 0; f < cnt(18); f++) {
          var a = rnd(0, Math.PI * 2), r = rnd(0.1, 1.4);
          ePart(g, list, 'flame', {
            pos: new t.Vector3(at.x + Math.cos(a) * r, 0.06, at.z + Math.sin(a) * r * 0.5),
            vel: new t.Vector3(0, rnd(0.8, 1.5), 0), life: rnd(0.45, 0.75), delay: rnd(0.45, 0.95),
            size: rnd(0.35, 0.58), size1: 0.08, grav: -1, rot: rnd(-0.2, 0.2)
          });
        }
        return function (time) { for (var k = 0; k < ticks.length; k++) ticks[k](time); };
      });
    }

    /* TIER 2 · warden: กำแพงอักษร (ผลึกน้ำแข็ง 8 แท่งปะทุแล้วแตก) */
    if (cls === 'warden') {
      return eFx(1.45, function (g, list) {
        var spikes = [], shattered = false;
        for (var i = 0; i < 8; i++) {
          var a = Math.PI * (1.02 + (i / 7) * 0.96), r = rnd(0.5, 0.8) * mobH;
          var pos = new t.Vector3(at.x + Math.cos(a) * r, 0, at.z + Math.sin(a) * r * 0.5 - 0.08);
          var sp = ePart(g, list, 'shard', {
            pos: pos, life: 0.98, delay: i * 0.035, size: 0.01, size1: 0.01, keep: true, fp: 0, fadeIn: 0,
            blend: 'normal', center: [0.5, 0.03], rot: -Math.cos(a) * 0.35, depth: true, order: -1
          });
          sp.userData.big = rnd(1.1, 1.55) * mobH * (1 - Math.abs(Math.cos(a)) * 0.3);
          spikes.push(sp);
        }
        for (var h = 0; h < cnt(10); h++) {
          ePart(g, list, 'spark', {
            pos: heroFeet.clone().add(new t.Vector3(rnd(-0.45, 0.45), rnd(0.1, 1.2), 0)),
            vel: new t.Vector3(0, rnd(0.4, 0.9), 0), life: rnd(0.5, 0.8), delay: rnd(0.2, 0.85),
            size: rnd(0.22, 0.36), size1: 0.05, color: m.c2, fadeIn: 0.25
          });
        }
        return function (time) {
          for (var i = 0; i < spikes.length; i++) {
            var s = spikes[i], u = s.userData, q = Math.max(0, Math.min(1, (time - i * 0.035) / 0.2));
            var grow = 1 - Math.pow(1 - q, 3);
            u.sx0 = u.sx1 = u.sy0 = u.sy1 = Math.max(0.01, u.big * grow);
          }
          if (!shattered && time > 0.82) {
            shattered = true;
            for (var j = 0; j < spikes.length; j++) {
              var c = spikes[j].position.clone().add(new t.Vector3(0, spikes[j].userData.big * 0.45, 0));
              spikes[j].userData.life = 0;
              for (var f = 0; f < cnt(3); f++) {
                ePart(g, list, 'shard', {
                  pos: c.clone(), vel: eDir(1).multiplyScalar(rnd(1.8, 3.4)),
                  life: rnd(0.4, 0.68), size: rnd(0.2, 0.34), size1: 0.1, grav: 5, align: true, blend: 'normal', fadeIn: 0
                });
              }
            }
            eIceBurst(g, list, foeCenter, true, 0, m.c1, m.c2);
          }
        };
      });
    }

    /* TIER 3 · pyre: อัคนีประลัยกัลป์ (เสาเพลิงภูเขาไฟ + วงเวทเพลิง + ระเบิดแมกมา) */
    if (cls === 'pyre') {
      return eFx(1.65, function (g, list) {
        eSeal(g, list, at, 'magicCircle', m.c1, 0.6, 2.5, 1.35, 0, 2.4);
        eSeal(g, list, at, 'ring', m.c2, 0.5, 2.8, 1.1, 0.2, -3);
        // เสาเพลิงหมุนวน 2 ชั้น
        ePart(g, list, 'pillarFire', {
          pos: new t.Vector3(at.x, 1.65, at.z), life: 1.1, delay: 0.14,
          sx0: 0.5, sx1: 1.85, sy0: 0.8, sy1: 4.2, color: m.c1, op: 0.95, fadeIn: 0.12
        });
        ePart(g, list, 'pillarFire', {
          pos: new t.Vector3(at.x, 1.65, at.z + 0.05), life: 0.95, delay: 0.18,
          sx0: 0.3, sx1: 1.05, sy0: 0.6, sy1: 4.0, color: '#fff3c4', op: 0.9, fadeIn: 0.12
        });
        // ริ้วเพลิงพุ่งเป็นเกลียวรอบเสาไฟ
        for (var i = 0; i < cnt(16); i++) {
          ePart(g, list, 'flame', {
            pos: at.clone(), life: 0.95, delay: 0.14 + i * 0.03,
            size: rnd(0.42, 0.68), size1: 0.14, color: '#ffffff',
            orbit: { cx: at.x, cy: 0.25, cz: at.z, r0: 0.95, r1: 0.35, a0: (i / 16) * Math.PI * 2, speed: 6.5, ySpeed: 2.8 },
            fadeIn: 0.1
          });
        }
        eFireBurst(g, list, foeCenter, true, 0.24, m.c1, m.c2);
        eFireBurst(g, list, foeCenter.clone().add(new t.Vector3(0, 0.35, 0)), true, 0.65, '#ff3b1f', '#ffe899');
        arenaFlash(m.c1, 3, 280);
      });
    }

    /* TIER 3 · cadence: บทขานอสงไขย (คลื่นเสียง 6 จังหวะ + โน้ตดนตรีพุ่งทะยาน) */
    if (cls === 'cadence') {
      return eFx(1.65, function (g, list) {
        eSeal(g, list, heroFeet, 'magicCircle', m.c1, 0.5, 1.7, 1.3, 0, 2.2);
        eSeal(g, list, at, 'magicCircle', m.c1, 0.6, 2.4, 1.4, 0.05, -2.2);
        for (var i = 0; i < 6; i++) {
          var d = i * 0.15;
          var pos = new t.Vector3(at.x, 0.25 + i * 0.24, at.z);
          ePart(g, list, 'ring', {
            pos: pos, life: 0.55, delay: d, size: 0.35, size1: 2.35, color: i % 2 ? m.c2 : m.c1, op: 0.92, fadeIn: 0.05
          });
          ePart(g, list, i % 2 ? 'note1' : 'note2', {
            pos: foeCenter.clone().add(new t.Vector3(rnd(-0.4, 0.4), -0.3, 0)),
            life: 0.85, delay: d, size: 0.34, size1: 0.14, color: i % 2 ? '#ffffff' : m.c2,
            orbit: { cx: at.x, cy: 0.3 + i * 0.1, cz: at.z, r0: 0.45, r1: 1.55, a0: i * 1.05, speed: 4.5, ySpeed: 2.1 }
          });
        }
        eBurst(g, list, foeCenter, { k: 1.35, delay: 0.72, c1: m.c1, c2: m.c2, count: 16, partKind: 'note2', grav: 0.6 });
        arenaFlash(m.c1, 3, 550);
      });
    }

    /* TIER 3 · aegis: ปราการอนันต์ (กำแพงรูนหกเหลี่ยม 6 แผงบีบอัด + โดมพิทักษ์ฮีโร่) */
    if (cls === 'aegis') {
      return eFx(1.65, function (g, list) {
        eSeal(g, list, at, 'magicCircle', m.c1, 0.6, 2.35, 1.3, 0, 1.6);
        eSeal(g, list, heroFeet, 'hexShield', m.c2, 0.5, 1.55, 1.35, 0.1, -1.2);
        var walls = [], crushed = false;
        for (var i = 0; i < 6; i++) {
          var ang = (i / 6) * Math.PI * 2;
          var w = ePart(g, list, 'hexShield', {
            pos: new t.Vector3(at.x + Math.cos(ang) * 1.35, 0.75, at.z + Math.sin(ang) * 0.65),
            life: 1.1, delay: i * 0.04, size: 0.85, size1: 0.95, color: i % 2 ? m.c1 : m.c2,
            op: 0.9, fadeIn: 0.15, keep: true, order: Math.sin(ang) < 0 ? -1 : 21
          });
          w.userData.ang = ang;
          walls.push(w);
        }
        // โดมโล่ฝั่งฮีโร่
        ePart(g, list, 'hexShield', {
          pos: heroCenter, life: 1.15, delay: 0.2, size: 0.8, size1: 1.9, color: m.c2, op: 0.75, spin: 0.8, keep: true, order: 21
        });
        return function (time) {
          var close = time < 0.55 ? 0 : Math.min(1, (time - 0.55) / 0.25);
          for (var i = 0; i < walls.length; i++) {
            var w = walls[i], a = w.userData.ang + time * 1.2;
            var rad = 1.35 - close * 1.15;
            w.position.set(at.x + Math.cos(a) * rad, 0.7 + (1 - close) * 0.25, at.z + Math.sin(a) * rad * 0.55);
          }
          if (!crushed && time > 0.78) {
            crushed = true;
            eIceBurst(g, list, foeCenter, true, 0, m.c1, m.c2);
            arenaFlash(m.c1, 3, 120);
          }
        };
      });
    }

    /* TIER 3 · mercy: แสงอภัยอักษร (ลำแสงศักดิ์สิทธิ์ + ขนนกแสง + ออร่าฟื้นพลัง) */
    if (cls === 'mercy') {
      return eFx(1.65, function (g, list) {
        eSeal(g, list, at, 'magicCircle', m.c1, 0.5, 2.3, 1.4, 0, 1.5);
        eSeal(g, list, heroFeet, 'ring', m.c2, 0.4, 1.6, 1.3, 0.1, 2.0);
        ePart(g, list, 'beam', {
          pos: new t.Vector3(at.x, 2.0, at.z), life: 1.15, delay: 0.1,
          sx0: 0.4, sx1: 1.65, sy0: 4.5, sy1: 4.8, color: m.c1, op: 0.85, fadeIn: 0.15
        });
        ePart(g, list, 'beam', {
          pos: new t.Vector3(at.x, 2.0, at.z + 0.04), life: 1.05, delay: 0.14,
          sx0: 0.2, sx1: 0.78, sy0: 4.5, sy1: 4.8, color: '#ffffff', op: 0.92, fadeIn: 0.15
        });
        for (var i = 0; i < 4; i++) {
          ePart(g, list, 'ring', {
            pos: new t.Vector3(at.x, 0.3 + i * 0.45, at.z), life: 0.85, delay: 0.12 + i * 0.12,
            size: 0.35, size1: 2.25, color: i % 2 ? '#ffffff' : m.c2, op: 0.85
          });
        }
        for (var f = 0; f < cnt(16); f++) {
          var isHero = f < 6;
          var base = isHero ? heroFeet : at;
          ePart(g, list, 'quillFeather', {
            pos: base.clone().add(new t.Vector3(rnd(-0.7, 0.7), isHero ? rnd(0.1, 0.5) : rnd(1.8, 3.0), 0)),
            vel: new t.Vector3(rnd(-0.3, 0.3), isHero ? rnd(0.7, 1.3) : rnd(-1.4, -0.6), 0),
            life: rnd(0.8, 1.25), delay: rnd(0.1, 0.65), size: rnd(0.22, 0.36), size1: 0.12,
            color: f % 2 ? m.c1 : m.c2, spin: rnd(-2.5, 2.5)
          });
        }
        eBurst(g, list, foeCenter, { k: 1.25, delay: 0.35, c1: m.c1, c2: m.c2, count: 14, partKind: 'spark', grav: -0.5 });
      });
    }

    /* ═══════════ TIER 4 · อาคมราชันย์ (อลังการสุดขีด มีชิ้นงานเฉพาะตัว) ═══════════ */

    /* TIER 4 · solaris: สุริยันพิพากษา (ตราตะวัน + ดวงอาทิตย์จำลองกลางเวหา + 5 ลำแสงพิพากษา + ซูเปอร์โนวา) */
    if (cls === 'solaris') {
      return eFx(1.95, function (g, list) {
        eSeal(g, list, at, 'solarSeal', m.c1, 0.7, 2.95, 1.75, 0, 2.0);
        eSeal(g, list, at, 'ring', m.c2, 0.5, 3.2, 1.65, 0.08, -2.5);
        // ดวงอาทิตย์จำลองลอยเหนือศัตรู แล้วร่วงลงกระแทก
        var sun = ePart(g, list, 'sunDisc', {
          pos: new t.Vector3(at.x, mobH * 1.45 + 1.0, at.z), life: 1.25, delay: 0.08,
          size: 0.3, size1: 1.95, color: m.c2, op: 1, spin: 2.2, keep: true, order: 22
        });
        ePart(g, list, 'ring', {
          pos: new t.Vector3(at.x, mobH * 1.45 + 1.0, at.z), life: 1.05, delay: 0.12,
          size: 0.5, size1: 2.7, color: m.c1, op: 0.85, spin: -3.5, keep: true
        });
        // 5 ลำแสงสุริยะฟาดลงมาต่อเนื่อง (ตรงกับ hits: 5)
        for (var i = 0; i < 5; i++) {
          var d = 0.22 + i * 0.14;
          var bx = at.x + (i - 2) * 0.28;
          ePart(g, list, 'beam', {
            pos: new t.Vector3(bx, 1.85, at.z + 0.05), life: 0.42, delay: d,
            sx0: 0.55, sx1: 0.12, sy0: 4.8, sy1: 5.0, color: i % 2 ? '#ffffff' : m.c1, op: 0.96, fadeIn: 0.04
          });
          eFireBurst(g, list, new t.Vector3(bx, 0.45 + (i % 2) * 0.4, at.z), false, d + 0.06, m.c1, m.c2);
        }
        // ซูเปอร์โนวาปิดท้าย
        eFireBurst(g, list, foeCenter, true, 0.98, '#ffb300', '#fff9d6');
        ePart(g, list, 'star8', {
          pos: foeCenter, life: 0.55, delay: 0.96, size: 0.5, size1: 3.4, color: '#fffbe6', op: 1, spin: 3, fadeIn: 0.04
        });
        arenaFlash(m.c1, 4, 920);
        return function (time) {
          if (time > 0.78 && time < 1.05) {
            var q = (time - 0.78) / 0.27;
            sun.position.y = (mobH * 1.45 + 1.0) * (1 - q) + foeCenter.y * q;
          }
        };
      });
    }

    /* TIER 4 · everflame: เปลวนิรันดร์ (ปีกวิหคเพลิงคู่สยายเต็มจอ + พายุขนนกเพลิง + เสาไฟคืนชีพ) */
    if (cls === 'everflame') {
      return eFx(1.95, function (g, list) {
        eSeal(g, list, heroFeet, 'solarSeal', m.c1, 0.5, 2.1, 1.6, 0, 1.8);
        eSeal(g, list, at, 'magicCircle', m.c1, 0.6, 2.85, 1.75, 0.08, -2.2);
        // ปีกฟีนิกซ์คู่ยักษ์สยายหลังฮีโร่!
        eTwinWings(g, list, heroCenter, m.c1, m.c2, 1.45, 0.06, 1.35, -1);
        // เสาเพลิงคืนชีพฝั่งศัตรู
        ePart(g, list, 'pillarFire', {
          pos: new t.Vector3(at.x, 1.8, at.z), life: 1.15, delay: 0.28,
          sx0: 0.55, sx1: 2.25, sy0: 1.0, sy1: 4.8, color: m.c1, op: 0.95, fadeIn: 0.1
        });
        // ฝูงขนนกเพลิงพุ่งจากปีกข้ามสนามเข้ากระแทกศัตรู
        for (var i = 0; i < cnt(16); i++) {
          var p0 = heroCenter.clone().add(new t.Vector3(rnd(-0.4, 0.4), rnd(-0.2, 0.7), 0));
          var p1 = foeCenter.clone().add(new t.Vector3(rnd(-0.55, 0.55), rnd(-0.3, 0.6), 0));
          var dir = new t.Vector3().subVectors(p1, p0);
          var dist = dir.length();
          ePart(g, list, 'quillFeather', {
            pos: p0, vel: dir.normalize().multiplyScalar(dist / 0.42),
            life: 0.45, delay: 0.18 + i * 0.035, size: 0.46, size1: 0.34,
            color: i % 2 ? m.c2 : m.c1, align: true, fadeIn: 0.05
          });
        }
        eFireBurst(g, list, foeCenter, true, 0.45, m.c1, m.c2);
        eFireBurst(g, list, foeCenter.clone().add(new t.Vector3(0, 0.3, 0)), true, 0.85, '#ff4500', '#ffe49e');
        // ละอองขนนกรักษาฮีโร่ (heal: 0.15)
        for (var h = 0; h < cnt(10); h++) {
          ePart(g, list, 'quillFeather', {
            pos: heroFeet.clone().add(new t.Vector3(rnd(-0.7, 0.7), rnd(0.1, 0.6), 0)),
            vel: new t.Vector3(0, rnd(0.7, 1.3), 0), life: 0.95, delay: 0.55 + h * 0.05,
            size: 0.28, size1: 0.12, color: m.c2, spin: rnd(-3, 3)
          });
        }
        arenaFlash(m.c1, 4, 820);
      });
    }

    /* TIER 4 · maestro: ซิมโฟนีสวรรค์ (ตราคอนสเตลเลชัน + กุญแจซอลกลางฟ้า + 7 ลำแสงซิมโฟนี) */
    if (cls === 'maestro') {
      return eFx(1.95, function (g, list) {
        eSeal(g, list, heroFeet, 'magicCircle', m.c2, 0.5, 2.0, 1.65, 0, 2.2);
        eSeal(g, list, at, 'magicCircle', m.c1, 0.7, 2.95, 1.75, 0.05, -2.6);
        ePart(g, list, 'treble', {
          pos: new t.Vector3(at.x, mobH + 1.0, at.z), life: 1.4, delay: 0.06,
          size: 0.4, size1: 1.45, color: m.c2, op: 0.95, fadeIn: 0.15, keep: true, order: 22
        });
        // 7 ลำแสงซิมโฟนีซัดเป็นจังหวะเร็ว (hits: 7)
        for (var i = 0; i < 7; i++) {
          var d = 0.16 + i * 0.11;
          var bx = at.x + Math.sin(i * 1.1) * 0.75;
          ePart(g, list, 'beam', {
            pos: new t.Vector3(bx, 1.85, at.z), life: 0.34, delay: d,
            sx0: 0.42, sx1: 0.08, sy0: 4.6, sy1: 4.9, color: i % 2 ? m.c2 : m.c1, op: 0.95, fadeIn: 0.03
          });
          ePart(g, list, i % 2 ? 'note1' : 'note2', {
            pos: new t.Vector3(bx, 0.45, at.z), life: 0.85, delay: d,
            size: 0.36, size1: 0.16, color: i % 2 ? '#ffffff' : m.c2,
            orbit: { cx: at.x, cy: 0.35 + i * 0.12, cz: at.z, r0: 0.5, r1: 1.7, a0: i * 0.9, speed: 5.5, ySpeed: 2.2 }
          });
          ePart(g, list, 'ring', {
            pos: new t.Vector3(at.x, 0.2 + i * 0.22, at.z), life: 0.45, delay: d,
            size: 0.35, size1: 2.4, color: i % 2 ? m.c1 : m.c2, op: 0.88
          });
        }
        eBurst(g, list, foeCenter, { k: 1.75, delay: 0.95, c1: m.c1, c2: m.c2, count: 22, partKind: 'star8', grav: 0.5 });
        arenaFlash(m.c1, 4, 920);
      });
    }

    /* TIER 4 · hexbard: บทกวีต้องสาป (วงอักขระต้องสาป 6 ใบหมุนบีบ + รอยฟันปากกาขนนก 6 จังหวะ) */
    if (cls === 'hexbard') {
      return eFx(1.9, function (g, list) {
        eSeal(g, list, at, 'magicCircle', m.c1, 0.65, 2.85, 1.7, 0, -2.8);
        // อักขระต้องสาป 6 แผ่นหมุนวนบีบเข้าหาศัตรู
        for (var i = 0; i < 6; i++) {
          ePart(g, list, 'runeGlyph', {
            pos: foeCenter, life: 1.05, delay: i * 0.04, size: 0.58, size1: 0.42,
            color: i % 2 ? m.c2 : m.c1, op: 0.95,
            orbit: { cx: at.x, cy: foeCenter.y + (i % 2 ? 0.25 : -0.15), cz: at.z, r0: 1.55, r1: 0.12, a0: (i / 6) * Math.PI * 2, speed: 4.8, ySpeed: 0 }
          });
        }
        // รอยฟันปากกาขนนกไขว้ 6 ครั้ง (hits: 6)
        for (var s = 0; s < 6; s++) {
          var d = 0.2 + s * 0.12;
          var rot = (s % 2 ? 0.65 : -0.65) + rnd(-0.25, 0.25);
          ePart(g, list, 'slashArc', {
            pos: foeCenter.clone().add(new t.Vector3(rnd(-0.25, 0.25), rnd(-0.25, 0.35), 0.1)),
            life: 0.32, delay: d, sx0: 0.7, sx1: 2.65, sy0: 0.45, sy1: 0.85,
            color: s % 2 ? '#ffffff' : m.c1, rot: rot, op: 0.96, fadeIn: 0.03
          });
          ePart(g, list, 'quillFeather', {
            pos: foeCenter, vel: eDir(1).multiplyScalar(rnd(1.8, 3.2)), life: 0.55, delay: d,
            size: 0.28, size1: 0.08, color: m.c2, spin: rnd(-5, 5)
          });
        }
        eBurst(g, list, foeCenter, { k: 1.7, delay: 0.92, c1: m.c1, c2: m.c2, count: 20, partKind: 'runeGlyph', grav: 1.0 });
        arenaFlash(m.c1, 4, 880);
      });
    }

    /* TIER 4 · citadel: ป้อมปราการนิรันดร์ (หอคอยปราการคริสตัลผุดล้อม + โดมปราการซ้อนฝั่งฮีโร่) */
    if (cls === 'citadel') {
      return eFx(1.9, function (g, list) {
        eSeal(g, list, at, 'magicCircle', m.c1, 0.7, 2.95, 1.7, 0, 1.4);
        eSeal(g, list, heroFeet, 'hexShield', m.c2, 0.6, 2.1, 1.7, 0.06, -1.4);
        // หอคอยผลึกยักษ์ 5 ป้อมผุดรอบศัตรู
        for (var i = 0; i < 5; i++) {
          var a = Math.PI * (0.95 + (i / 4) * 1.1);
          var rad = 1.05;
          var tx = at.x + Math.cos(a) * rad, tz = at.z + Math.sin(a) * rad * 0.45 - 0.12;
          ePart(g, list, 'castleTower', {
            pos: new t.Vector3(tx, 0, tz), life: 1.25, delay: i * 0.06,
            sx0: 0.55, sx1: 0.95, sy0: 0.1, sy1: 2.35, color: i % 2 ? m.c2 : m.c1,
            op: 0.94, fadeIn: 0.12, keep: true, center: [0.5, 0.02], blend: 'normal', depth: true, order: -1
          });
        }
        // โล่ปราการคู่ครอบฮีโร่ (shield: 4, heal: 0.32)
        ePart(g, list, 'hexShield', { pos: heroCenter, life: 1.35, delay: 0.12, size: 0.9, size1: 2.3, color: m.c1, op: 0.78, spin: 0.7, keep: true });
        ePart(g, list, 'hexShield', { pos: heroCenter, life: 1.25, delay: 0.22, size: 0.65, size1: 1.75, color: '#ffffff', op: 0.65, spin: -1.1, keep: true });
        // กระแทกสั่นสะเทือน 3 จังหวะ (hits: 3)
        for (var k = 0; k < 3; k++) {
          eIceBurst(g, list, foeCenter.clone().add(new t.Vector3((k - 1) * 0.3, 0, 0)), true, 0.32 + k * 0.25, m.c1, m.c2);
        }
        arenaFlash(m.c1, 4, 820);
      });
    }

    /* TIER 4 · mirrorguard: โล่สะท้อนพันคม (กระจกผลึก 8 บานล้อม + ลำแสงหักเหไขว้ + กระจกแตกพันคม) */
    if (cls === 'mirrorguard') {
      return eFx(1.9, function (g, list) {
        eSeal(g, list, at, 'magicCircle', m.c1, 0.65, 2.8, 1.65, 0, 2.8);
        eSeal(g, list, heroFeet, 'hexShield', m.c2, 0.5, 1.85, 1.5, 0.08, -1.8);
        // กระจกผลึก 8 บานลอยล้อมศัตรู
        for (var i = 0; i < 8; i++) {
          ePart(g, list, 'mirrorShard', {
            pos: foeCenter, life: 1.05, delay: i * 0.03, size: 0.68, size1: 0.55,
            color: i % 2 ? '#ffffff' : m.c1, op: 0.95,
            orbit: { cx: at.x, cy: foeCenter.y, cz: at.z, r0: 1.5, r1: 1.25, a0: (i / 8) * Math.PI * 2, speed: 3.4, ySpeed: 0 }
          });
        }
        // แสงหักเหไขว้ไปมาระหว่างกระจก (hits: 4)
        for (var s = 0; s < 8; s++) {
          var d = 0.22 + s * 0.08;
          ePart(g, list, 'slashArc', {
            pos: foeCenter.clone().add(new t.Vector3(rnd(-0.3, 0.3), rnd(-0.2, 0.35), 0.1)),
            life: 0.26, delay: d, sx0: 0.8, sx1: 2.8, sy0: 0.32, sy1: 0.58,
            color: s % 2 ? '#ffffff' : m.c1, rot: (s / 4) * Math.PI, op: 0.96, fadeIn: 0.02
          });
        }
        // แตกเป็นพันคมกระจกปิดท้าย
        eBurst(g, list, foeCenter, { k: 1.8, delay: 0.9, c1: m.c1, c2: '#ffffff', count: 24, partKind: 'mirrorShard', align: true, grav: 2.2 });
        ePart(g, list, 'star8', { pos: foeCenter, life: 0.48, delay: 0.88, size: 0.6, size1: 3.2, color: '#ffffff', spin: 4 });
        arenaFlash(m.c1, 4, 880);
      });
    }

    /* TIER 4 · saint: พรนักบุญ (ปีกเทวทูตสยายเต็มฟ้า + คัมภีร์ศักดิ์สิทธิ์ + เสาแสงชำระล้าง) */
    if (cls === 'saint') {
      return eFx(1.95, function (g, list) {
        eSeal(g, list, heroFeet, 'solarSeal', m.c1, 0.6, 2.25, 1.75, 0, 1.5);
        eSeal(g, list, at, 'solarSeal', m.c2, 0.65, 2.85, 1.75, 0.06, -1.6);
        // ปีกแสงสวรรค์คู่สยายหลังฮีโร่!
        eTwinWings(g, list, heroCenter, m.c1, '#ffffff', 1.55, 0.05, 1.45, -1);
        // คัมภีร์ศักดิ์สิทธิ์ลอยเปิดเหนือศัตรู
        ePart(g, list, 'holyBook', {
          pos: new t.Vector3(at.x, mobH + 1.05, at.z), life: 1.25, delay: 0.08,
          size: 0.45, size1: 1.35, color: m.c2, op: 0.98, keep: true, order: 22
        });
        // เสาแสงพิพากษาบริสุทธิ์
        ePart(g, list, 'beam', {
          pos: new t.Vector3(at.x, 2.1, at.z), life: 1.2, delay: 0.22,
          sx0: 0.5, sx1: 2.35, sy0: 5.0, sy1: 5.2, color: m.c1, op: 0.9, fadeIn: 0.1
        });
        ePart(g, list, 'beam', {
          pos: new t.Vector3(at.x, 2.1, at.z + 0.04), life: 1.1, delay: 0.26,
          sx0: 0.25, sx1: 1.15, sy0: 5.0, sy1: 5.2, color: '#ffffff', op: 0.95, fadeIn: 0.1
        });
        // วงแหวนอักษรศักดิ์สิทธิ์และขนนกโปรยลงมา
        for (var i = 0; i < cnt(14); i++) {
          ePart(g, list, i % 2 ? 'runeLetter' : 'quillFeather', {
            pos: foeCenter, life: 1.1, delay: 0.18 + i * 0.04, size: 0.36, size1: 0.14,
            color: i % 2 ? m.c1 : '#ffffff',
            orbit: { cx: at.x, cy: 2.4, cz: at.z, r0: 1.25, r1: 0.45, a0: (i / 14) * Math.PI * 2, speed: 3.2, ySpeed: -1.6 }
          });
        }
        eBurst(g, list, foeCenter, { k: 1.65, delay: 0.72, c1: m.c1, c2: '#ffffff', count: 20, partKind: 'star8', grav: -0.6 });
        arenaFlash(m.c1, 4, 720);
      });
    }

    /* TIER 4 · beacon: ประภาคารแห่งแสง (เข็มทิศดารา + ลำแสงประภาคารคู่ส่องกวาด + โนวาแสงนำทาง) */
    return eFx(1.95, function (g, list) {
      eSeal(g, list, at, 'compassRose', m.c1, 0.75, 3.1, 1.75, 0, 2.2);
      eSeal(g, list, heroFeet, 'compassRose', m.c2, 0.55, 2.1, 1.65, 0.08, -1.8);
      // หอคอยแสงประภาคาร
      ePart(g, list, 'beam', {
        pos: new t.Vector3(at.x, 2.15, at.z), life: 1.2, delay: 0.16,
        sx0: 0.45, sx1: 1.85, sy0: 5.0, sy1: 5.2, color: m.c1, op: 0.9, fadeIn: 0.1
      });
      // ลำแสงไฟฉายประภาคารกวาดซ้าย-ขวา
      ePart(g, list, 'lightCone', {
        pos: new t.Vector3(at.x, 2.25, at.z + 0.05), life: 1.15, delay: 0.18,
        sx0: 1.8, sx1: 3.1, sy0: 3.4, sy1: 4.2, color: m.c2, op: 0.72, rot: -0.55, spin: 1.15, keep: true
      });
      ePart(g, list, 'lightCone', {
        pos: new t.Vector3(at.x, 2.25, at.z + 0.05), life: 1.15, delay: 0.18,
        sx0: 1.8, sx1: 3.1, sy0: 3.4, sy1: 4.2, color: m.c1, op: 0.68, rot: 0.55, spin: -1.15, keep: true
      });
      // ดาวนำทางเหนือศัตรู
      ePart(g, list, 'star8', {
        pos: new t.Vector3(at.x, mobH + 1.1, at.z), life: 1.25, delay: 0.1,
        size: 0.5, size1: 1.65, color: m.c2, spin: 2.8, keep: true, order: 22
      });
      // แสงออโรร่าฟื้นพลังรอบฮีโร่ (heal: 0.45, shield: 2)
      for (var h = 0; h < cnt(12); h++) {
        ePart(g, list, h % 2 ? 'star8' : 'spark', {
          pos: heroFeet.clone().add(new t.Vector3(rnd(-0.65, 0.65), rnd(0.1, 0.6), 0)),
          vel: new t.Vector3(0, rnd(0.8, 1.5), 0), life: 0.95, delay: 0.25 + h * 0.05,
          size: 0.34, size1: 0.1, color: h % 2 ? m.c1 : m.c2, spin: 3
        });
      }
      eBurst(g, list, foeCenter, { k: 1.65, delay: 0.8, c1: m.c1, c2: m.c2, count: 22, partKind: 'star8', grav: 0.4 });
      arenaFlash(m.c1, 4, 800);
    });
  }

  function forClass(clsId) {
    var id = META[clsId] ? clsId : 'novice';
    return {
      cast: function (feet, tip, crit) { return makeCastBase(id, feet, tip, !!crit); },
      bolt: function (from, to, dur, crit) { return makeBoltBase(id, from, to, dur || 0.24, !!crit); },
      impact: function (at, big, heroFeet) { return makeImpactBase(id, at, !!big, heroFeet); },
      ult: function (at, heroFeet, mobH, staffPos, heroH) { return makeUlt(id, at, heroFeet, mobH, staffPos, heroH); }
    };
  }

  /* ════════════════════════════════════════════════════════════
     4. เอฟเฟกต์สกิลลายเซ็นคลาส 3 และคลาส 4 (3D Proc FX)
     ════════════════════════════════════════════════════════════ */
  function proc(kind, ctx) {
    var t = T();
    if (!t || !ctx) return null;
    var heroFeet = ctx.heroFeet || new t.Vector3(-1.55, 0, 1);
    var mobAt = ctx.mobAt || new t.Vector3(1.45, 0, -0.8);
    var mobCenter = ctx.mobCenter || new t.Vector3(mobAt.x, 1.0, mobAt.z);
    var heroCenter = ctx.heroCenter || new t.Vector3(heroFeet.x, 0.9, heroFeet.z);

    if (kind === 'burn') {
      return eFx(0.95, function (g, list) {
        if (ctx.ignite) eSeal(g, list, mobAt, 'ring', '#ff5a2c', 0.4, 1.55, 0.65, 0, 2);
        for (var i = 0; i < cnt(ctx.ignite ? 14 : 8); i++) {
          ePart(g, list, 'flame', {
            pos: mobAt.clone().add(new t.Vector3(rnd(-0.45, 0.45), rnd(0.1, 0.55), rnd(-0.2, 0.2))),
            vel: new t.Vector3(rnd(-0.3, 0.3), rnd(1.0, 1.9), 0),
            life: rnd(0.45, 0.75), size: rnd(0.32, 0.55), size1: 0.1, grav: -0.9, rot: rnd(-0.3, 0.3)
          });
        }
      });
    }
    if (kind === 'encore') {
      return eFx(1.0, function (g, list) {
        eSeal(g, list, heroFeet, 'magicCircle', '#b57cff', 0.5, 1.85, 0.85, 0, 3);
        for (var i = 0; i < cnt(8); i++) {
          ePart(g, list, i % 2 ? 'note1' : 'note2', {
            pos: heroCenter, life: 0.85, delay: i * 0.04, size: 0.34, size1: 0.14,
            color: i % 2 ? '#e6d1ff' : '#ffd866',
            orbit: { cx: heroFeet.x, cy: 0.4, cz: heroFeet.z, r0: 0.45, r1: 1.2, a0: (i / 8) * Math.PI * 2, speed: 5, ySpeed: 1.6 }
          });
        }
      });
    }
    if (kind === 'riposte' || kind === 'mirrorall') {
      var isMir = kind === 'mirrorall';
      var c1 = isMir ? '#7fe0ff' : '#4fc3ff', c2 = isMir ? '#ffffff' : '#d6f2ff';
      return eFx(0.85, function (g, list) {
        ePart(g, list, isMir ? 'mirrorShard' : 'hexShield', {
          pos: heroCenter, life: 0.45, size: 0.6, size1: 1.35, color: c2, op: 0.9, spin: 1.5
        });
        return eTraveler(g, list, {
          from: heroCenter, to: mobCenter, t0: 0.08, dur: 0.24, k: 1.15,
          head: [
            { kind: isMir ? 'mirrorShard' : 'hexShield', size: 0.75, color: c2, rotOffset: -Math.PI / 2 },
            { kind: 'slashArc', sx: 1.1, sy: 0.42, color: c1, rotOffset: -Math.PI / 2 }
          ],
          onHit: function (p) { eIceBurst(g, list, p, isMir, 0, c1, c2); }
        });
      });
    }
    if (kind === 'redeem' || kind === 'grace') {
      var isGrace = kind === 'grace';
      return eFx(1.05, function (g, list) {
        eSeal(g, list, heroFeet, isGrace ? 'solarSeal' : 'magicCircle', isGrace ? '#ffe08a' : '#7dd3c0', 0.45, 1.65, 0.9, 0, 1.6);
        for (var i = 0; i < cnt(isGrace ? 12 : 8); i++) {
          ePart(g, list, i % 2 ? 'quillFeather' : 'spark', {
            pos: heroFeet.clone().add(new t.Vector3(rnd(-0.55, 0.55), rnd(0.1, 0.5), 0)),
            vel: new t.Vector3(0, rnd(0.8, 1.4), 0), life: 0.85, delay: i * 0.04,
            size: 0.3, size1: 0.1, color: isGrace ? '#fff4b8' : '#b8ffea', spin: rnd(-2, 2)
          });
        }
      });
    }
    if (kind === 'rebirth') {
      return eFx(1.35, function (g, list) {
        eSeal(g, list, heroFeet, 'solarSeal', '#ff6d00', 0.5, 2.0, 1.1, 0, 2.4);
        eTwinWings(g, list, heroCenter, '#ff6d00', '#ffd166', 1.3, 0.04, 1.15, -1);
        eFireBurst(g, list, heroCenter, false, 0.1, '#ff6d00', '#ffe49e');
      });
    }
    if (kind === 'hexcurse') {
      return eFx(0.95, function (g, list) {
        eSeal(g, list, mobAt, 'magicCircle', '#d14fd8', 0.5, 1.65, 0.8, 0, -3.2);
        for (var i = 0; i < cnt(4); i++) {
          ePart(g, list, 'runeGlyph', {
            pos: mobCenter, life: 0.72, size: 0.46, size1: 0.32, color: '#ffd1fb',
            orbit: { cx: mobAt.x, cy: mobCenter.y, cz: mobAt.z, r0: 1.05, r1: 0.2, a0: (i / 4) * Math.PI * 2, speed: 5, ySpeed: 0 }
          });
        }
      });
    }
    if (kind === 'endless') {
      return eFx(0.85, function (g, list) {
        eSeal(g, list, heroFeet, 'hexShield', '#3aa0ff', 0.45, 1.5, 0.7, 0, 1.8);
        ePart(g, list, 'hexShield', { pos: heroCenter, life: 0.65, size: 0.55, size1: 1.5, color: '#d6f2ff', op: 0.88, spin: 1.2 });
      });
    }
    if (kind === 'guiding') {
      return eFx(1.0, function (g, list) {
        eSeal(g, list, heroFeet, 'compassRose', '#8ff0c8', 0.45, 1.75, 0.85, 0, 2.0);
        ePart(g, list, 'lightCone', { pos: new t.Vector3(heroFeet.x, 1.75, heroFeet.z), life: 0.75, sx0: 1.1, sx1: 1.9, sy0: 2.5, sy1: 3.1, color: '#ffe599', op: 0.72 });
      });
    }
    return null;
  }

  /* ════════════════════════════════════════════════════════════
     5. คัตอิน & แฟลชหน้าจอตามระดับคลาส + ตัวช่วย 2D Fallback
     ════════════════════════════════════════════════════════════ */
  var _cssInjected = false;
  function ensureCss() {
    if (_cssInjected || typeof document === 'undefined') return;
    _cssInjected = true;
    var st = document.createElement('style');
    st.id = 'v19-skillfx-style';
    st.textContent = [
      '.hero-ult-cut .huc-band,.ult-cut .uc-band{background:linear-gradient(105deg,var(--huc-deep,#1b0a33) 0%,var(--huc-c1,#7c4bd8) 55%,var(--huc-c2,#ffd700) 92%,#ffffff 100%)!important;box-shadow:0 0 42px var(--huc-glow,rgba(255,215,0,.7))!important}',
      '.hero-ult-cut .huc-label,.ult-cut .uc-label{color:var(--huc-c2,#ffe885)!important;text-shadow:0 0 12px var(--huc-glow,rgba(255,215,0,.85))!important}',
      '.hero-ult-cut .huc-name,.ult-cut .uc-name{text-shadow:0 4px 0 var(--huc-deep,#3b1a00),0 0 28px var(--huc-c1,#ffd700),0 0 48px var(--huc-glow,#ffd700)!important}',
      '.hero-ult-cut .huc-flash,.ult-cut .uc-flash{background:radial-gradient(circle,#ffffff,var(--huc-c2,#ffd700))!important}',
      '.hero-ult-cut.vq-t3 .huc-band,.ult-cut.vq-t3 .uc-band{border-top:2px solid var(--huc-c2,#fff);border-bottom:2px solid var(--huc-c2,#fff);box-shadow:0 0 60px var(--huc-c1),0 0 110px var(--huc-glow)!important}',
      '.hero-ult-cut.vq-t4 .huc-band,.ult-cut.vq-t4 .uc-band{height:64%!important;top:17%!important;border-top:3px solid #fffbe6;border-bottom:3px solid #fffbe6;box-shadow:0 0 70px var(--huc-c1),0 0 140px var(--huc-c2),inset 0 0 36px rgba(255,255,255,.35)!important}',
      '.hero-ult-cut.vq-t4 .huc-streaks,.ult-cut.vq-t4 .uc-streaks{height:64%!important;top:17%!important;background:repeating-linear-gradient(115deg,rgba(255,255,255,.38) 0 4px,transparent 4px 14px)!important}',
      '.hero-ult-cut.vq-t4 .huc-art{filter:drop-shadow(0 0 34px var(--huc-c2)) drop-shadow(0 0 14px var(--huc-c1)) drop-shadow(0 14px 28px rgba(0,0,0,.95))!important}',
      '.hero-ult-cut .huc-label{color:#fff!important;text-shadow:0 1px 3px var(--huc-deep,#1b0a33),0 0 8px var(--huc-deep,#1b0a33)!important}',
      '@media(max-width:560px){.hero-ult-cut .huc-text{left:34px!important;right:12px!important;width:auto!important;max-width:none!important}.hero-ult-cut .huc-name{font-size:clamp(20px,7vw,30px)!important;white-space:normal!important}.hero-ult-cut .huc-sub{white-space:normal!important;overflow-wrap:anywhere}}',
      '.vq19-arena-flash{position:absolute;inset:0;pointer-events:none;z-index:26;opacity:0;animation:vq19-flash .34s ease-out forwards}',
      '@keyframes vq19-flash{0%{opacity:0}24%{opacity:var(--vq19-op,.38)}100%{opacity:0}}'
    ].join('\n');
    (document.head || document.documentElement).appendChild(st);
  }

  function themeCutscene(cutEl, clsObj) {
    if (!cutEl || !clsObj) return;
    ensureCss();
    var m = metaOf(clsObj.id);
    cutEl.style.setProperty('--huc-c1', m.c1);
    cutEl.style.setProperty('--huc-c2', m.c2);
    cutEl.style.setProperty('--huc-deep', m.deep);
    cutEl.style.setProperty('--huc-glow', m.glow);
    cutEl.classList.remove('vq-t1', 'vq-t2', 'vq-t3', 'vq-t4');
    cutEl.classList.add('vq-t' + m.tier);
    var lbl = cutEl.querySelector('.huc-label');
    if (lbl) lbl.textContent = m.tierLabel;
    var sub = cutEl.querySelector('.huc-sub');
    if (sub) sub.textContent = clsObj.name + ' · ' + m.tagline;
    var uLbl = cutEl.querySelector('.uc-label');
    if (uLbl) uLbl.textContent = m.tierLabel;
  }

  function arenaFlash(color, tier, delayMs) {
    if (reduced || typeof document === 'undefined' || tier < 3) return;
    ensureCss();
    var layer = document.getElementById('fx-layer') || document.getElementById('arena');
    if (!layer) return;
    setTimeout(function () {
      var el = document.createElement('div');
      el.className = 'vq19-arena-flash';
      el.style.background = 'radial-gradient(circle at 65% 48%, ' + color + 'aa 0%, ' + color + '33 55%, transparent 85%)';
      el.style.setProperty('--vq19-op', tier >= 4 ? '0.42' : '0.24');
      layer.appendChild(el);
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 380);
    }, delayMs || 0);
  }

  /* ── 2D Fallback เมื่อเบราว์เซอร์ไม่มี WebGL ── */
  function fx2d(clsId, kind, fxSpawn, fxSparks, from, to) {
    var m = metaOf(clsId);
    if (!fxSpawn) return;
    if (kind === 'cast' && from && m.tier >= 3) {
      fxSpawn('fx-ring', from.x, from.y, { '--fx-color': m.c2, '--fx-size': (80 + m.tier * 18) + 'px', '--fx-dur': '.5s' }, 560);
    } else if (kind === 'impact' && m.tier >= 3 && to) {
      fxSpawn('fx-ring', to.x, to.y, { '--fx-color': m.c2, '--fx-size': (120 + m.tier * 24) + 'px', '--fx-dur': '.52s' }, 580);
      if (fxSparks) fxSparks(to.x, to.y, 6 + m.tier * 3, m.c1, 56 + m.tier * 12);
    }
  }

  window.VQSkillFX = {
    META: META,
    forClass: forClass,
    proc: proc,
    themeCutscene: themeCutscene,
    arenaFlash: arenaFlash,
    fx2d: fx2d,
    tex: tex,
    metaOf: metaOf
  };
})();
