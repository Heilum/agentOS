/* agentOS — canvas scenes
   1) createHeroCore(canvas)   the waking core (iris / particle sphere in a harness of orbits)
   2) createPresenceOrb(canvas) the face inside the call (plasma orb + voice ring)
   3) createGlobe(canvas)       the Skynet mesh (dotted sphere, nodes, arcs, solo/mesh)
   All scenes: pause when offscreen, cap DPR, honour prefers-reduced-motion. */
(function () {
  'use strict';
  var TAU = Math.PI * 2;
  var REDUCE = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function smooth(t) { return t * t * (3 - 2 * t); }
  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function mix(c1, c2, t) {
    return [lerp(c1[0], c2[0], t), lerp(c1[1], c2[1], t), lerp(c1[2], c2[2], t)];
  }
  function rgba(c, a) { return 'rgba(' + (c[0] | 0) + ',' + (c[1] | 0) + ',' + (c[2] | 0) + ',' + a + ')'; }

  function observeVisibility(el, cb) {
    if (typeof IntersectionObserver === 'undefined') { cb(true); return; }
    var io = new IntersectionObserver(function (entries) {
      cb(entries[0].isIntersecting);
    }, { rootMargin: '120px 0px', threshold: 0 });
    io.observe(el);
  }
  function observeResize(el, cb) {
    if (typeof ResizeObserver !== 'undefined') {
      var ro = new ResizeObserver(function () { cb(); });
      ro.observe(el);
    }
    window.addEventListener('resize', cb);
  }
  function glowDot(ctx, x, y, r, c, a) {
    if (r <= 0) return;
    var g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, rgba(c, a));
    g.addColorStop(0.38, rgba(c, a * 0.42));
    g.addColorStop(1, rgba(c, 0));
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
  }

  /* ======================================================================
     1) HERO CORE
     ====================================================================== */
  function createHeroCore(canvas) {
    var ctx = canvas.getContext('2d');
    var W = 0, H = 0, DPR = 1, cx = 0, cy = 0, R = 0, visible = false, running = false, raf = 0;
    var t0 = performance.now();
    var pointer = { x: 0, y: 0, sx: 0, sy: 0 };
    var rnd = mulberry32(20261220);

    var CYAN = [127, 236, 255], VIOLET = [157, 140, 255], AMBER = [255, 162, 122], WHITE = [235, 246, 255];

    /* sphere points (fibonacci) */
    var N = 540, pts = [];
    for (var i = 0; i < N; i++) {
      var y = 1 - (i / (N - 1)) * 2;
      var rr = Math.sqrt(Math.max(0, 1 - y * y));
      var th = i * 2.399963229728653;
      pts.push({ x: Math.cos(th) * rr, y: y, z: Math.sin(th) * rr, ph: rnd() * TAU, sz: 0.75 + rnd() * 0.75 });
    }
    /* neural threads */
    var threads = [];
    for (var k = 0; k < 46; k++) {
      var a = Math.floor(rnd() * N), b = Math.floor(rnd() * N);
      threads.push({ a: a, b: b, ph: rnd() * TAU, sp: 0.45 + rnd() * 0.9 });
    }
    /* orbit rings */
    var rings = [
      { r: 1.27, tx: 1.18, tz: 0.22, sp: 0.17, col: CYAN, sat: 2, phase: 0.4 },
      { r: 1.5, tx: -1.0, tz: -0.34, sp: -0.115, col: VIOLET, sat: 1, phase: 2.2 },
      { r: 1.76, tx: 0.6, tz: 0.56, sp: 0.07, col: AMBER, sat: 1, phase: 4.1 }
    ];
    /* dust on outer disk */
    var dust = [];
    for (var d = 0; d < 90; d++) {
      dust.push({ a: rnd() * TAU, r: 1.22 + rnd() * 0.95, h: (rnd() - 0.5) * 0.42, sp: (rnd() - 0.5) * 0.3, s: 0.55 + rnd() * 1.15, ph: rnd() * TAU });
    }

    var rp = []; // rotated projected points
    for (var q = 0; q < N; q++) rp.push({ x: 0, y: 0, z: 0, sx: 0, sy: 0 });

    function resize() {
      var rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      W = rect.width; H = rect.height;
      DPR = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(W * DPR); canvas.height = Math.round(H * DPR);
      cx = W / 2; cy = H * 0.5; R = Math.min(W, H) * 0.27;
      draw(t0, true);
    }

    function rot(x, y, z, ry, rx) {
      var c = Math.cos(ry), s = Math.sin(ry);
      var x1 = x * c + z * s, z1 = -x * s + z * c;
      var c2 = Math.cos(rx), s2 = Math.sin(rx);
      var y1 = y * c2 - z1 * s2, z2 = y * s2 + z1 * c2;
      return [x1, y1, z2];
    }

    function draw(now, once) {
      if (!W || !H) return;
      var t = once ? 0 : (now - t0) / 1000;
      pointer.sx += (pointer.x - pointer.sx) * 0.055;
      pointer.sy += (pointer.y - pointer.sy) * 0.055;
      var px = pointer.sx, py = pointer.sy;
      var ry = t * 0.1 + px * 0.55;
      var rx = -0.3 + py * 0.4;

      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      ctx.clearRect(0, 0, W, H);

      /* halo (kept inside the canvas so it never clips into a visible square) */
      var hR = Math.min(W, H) * 0.5;
      var halo = ctx.createRadialGradient(cx, cy, R * 0.1, cx, cy, hR);
      halo.addColorStop(0, 'rgba(125,110,255,0.22)');
      halo.addColorStop(0.45, 'rgba(110,130,255,0.07)');
      halo.addColorStop(1, 'rgba(110,130,255,0)');
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, W, H);

      /* rotate all sphere points */
      var i, p, v, br, pf, depth;
      for (i = 0; i < N; i++) {
        p = pts[i];
        br = 1 + 0.032 * Math.sin(t * 0.95 + p.ph) + 0.018 * Math.sin(t * 1.7 + p.ph * 2.3);
        v = rot(p.x * br, p.y * br, p.z * br, ry, rx);
        pf = 1 + v[2] * 0.17;
        rp[i].x = v[0]; rp[i].y = v[1]; rp[i].z = v[2];
        rp[i].sx = cx + v[0] * R * pf;
        rp[i].sy = cy + v[1] * R * pf;
      }

      /* outer dust (behind) */
      var j, dn, dx, dy, dz;
      for (j = 0; j < dust.length; j++) {
        dn = dust[j];
        var ang = dn.a + t * dn.sp;
        v = rot(Math.cos(ang) * dn.r, dn.h + Math.sin(t * 0.6 + dn.ph) * 0.05, Math.sin(ang) * dn.r, ry * 0.6, rx);
        if (v[2] > 0.3) continue;
        pf = 1 + v[2] * 0.17;
        dx = cx + v[0] * R * pf; dy = cy + v[1] * R * pf;
        ctx.fillStyle = 'rgba(190,220,255,' + (0.16 + 0.16 * Math.sin(t * 1.3 + dn.ph)) + ')';
        ctx.beginPath(); ctx.arc(dx, dy, dn.s, 0, TAU); ctx.fill();
      }

      /* neural threads */
      ctx.lineWidth = 1;
      for (j = 0; j < threads.length; j++) {
        var thn = threads[j];
        var pa = rp[thn.a], pb = rp[thn.b];
        var dz = (pa.z + pb.z) * 0.5;
        if (dz < -0.25) continue;
        var flick = 0.35 + 0.65 * Math.pow(0.5 + 0.5 * Math.sin(t * thn.sp * 1.5 + thn.ph), 2);
        var al = (0.035 + 0.115 * clamp((dz + 0.25) / 1.25, 0, 1)) * flick;
        ctx.strokeStyle = 'rgba(150,210,255,' + al.toFixed(3) + ')';
        ctx.beginPath();
        ctx.moveTo(pa.sx, pa.sy);
        ctx.quadraticCurveTo(
          cx + ((pa.sx + pb.sx) * 0.5 - cx) * 0.42,
          cy + ((pa.sy + pb.sy) * 0.5 - cy) * 0.42,
          pb.sx, pb.sy
        );
        ctx.stroke();
      }

      /* sphere points — additive */
      ctx.globalCompositeOperation = 'lighter';
      for (i = 0; i < N; i++) {
        p = pts[i]; v = rp[i];
        depth = clamp((v.z + 1) * 0.5, 0, 1);
        var col = mix(VIOLET, CYAN, clamp((p.x + 1) * 0.5, 0, 1));
        col = mix(col, WHITE, depth * 0.55);
        var alpha = (0.08 + 0.62 * depth * depth) * (0.82 + 0.18 * Math.sin(t * 1.4 + p.ph * 3));
        var rad = (0.55 + 1.25 * depth) * p.sz * Math.max(0.72, R / 150);
        ctx.fillStyle = rgba(col, (alpha * 0.28).toFixed(3));
        ctx.beginPath(); ctx.arc(v.sx, v.sy, rad * 2.6, 0, TAU); ctx.fill();
        ctx.fillStyle = rgba(col, alpha.toFixed(3));
        ctx.beginPath(); ctx.arc(v.sx, v.sy, rad, 0, TAU); ctx.fill();
      }

      /* singularity glow at centre */
      var breathe = 1 + 0.06 * Math.sin(t * 1.25);
      var gr = R * 0.52 * breathe;
      var core = ctx.createRadialGradient(cx, cy, 0, cx, cy, gr);
      core.addColorStop(0, 'rgba(255,255,255,0.92)');
      core.addColorStop(0.16, 'rgba(190,235,255,0.62)');
      core.addColorStop(0.42, 'rgba(130,170,255,0.24)');
      core.addColorStop(1, 'rgba(120,130,255,0)');
      ctx.fillStyle = core;
      ctx.beginPath(); ctx.arc(cx, cy, gr, 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.95)';
      ctx.beginPath(); ctx.arc(cx, cy, Math.max(2.4, R * 0.022) * breathe, 0, TAU); ctx.fill();

      /* orbit rings + satellites */
      for (j = 0; j < rings.length; j++) {
        var rg = rings[j];
        var steps = 150, a0, c1, s1, c2, s2, c3, s3, x1, y1, z1, y2, z2, pr;
        c2 = Math.cos(rg.tx); s2 = Math.sin(rg.tx);
        c3 = Math.cos(rg.tz); s3 = Math.sin(rg.tz);
        var ringA = c2, ringB = s2, ringC = c3, ringD = s3;
        ctx.beginPath();
        for (i = 0; i <= steps; i++) {
          a0 = (i / steps) * TAU;
          x1 = Math.cos(a0) * rg.r; y1 = Math.sin(a0) * rg.r; z1 = 0;
          /* tilt X */
          var ty = y1 * ringA - z1 * ringB, tz = y1 * ringB + z1 * ringA;
          /* tilt Z */
          var tx2 = x1 * ringC - ty * ringD, ty2 = x1 * ringD + ty * ringC;
          v = rot(tx2, ty2, tz, t * rg.sp + px * 0.4, rx);
          pr = 1 + v[2] * 0.17;
          var sx = cx + v[0] * R * pr, sy = cy + v[1] * R * pr;
          if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
        }
        ctx.strokeStyle = rgba(rg.col, (j === 2 ? 0.1 : 0.16));
        ctx.lineWidth = 1;
        ctx.stroke();

        /* satellites */
        for (var s = 0; s < rg.sat; s++) {
          var sa = t * rg.sp * 6 + rg.phase + s * (TAU / rg.sat);
          x1 = Math.cos(sa) * rg.r; y1 = Math.sin(sa) * rg.r; z1 = 0;
          var sy1 = y1 * ringA - z1 * ringB, sz1 = y1 * ringB + z1 * ringA;
          var sx1 = x1 * ringC - sy1 * ringD, sy2 = x1 * ringD + sy1 * ringC;
          v = rot(sx1, sy2, sz1, t * rg.sp + px * 0.4, rx);
          pr = 1 + v[2] * 0.17;
          var px1 = cx + v[0] * R * pr, py1 = cy + v[1] * R * pr;
          var satFade = clamp(v[2] * 0.8 + 0.55, 0.18, 1);
          glowDot(ctx, px1, py1, 13, rg.col, 0.34 * satFade);
          ctx.fillStyle = rgba(rg.col, 0.95 * satFade);
          ctx.beginPath(); ctx.arc(px1, py1, 2.1, 0, TAU); ctx.fill();
        }
      }

      /* dust in front */
      for (j = 0; j < dust.length; j++) {
        dn = dust[j];
        ang = dn.a + t * dn.sp;
        v = rot(Math.cos(ang) * dn.r, dn.h + Math.sin(t * 0.6 + dn.ph) * 0.05, Math.sin(ang) * dn.r, ry * 0.6, rx);
        if (v[2] <= 0.3) continue;
        pf = 1 + v[2] * 0.17;
        dx = cx + v[0] * R * pf; dy = cy + v[1] * R * pf;
        ctx.fillStyle = 'rgba(210,230,255,' + (0.2 + 0.2 * Math.sin(t * 1.3 + dn.ph)) + ')';
        ctx.beginPath(); ctx.arc(dx, dy, dn.s, 0, TAU); ctx.fill();
      }
      ctx.globalCompositeOperation = 'source-over';
    }

    function loop(now) {
      if (!running) return;
      draw(now, false);
      raf = requestAnimationFrame(loop);
    }
    function start() {
      if (running || REDUCE) return;
      running = true; raf = requestAnimationFrame(loop);
    }
    function stop() { running = false; cancelAnimationFrame(raf); }

    observeResize(canvas, function () { resize(); if (REDUCE) draw(t0, true); });
    observeVisibility(canvas, function (v) {
      visible = v;
      if (v) { if (REDUCE) draw(t0, true); else start(); } else stop();
    });

    /* pointer parallax */
    var host = canvas.closest('.hero') || window;
    host.addEventListener('pointermove', function (e) {
      var r = canvas.getBoundingClientRect();
      if (!r.width) return;
      pointer.x = clamp((e.clientX - r.left - r.width / 2) / (r.width / 2), -1, 1);
      pointer.y = clamp((e.clientY - r.top - r.height / 2) / (r.height / 2), -1, 1);
    }, { passive: true });
    host.addEventListener('pointerleave', function () { pointer.x = 0; pointer.y = 0; }, { passive: true });

    resize();
    draw(t0, true);
    return { resize: resize };
  }

  /* ======================================================================
     2) PRESENCE ORB
     ====================================================================== */
  function createPresenceOrb(canvas) {
    var ctx = canvas.getContext('2d');
    var W = 0, H = 0, DPR = 1, cx = 0, cy = 0, R = 0, visible = false, running = false, raf = 0;
    var t0 = performance.now();
    var amp = 0.14, targetAmp = 0.14;
    var bg = null, rnd = mulberry32(77);

    var CYAN = [110, 214, 255], VIOLET = [140, 122, 255], AMBER = [255, 164, 124], BLUE = [70, 120, 255], TEAL = [90, 235, 210];

    var blobs = [
      { fx: 0.42, fy: 0.55, ph: 0.2, r: 0.62, col: CYAN },
      { fx: 0.36, fy: 0.48, ph: 1.9, r: 0.58, col: VIOLET },
      { fx: 0.5, fy: 0.38, ph: 3.4, r: 0.4, col: AMBER },
      { fx: 0.3, fy: 0.6, ph: 4.6, r: 0.66, col: BLUE },
      { fx: 0.55, fy: 0.44, ph: 5.5, r: 0.34, col: TEAL }
    ];
    var motes = [];
    for (var i = 0; i < 34; i++) {
      motes.push({ a: rnd() * TAU, r: 1.3 + rnd() * 0.42, sp: (rnd() - 0.5) * 0.26, h: (rnd() - 0.5) * 0.7, s: 0.5 + rnd() * 1.1, ph: rnd() * TAU });
    }

    function resize() {
      var rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      W = rect.width; H = rect.height;
      DPR = Math.min(1.75, window.devicePixelRatio || 1);
      canvas.width = Math.round(W * DPR); canvas.height = Math.round(H * DPR);
      cx = W / 2; cy = H * 0.445;
      R = Math.min(W * 0.25, H * 0.24);

      /* static background layer */
      bg = document.createElement('canvas');
      bg.width = canvas.width; bg.height = canvas.height;
      var b = bg.getContext('2d');
      b.setTransform(DPR, 0, 0, DPR, 0, 0);
      var base = b.createLinearGradient(0, 0, 0, H);
      base.addColorStop(0, '#070a14');
      base.addColorStop(0.55, '#05070f');
      base.addColorStop(1, '#04060b');
      b.fillStyle = base; b.fillRect(0, 0, W, H);
      var g1 = b.createRadialGradient(cx - R * 1.3, cy - R * 1.1, 0, cx - R * 1.3, cy - R * 1.1, R * 4.2);
      g1.addColorStop(0, 'rgba(110,95,255,0.16)'); g1.addColorStop(1, 'rgba(110,95,255,0)');
      b.fillStyle = g1; b.fillRect(0, 0, W, H);
      var g2 = b.createRadialGradient(cx + R * 1.6, cy + R * 1.7, 0, cx + R * 1.6, cy + R * 1.7, R * 4);
      g2.addColorStop(0, 'rgba(80,190,255,0.09)'); g2.addColorStop(1, 'rgba(80,190,255,0)');
      b.fillStyle = g2; b.fillRect(0, 0, W, H);
      /* dot grid */
      var step = W < 560 ? 22 : 30;
      b.fillStyle = 'rgba(255,255,255,0.055)';
      for (var y = step * 0.5; y < H; y += step) {
        for (var x = step * 0.5; x < W; x += step) {
          b.beginPath(); b.arc(x, y, 0.8, 0, TAU); b.fill();
        }
      }
      draw(t0, true);
    }

    function draw(now, once) {
      if (!W || !H || !bg) return;
      var t = once ? 0 : (now - t0) / 1000;
      amp += (targetAmp - amp) * (once ? 1 : 0.055);
      var speaking = targetAmp > 0.5;
      var a = clamp(amp + (speaking ? (Math.sin(t * 12.7) * 0.045 + Math.sin(t * 7.1 + 1.3) * 0.045) : 0), 0.05, 1.25);

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.drawImage(bg, 0, 0);
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);

      var i, ang, x, y, r1, r2;

      /* outer instrument rings */
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(255,255,255,0.055)';
      ctx.beginPath(); ctx.arc(cx, cy, R * 1.5, 0, TAU); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,0.04)';
      ctx.beginPath(); ctx.arc(cx, cy, R * 1.82, 0, TAU); ctx.stroke();

      /* tick marks */
      for (i = 0; i < 96; i++) {
        ang = (i / 96) * TAU;
        var major = i % 8 === 0;
        r1 = R * 1.5; r2 = r1 + (major ? 8 : 3.5);
        ctx.strokeStyle = major ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.09)';
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
        ctx.lineTo(cx + Math.cos(ang) * r2, cy + Math.sin(ang) * r2);
        ctx.stroke();
      }

      /* rotating arcs */
      ctx.lineWidth = 1.6; ctx.lineCap = 'round';
      ctx.strokeStyle = rgba(CYAN, 0.55);
      ctx.beginPath(); ctx.arc(cx, cy, R * 1.64, t * 0.3, t * 0.3 + 0.62); ctx.stroke();
      ctx.strokeStyle = rgba(VIOLET, 0.5);
      ctx.beginPath(); ctx.arc(cx, cy, R * 1.72, -t * 0.2 + 2.1, -t * 0.2 + 2.1 + 0.85); ctx.stroke();
      ctx.strokeStyle = rgba(AMBER, 0.45);
      ctx.beginPath(); ctx.arc(cx, cy, R * 1.4, -t * 0.14 + 4.4, -t * 0.14 + 4.4 + 0.4); ctx.stroke();
      ctx.lineWidth = 1;

      /* voice waveform ring */
      var BN = 108;
      for (i = 0; i < BN; i++) {
        ang = (i / BN) * TAU - Math.PI / 2;
        var n1 = Math.abs(Math.sin(i * 0.43 + t * 2.5) * Math.cos(i * 0.19 - t * 1.35));
        var n2 = 0.5 + 0.5 * Math.sin(i * 0.91 + t * 5.4);
        var h = 1.3 + a * (5 + 30 * Math.pow(n1, 1.25) * n2) + Math.sin(t * 1.5 + i * 0.32) * 1.1 * (0.35 + a);
        var base = R * 1.15;
        var cA = mix(CYAN, VIOLET, i / BN);
        ctx.strokeStyle = rgba(cA, (0.26 + 0.42 * Math.min(a, 1)).toFixed(3));
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(ang) * base, cy + Math.sin(ang) * base);
        ctx.lineTo(cx + Math.cos(ang) * (base + h), cy + Math.sin(ang) * (base + h));
        ctx.stroke();
      }

      /* orbiting motes */
      ctx.globalCompositeOperation = 'lighter';
      for (i = 0; i < motes.length; i++) {
        var m = motes[i];
        ang = m.a + t * m.sp;
        var mx = cx + Math.cos(ang) * R * (m.r + m.h * 0.12);
        var my = cy + Math.sin(ang) * R * m.r * 0.34 + m.h * R * 0.3 + Math.sin(t * 0.7 + m.ph) * 4;
        ctx.fillStyle = 'rgba(190,225,255,' + (0.14 + 0.24 * (0.5 + 0.5 * Math.sin(t * 1.4 + m.ph))).toFixed(3) + ')';
        ctx.beginPath(); ctx.arc(mx, my, m.s, 0, TAU); ctx.fill();
      }

      /* outer aura */
      glowDot(ctx, cx, cy, R * 1.66, [120, 150, 255], 0.2 + 0.14 * a);

      /* ---- orb body ---- */
      ctx.save();
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.clip();

      var body = ctx.createRadialGradient(cx - R * 0.34, cy - R * 0.4, R * 0.08, cx, cy, R * 1.12);
      body.addColorStop(0, '#243d78');
      body.addColorStop(0.5, '#101c44');
      body.addColorStop(1, '#060a1b');
      ctx.fillStyle = body;
      ctx.fillRect(cx - R, cy - R, R * 2, R * 2);

      /* plasma blobs */
      for (i = 0; i < blobs.length; i++) {
        var bl = blobs[i];
        var bx = cx + Math.cos(t * bl.fx + bl.ph) * R * 0.44;
        var by = cy + Math.sin(t * bl.fy + bl.ph * 1.7) * R * 0.36;
        var brd = R * (bl.r + 0.06 * Math.sin(t * 0.9 + bl.ph)) * (1 + a * 0.16);
        var bgd = ctx.createRadialGradient(bx, by, 0, bx, by, brd);
        bgd.addColorStop(0, rgba(bl.col, 0.34 + 0.16 * a));
        bgd.addColorStop(0.5, rgba(bl.col, 0.12));
        bgd.addColorStop(1, rgba(bl.col, 0));
        ctx.fillStyle = bgd;
        ctx.beginPath(); ctx.arc(bx, by, brd, 0, TAU); ctx.fill();
      }

      /* centre luminance — the "pupil" */
      var cg = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * (0.52 + 0.12 * a));
      cg.addColorStop(0, 'rgba(255,255,255,' + (0.5 + 0.3 * a).toFixed(3) + ')');
      cg.addColorStop(0.3, 'rgba(180,225,255,' + (0.26 + 0.2 * a).toFixed(3) + ')');
      cg.addColorStop(1, 'rgba(140,170,255,0)');
      ctx.fillStyle = cg;
      ctx.beginPath(); ctx.arc(cx, cy, R * 0.7, 0, TAU); ctx.fill();

      /* iris rings */
      ctx.strokeStyle = 'rgba(255,255,255,0.1)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(cx, cy, R * 0.58, 0, TAU); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,0.07)';
      ctx.beginPath(); ctx.arc(cx, cy, R * 0.34 + Math.sin(t * 1.1) * R * 0.015, 0, TAU); ctx.stroke();

      /* top-left highlight */
      var hl = ctx.createRadialGradient(cx - R * 0.4, cy - R * 0.44, 0, cx - R * 0.4, cy - R * 0.44, R * 0.8);
      hl.addColorStop(0, 'rgba(255,255,255,0.24)');
      hl.addColorStop(0.5, 'rgba(255,255,255,0.05)');
      hl.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = hl;
      ctx.fillRect(cx - R, cy - R, R * 2, R * 2);

      /* bottom depth shade */
      var sh = ctx.createLinearGradient(0, cy + R * 0.1, 0, cy + R);
      sh.addColorStop(0, 'rgba(3,5,12,0)');
      sh.addColorStop(1, 'rgba(3,5,12,0.55)');
      ctx.fillStyle = sh;
      ctx.fillRect(cx - R, cy, R * 2, R);
      ctx.restore();

      /* rim light */
      ctx.strokeStyle = 'rgba(170,225,255,0.42)';
      ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.arc(cx, cy, R - 0.6, 0, TAU); ctx.stroke();

      ctx.globalCompositeOperation = 'source-over';

      /* vignette */
      var vg = ctx.createRadialGradient(cx, cy, Math.min(W, H) * 0.42, cx, cy, Math.max(W, H) * 0.72);
      vg.addColorStop(0, 'rgba(3,4,9,0)');
      vg.addColorStop(1, 'rgba(3,4,9,0.6)');
      ctx.fillStyle = vg;
      ctx.fillRect(0, 0, W, H);
    }

    function loop(now) {
      if (!running) return;
      draw(now, false);
      raf = requestAnimationFrame(loop);
    }
    function start() { if (running || REDUCE) return; running = true; raf = requestAnimationFrame(loop); }
    function stop() { running = false; cancelAnimationFrame(raf); }

    observeResize(canvas, function () { resize(); if (REDUCE) draw(t0, true); });
    observeVisibility(canvas, function (v) {
      visible = v;
      if (v) { if (REDUCE) draw(t0, true); else start(); } else stop();
    });
    resize();
    draw(t0, true);

    return {
      resize: resize,
      setAmp: function (v) { targetAmp = v; if (REDUCE) { amp = v; draw(t0, true); } }
    };
  }

  /* ======================================================================
     3) SKYNET GLOBE
     ====================================================================== */
  function createGlobe(canvas) {
    var ctx = canvas.getContext('2d');
    var W = 0, H = 0, DPR = 1, cx = 0, cy = 0, R = 0, visible = false, running = false, raf = 0;
    var t0 = performance.now();
    var p = 0, pTarget = 0;
    var ry = -0.4, rx = 0.28, vel = 0, dragging = false, lastX = 0, lastY = 0;
    var rnd = mulberry32(4242);

    var MINT = [126, 240, 200], CYAN = [127, 236, 255], VIOLET = [157, 140, 255], AMBER = [255, 162, 122], PALE = [180, 220, 255];

    /* dot sphere */
    var N = 760, dots = [];
    for (var i = 0; i < N; i++) {
      var y = 1 - (i / (N - 1)) * 2;
      var rr = Math.sqrt(Math.max(0, 1 - y * y));
      var th = i * 2.399963229728653;
      dots.push({ x: Math.cos(th) * rr, y: y, z: Math.sin(th) * rr });
    }

    /* nodes */
    var NODES = 28, nodes = [];
    /* node 0 = home ("you"), framed toward viewer */
    (function () {
      var hx = 0.34, hy = 0.2, hz = 1.0, hl = Math.sqrt(hx * hx + hy * hy + hz * hz);
      nodes.push({ x: hx / hl, y: hy / hl, z: hz / hl, th: -1, home: true });
    })();
    for (var n = 1; n < NODES; n++) {
      var ny = 1 - ((n - 1) / (NODES - 2)) * 2;
      var nr = Math.sqrt(Math.max(0, 1 - ny * ny));
      var nth = n * 2.399963229728653 + 0.7;
      nodes.push({
        x: Math.cos(nth) * nr, y: ny, z: Math.sin(nth) * nr,
        th: (((n * 11) % (NODES - 1)) / (NODES - 1)) * 0.86 + 0.06,
        home: false
      });
    }

    /* arcs between nodes */
    var arcs = [];
    for (var a = 0; a < 22; a++) {
      var na, nb;
      if (a < 7) { na = 0; nb = 1 + Math.floor(rnd() * (NODES - 1)); }
      else { na = 1 + Math.floor(rnd() * (NODES - 1)); nb = 1 + Math.floor(rnd() * (NODES - 1)); if (na === nb) nb = (nb % (NODES - 1)) + 1; }
      arcs.push({ a: na, b: nb, off: rnd(), sp: 0.16 + rnd() * 0.16, col: a < 7 ? AMBER : (rnd() > 0.45 ? CYAN : VIOLET), h: 0.1 + rnd() * 0.1 });
    }

    /* graticule great circles: [tiltMatrix axis] – defined as basis vectors */
    var circles = [
      function (a) { return [Math.cos(a), 0, Math.sin(a)]; },                    /* equator */
      function (a) { return [Math.cos(a) * 0.74, Math.sin(a), Math.cos(a) * 0.67]; },  /* meridian */
      function (a) { return [-Math.cos(a) * 0.74, Math.sin(a), Math.cos(a) * 0.67]; }
    ];

    function resize() {
      var rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      W = rect.width; H = rect.height;
      DPR = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(W * DPR); canvas.height = Math.round(H * DPR);
      cx = W / 2; cy = H / 2; R = Math.min(W, H) * 0.36;
      draw(t0, true);
    }

    function rot(x, y, z) {
      var c = Math.cos(ry), s = Math.sin(ry);
      var x1 = x * c + z * s, z1 = -x * s + z * c;
      var c2 = Math.cos(rx), s2 = Math.sin(rx);
      var y1 = y * c2 - z1 * s2, z2 = y * s2 + z1 * c2;
      return [x1, y1, z2];
    }
    function proj(v) {
      var pf = 1 + v[2] * 0.15;
      return [cx + v[0] * R * pf, cy + v[1] * R * pf, v[2]];
    }
    function slerp(va, vb, s) {
      var dot = clamp(va.x * vb.x + va.y * vb.y + va.z * vb.z, -1, 1);
      var om = Math.acos(dot);
      if (om < 0.0001) return [va.x, va.y, va.z];
      var so = Math.sin(om);
      var k1 = Math.sin((1 - s) * om) / so, k2 = Math.sin(s * om) / so;
      return [va.x * k1 + vb.x * k2, va.y * k1 + vb.y * k2, va.z * k1 + vb.z * k2];
    }

    function draw(now, once) {
      if (!W || !H) return;
      var t = once ? 0 : (now - t0) / 1000;
      if (!once && !dragging) { ry += 0.0016; }
      if (!REDUCE) { ry += vel; vel *= 0.94; if (Math.abs(vel) < 0.00005) vel = 0; }
      pTarget = clamp(pTarget, 0, 1);
      p += (pTarget - p) * (once || REDUCE ? 1 : 0.03);

      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      ctx.clearRect(0, 0, W, H);

      /* atmosphere (kept inside the canvas bounds) */
      var hR = Math.min(W, H) * 0.5;
      var halo = ctx.createRadialGradient(cx, cy, R * 0.3, cx, cy, hR);
      halo.addColorStop(0, 'rgba(110,120,255,' + (0.13 + 0.12 * p) + ')');
      halo.addColorStop(0.55, 'rgba(100,180,255,' + (0.05 + 0.06 * p) + ')');
      halo.addColorStop(1, 'rgba(100,160,255,0)');
      ctx.fillStyle = halo;
      ctx.beginPath(); ctx.arc(cx, cy, R * 1.75, 0, TAU); ctx.fill();

      var i, v, s, ang, col, alpha, size, pr;

      /* graticule */
      ctx.lineWidth = 1;
      for (i = 0; i < circles.length; i++) {
        ctx.beginPath();
        for (var g = 0; g <= 90; g++) {
          var gp = circles[i]((g / 90) * TAU);
          v = rot(gp[0], gp[1], gp[2]);
          var pr = proj(v);
          if (g === 0) ctx.moveTo(pr[0], pr[1]); else ctx.lineTo(pr[0], pr[1]);
        }
        ctx.strokeStyle = 'rgba(255,255,255,' + (0.045 + 0.03 * p) + ')';
        ctx.stroke();
      }

      /* sphere dots */
      for (i = 0; i < N; i++) {
        var d = dots[i];
        v = rot(d.x, d.y, d.z);
        pr = proj(v);
        var depth = clamp((v[2] + 1) * 0.5, 0, 1);
        if (depth < 0.34) {
          /* far side dots barely visible */
          ctx.fillStyle = 'rgba(90,110,170,' + (0.09 + 0.22 * depth).toFixed(3) + ')';
          size = 0.8;
        } else {
          alpha = (0.16 + 0.55 * Math.pow((depth - 0.34) / 0.66, 1.5)) * (0.74 + 0.26 * p);
          col = mix([120, 150, 215], [215, 240, 255], (depth - 0.34) / 0.66);
          ctx.fillStyle = rgba(col, alpha.toFixed(3));
          size = (0.8 + 0.95 * (depth - 0.34) / 0.66) * Math.max(0.8, R / 175);
        }
        ctx.beginPath(); ctx.arc(pr[0], pr[1], size, 0, TAU); ctx.fill();
      }

      /* node activations */
      var acts = [];
      for (i = 0; i < NODES; i++) {
        acts.push(nodes[i].home ? 1 : clamp((p - nodes[i].th) / 0.085, 0, 1));
      }

      ctx.globalCompositeOperation = 'lighter';

      /* arcs */
      for (i = 0; i < arcs.length; i++) {
        var arc = arcs[i];
        var act = Math.min(acts[arc.a], acts[arc.b]);
        if (act < 0.03) continue;
        var va = nodes[arc.a], vb = nodes[arc.b];
        var SEG = 30, prev = null;
        ctx.lineWidth = 1.1;
        for (var sg = 0; sg <= SEG; sg++) {
          s = sg / SEG;
          var sv = slerp(va, vb, s);
          var lift = 1 + arc.h * Math.sin(Math.PI * s) * (1 + 0.25 * Math.sin(t * 1.5 + arc.off * TAU));
          v = rot(sv[0] * lift, sv[1] * lift, sv[2] * lift);
          var cp = proj(v);
          if (prev) {
            var e = Math.sin(Math.PI * (s - 0.5 / SEG));
            var aSeg = act * e * (0.16 + 0.24 * clamp((v[2] + 0.2) / 0.9, 0.15, 1));
            ctx.strokeStyle = rgba(arc.col, aSeg.toFixed(3));
            ctx.beginPath(); ctx.moveTo(prev[0], prev[1]); ctx.lineTo(cp[0], cp[1]); ctx.stroke();
          }
          prev = cp;
        }
        /* travelling pulse */
        if (act > 0.85) {
          var ps = (t * arc.sp + arc.off) % 1;
          var pv = slerp(va, vb, ps);
          var plift = 1 + arc.h * Math.sin(Math.PI * ps);
          v = rot(pv[0] * plift, pv[1] * plift, pv[2] * plift);
          if (v[2] > -0.15) {
            var pp = proj(v);
            var pe = Math.sin(Math.PI * ps);
            glowDot(ctx, pp[0], pp[1], 11, arc.col, 0.6 * pe);
            ctx.fillStyle = rgba([255, 255, 255], 0.85 * pe);
            ctx.beginPath(); ctx.arc(pp[0], pp[1], 1.9, 0, TAU); ctx.fill();
          }
        }
      }

      /* nodes */
      for (i = 0; i < NODES; i++) {
        var nd = nodes[i], ac = acts[i];
        v = rot(nd.x, nd.y, nd.z);
        pr = proj(v);
        var front = clamp((v[2] + 0.3) / 0.55, 0, 1);
        if (front <= 0.02) continue;
        if (ac < 0.04) {
          ctx.fillStyle = 'rgba(190,215,245,' + (0.3 * front).toFixed(3) + ')';
          ctx.beginPath(); ctx.arc(pr[0], pr[1], 1.9, 0, TAU); ctx.fill();
          continue;
        }
        var ncol = nd.home ? AMBER : mix(MINT, CYAN, (i % 7) / 7);
        var pulse = 0.5 + 0.5 * Math.sin(t * 2.2 + i * 1.7);
        /* halo */
        glowDot(ctx, pr[0], pr[1], (12 + 6 * pulse) * ac * front * Math.max(0.7, R / 180), ncol, 0.5 * ac * front);
        /* dot */
        ctx.fillStyle = rgba([245, 252, 255], (0.75 + 0.25 * pulse) * ac * front);
        ctx.beginPath(); ctx.arc(pr[0], pr[1], (2.1 + 0.5 * pulse) * ac * Math.max(0.8, R / 190), 0, TAU); ctx.fill();
        /* beam */
        if (ac > 0.5) {
          var bv = rot(nd.x * 1.13, nd.y * 1.13, nd.z * 1.13);
          var bp = proj(bv);
          var bAlpha = 0.42 * ac * front;
          var bg = ctx.createLinearGradient(pr[0], pr[1], bp[0], bp[1]);
          bg.addColorStop(0, rgba(ncol, bAlpha));
          bg.addColorStop(1, rgba(ncol, 0));
          ctx.strokeStyle = bg; ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.moveTo(pr[0], pr[1]); ctx.lineTo(bp[0], bp[1]); ctx.stroke();
        }
        /* home ring */
        if (nd.home) {
          var ph = (t * 0.55) % 1;
          ctx.strokeStyle = rgba(AMBER, (0.55 * (1 - ph)) * front);
          ctx.lineWidth = 1.1;
          ctx.beginPath(); ctx.arc(pr[0], pr[1], 7 + ph * 26, 0, TAU); ctx.stroke();
          ctx.strokeStyle = rgba(AMBER, 0.65 * front);
          ctx.beginPath(); ctx.arc(pr[0], pr[1], 9.5, 0, TAU); ctx.stroke();
        }
      }
      ctx.globalCompositeOperation = 'source-over';

      /* thin horizon ring in front (instrument look) */
      ctx.strokeStyle = 'rgba(255,255,255,0.07)';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(cx, cy, R * 1.34, 0, TAU); ctx.stroke();
      for (i = 0; i < 4; i++) {
        ang = (i / 4) * TAU + Math.PI / 4 + (REDUCE ? 0 : t * 0.02);
        var ax = cx + Math.cos(ang) * R * 1.34, ay = cy + Math.sin(ang) * R * 1.34;
        ctx.fillStyle = 'rgba(255,255,255,0.4)';
        ctx.beginPath(); ctx.arc(ax, ay, 1.6, 0, TAU); ctx.fill();
      }
    }

    function loop(now) {
      if (!running) return;
      draw(now, false);
      raf = requestAnimationFrame(loop);
    }
    function start() { if (running || REDUCE) return; running = true; raf = requestAnimationFrame(loop); }
    function stop() { running = false; cancelAnimationFrame(raf); }

    /* drag to rotate */
    canvas.addEventListener('pointerdown', function (e) {
      dragging = true; lastX = e.clientX; lastY = e.clientY; vel = 0;
      canvas.classList.add('is-drag');
      try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
    });
    canvas.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var dx = e.clientX - lastX, dy = e.clientY - lastY;
      lastX = e.clientX; lastY = e.clientY;
      ry += dx * 0.006;
      rx = clamp(rx + dy * 0.004, -0.7, 1.0);
      vel = dx * 0.0022;
      if (REDUCE) draw(t0, true);
    });
    function endDrag(e) {
      if (!dragging) return;
      dragging = false; canvas.classList.remove('is-drag');
      try { canvas.releasePointerCapture(e.pointerId); } catch (err) {}
    }
    canvas.addEventListener('pointerup', endDrag);
    canvas.addEventListener('pointercancel', endDrag);

    observeResize(canvas, function () { resize(); if (REDUCE) draw(t0, true); });
    observeVisibility(canvas, function (v) {
      visible = v;
      if (v) { if (REDUCE) draw(t0, true); else start(); } else stop();
    });
    resize();
    draw(t0, true);

    return {
      resize: resize,
      setMode: function (mesh) {
        pTarget = mesh ? 1 : 0;
        if (REDUCE) { p = pTarget; draw(t0, true); }
      }
    };
  }

  window.Scenes = {
    createHeroCore: createHeroCore,
    createPresenceOrb: createPresenceOrb,
    createGlobe: createGlobe
  };
})();
