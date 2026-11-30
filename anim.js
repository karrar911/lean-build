/* Stick-figure movement demos. Side view unless a pattern sets front:true.
   Angles: 0 = pointing down, 90 = forward (right), 180 = up, -90 = back (left). */
(function () {
  const L = { t: 50, ua: 28, fa: 26, th: 40, sh: 38, ft: 12, neck: 12, hr: 9 };
  const G = 150;
  const R = Math.PI / 180;
  const dv = a => [Math.sin(a * R), Math.cos(a * R)];
  const ang = (dx, dy) => Math.atan2(dx, dy) / R;
  const add = (p, v, k = 1) => [p[0] + v[0] * k, p[1] + v[1] * k];

  function ik(A, T, l1, l2, bend) {
    let dx = T[0] - A[0], dy = T[1] - A[1];
    let d = Math.hypot(dx, dy);
    d = Math.min(Math.max(d, Math.abs(l1 - l2) + 0.01), l1 + l2 - 0.01);
    const base = ang(dx, dy);
    const c = Math.min(1, Math.max(-1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d)));
    const a1 = base - bend * Math.acos(c) / R;
    const E = add(A, dv(a1), l1);
    return [a1, ang(T[0] - E[0], T[1] - E[1])];
  }

  function frameBase(f, P) {
    const t = f.t ?? 180, h = f.h ?? t;
    const td = dv(t);
    const neck = add(f.hip, td, L.t);
    const head = add(neck, dv(h), L.neck);
    const perp = [-td[1], td[0]];
    return { t, h, td, neck, head, perp };
  }

  function solve(f, P) {
    const B = frameBase(f, P);
    const arms = (f.arms || [{ ua: 0, fa: 0 }]).map((a, i) => {
      const off = P.front ? (i ? -1 : 1) * 14 : 0;
      const S = add(B.neck, B.perp, off);
      let T = null;
      if (a.hand) T = a.hand;
      else if (a.rel) T = add(B.neck, a.rel);
      else if (a.nearHead) T = add(B.head, a.nearHead);
      else if (a.on != null) T = add(add(f.hip, B.td, L.t * a.on), B.perp, a.side ?? 5);
      if (T) { const [a1, a2] = ik(S, T, L.ua, L.fa, a.b ?? 1); return { a1, a2 }; }
      return { a1: a.ua, a2: a.fa ?? a.ua };
    });
    const legs = (f.legs || [{ th: 0, sh: 0 }]).map((l, i) => {
      const off = P.front ? (i ? -1 : 1) * 8 : 0;
      const Hp = add(f.hip, B.perp, off);
      let a1, a2;
      if (l.foot) [a1, a2] = ik(Hp, l.foot, L.th, L.sh, l.b ?? -1);
      else { a1 = l.th; a2 = l.sh ?? l.th; }
      return { a1, a2, a3: l.ft ?? (P.front ? (i ? -90 : 90) : 90) };
    });
    return { hip: f.hip, t: B.t, h: B.h, arms, legs };
  }

  const lerp = (a, b, k) => a + (b - a) * k;
  const lerpA = (a, b, k) => a + (((b - a + 540) % 360) - 180) * k;
  function mix(A, B, k) {
    return {
      hip: [lerp(A.hip[0], B.hip[0], k), lerp(A.hip[1], B.hip[1], k)],
      t: lerpA(A.t, B.t, k), h: lerpA(A.h, B.h, k),
      arms: A.arms.map((a, i) => ({ a1: lerpA(a.a1, B.arms[i].a1, k), a2: lerpA(a.a2, B.arms[i].a2, k) })),
      legs: A.legs.map((l, i) => ({ a1: lerpA(l.a1, B.legs[i].a1, k), a2: lerpA(l.a2, B.legs[i].a2, k), a3: lerpA(l.a3, B.legs[i].a3, k) }))
    };
  }

  function joints(s, P) {
    const td = dv(s.t), perp = [-td[1], td[0]];
    const neck = add(s.hip, td, L.t);
    const head = add(neck, dv(s.h), L.neck);
    const arms = s.arms.map((a, i) => {
      const S = add(neck, perp, P.front ? (i ? -1 : 1) * 14 : 0);
      const E = add(S, dv(a.a1), L.ua);
      const Hn = add(E, dv(a.a2), L.fa);
      return [S, E, Hn];
    });
    const legs = s.legs.map((l, i) => {
      const Hp = add(s.hip, perp, P.front ? (i ? -1 : 1) * 8 : 0);
      const K = add(Hp, dv(l.a1), L.th);
      const A = add(K, dv(l.a2), L.sh);
      const T = add(A, dv(l.a3), L.ft);
      return [Hp, K, A, T];
    });
    return { hip: s.hip, neck, head, arms, legs, td, perp, hand: arms.map(a => a[2]), foot: legs.map(l => l[2]) };
  }

  // ---------- prop helpers (return SVG strings) ----------
  const f1 = n => n.toFixed(1);
  const line = (a, b, cls = "eq", w) => `<line class="${cls}" x1="${f1(a[0])}" y1="${f1(a[1])}" x2="${f1(b[0])}" y2="${f1(b[1])}"${w ? ` stroke-width="${w}"` : ""}/>`;
  const circ = (c, r, cls = "eq") => `<circle class="${cls}" cx="${f1(c[0])}" cy="${f1(c[1])}" r="${r}"/>`;
  const rect = (x, y, w, h, cls = "furn") => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="2"/>`;
  const db = p => line([p[0] - 8, p[1]], [p[0] + 8, p[1]], "eq", 3) + circ([p[0] - 8, p[1]], 4, "eqf") + circ([p[0] + 8, p[1]], 4, "eqf");
  const dbEnd = p => circ(p, 6, "eqf");
  const plate = (p, r = 13) => circ(p, r, "eqp") + circ(p, 2.5, "eqf");
  const cable = (p, a) => line(p, a, "cable");
  const bar = (y, x1 = 60, x2 = 140) => line([x1, y], [x2, y], "eq", 5);

  // ---------- movement patterns ----------
  const hang = { vb: "0 -22 200 205", bg: bar(0), noFloor: true };
  const P = {
    pullup: { ...hang, frames: [
      { hip: [100, 106], arms: [{ hand: [100, 0] }], legs: [{ th: 10, sh: -25 }] },
      { hip: [100, 60], arms: [{ hand: [106, 0] }], legs: [{ th: 15, sh: -35 }] }] },
    explosive: { ...hang, dur: 900, frames: [
      { hip: [100, 106], arms: [{ hand: [100, 0] }], legs: [{ th: 10, sh: -25 }] },
      { hip: [104, 36], t: 172, arms: [{ hand: [112, 0] }], legs: [{ th: 20, sh: -30 }] }] },
    deadhang: { ...hang, dur: 2200, frames: [
      { hip: [100, 106], arms: [{ hand: [100, 0] }], legs: [{ th: 2, sh: -4 }] },
      { hip: [101, 106], t: 181, arms: [{ hand: [100, 0] }], legs: [{ th: -2, sh: -8 }] }] },
    legraise: { ...hang, frames: [
      { hip: [100, 106], arms: [{ hand: [100, 0] }], legs: [{ th: 0, sh: 0 }] },
      { hip: [96, 104], t: 184, arms: [{ hand: [100, 0] }], legs: [{ th: 95, sh: 95 }] }] },
    muscleup: { vb: "0 -80 200 245", bg: bar(0), noFloor: true, dur: 1100, frames: [
      { hip: [100, 106], arms: [{ hand: [100, 0] }], legs: [{ th: 10, sh: -20 }] },
      { hip: [104, 38], t: 172, arms: [{ hand: [108, 0] }], legs: [{ th: 25, sh: -10 }] },
      { hip: [100, -2], arms: [{ hand: [104, 0] }], legs: [{ th: 10, sh: -10 }] }] },
    frontlever: { vb: "0 -22 200 140", bg: bar(0), noFloor: true, dur: 2000, frames: [
      { hip: [42, 52], t: 90, arms: [{ hand: [100, 0] }], legs: [{ th: 60, sh: -90, ft: -90 }] },
      { hip: [42, 54], t: 88, arms: [{ hand: [100, 0] }], legs: [{ th: 68, sh: -84, ft: -90 }] }] },
    lsit: { bg: rect(88, 118, 28, 5, "eqr") + line([92, 123], [92, 150], "furnl") + line([112, 123], [112, 150], "furnl"), dur: 1800, frames: [
      { hip: [100, 112], arms: [{ hand: [104, 116] }], legs: [{ th: 90, sh: 90 }] },
      { hip: [100, 110], t: 178, arms: [{ hand: [104, 116] }], legs: [{ th: 86, sh: 88 }] }] },
    hollow: { dur: 1800, frames: [
      { hip: [110, 140], t: -100, arms: [{ ua: -100, fa: -100 }], legs: [{ th: 100, sh: 100, ft: 100 }] },
      { hip: [110, 141], t: -104, arms: [{ ua: -104, fa: -104 }], legs: [{ th: 104, sh: 104, ft: 104 }] }] },
    bench: { bg: rect(45, 106, 95, 6) + line([55, 112], [55, 150], "furnl") + line([130, 112], [130, 150], "furnl"),
      dyn: J => plate(J.hand[0], 12), frames: [
      { hip: [125, 100], t: -90, arms: [{ hand: [78, 46] }], legs: [{ foot: [150, 150] }] },
      { hip: [125, 100], t: -90, arms: [{ hand: [82, 88] }], legs: [{ foot: [150, 150] }] }] },
    incline: { bg: line([136, 116], [62, 75], "furn", 6) + line([136, 116], [158, 116], "furn", 6) + line([120, 118], [120, 150], "furnl") + line([80, 90], [80, 150], "furnl"),
      dyn: J => db(J.hand[0]), frames: [
      { hip: [128, 108], t: -120, arms: [{ hand: [88, 30] }], legs: [{ foot: [162, 150] }] },
      { hip: [128, 108], t: -120, arms: [{ hand: [92, 74] }], legs: [{ foot: [162, 150] }] }] },
    ohp: { bg: rect(70, 116, 44, 6) + rect(74, 50, 6, 66) + line([92, 122], [92, 150], "furnl"),
      dyn: J => db(J.hand[0]), frames: [
      { hip: [95, 112], arms: [{ hand: [98, 66], b: 1 }], legs: [{ th: 90, sh: 0 }] },
      { hip: [95, 112], arms: [{ hand: [99, 10] }], legs: [{ th: 90, sh: 0 }] }] },
    lateral: { front: true, dyn: J => dbEnd(J.hand[0]) + dbEnd(J.hand[1]), frames: [
      { hip: [100, 72], arms: [{ ua: 10, fa: 8 }, { ua: -10, fa: -8 }], legs: [{ th: 3, sh: 0 }, { th: -3, sh: 0 }] },
      { hip: [100, 72], arms: [{ ua: 85, fa: 82 }, { ua: -85, fa: -82 }], legs: [{ th: 3, sh: 0 }, { th: -3, sh: 0 }] }] },
    cablelateral: { front: true, dyn: J => cable(J.hand[0], [86, 146]) + dbEnd(J.hand[0]), frames: [
      { hip: [100, 72], arms: [{ ua: 10, fa: 8 }, { ua: -8, fa: -8 }], legs: [{ th: 3, sh: 0 }, { th: -3, sh: 0 }] },
      { hip: [100, 72], arms: [{ ua: 85, fa: 82 }, { ua: -8, fa: -8 }], legs: [{ th: 3, sh: 0 }, { th: -3, sh: 0 }] }] },
    pullapart: { front: true, dyn: J => line(J.hand[0], J.hand[1], "band"), frames: [
      { hip: [100, 72], arms: [{ hand: [110, 44], b: -1 }, { hand: [90, 44], b: 1 }], legs: [{ th: 3, sh: 0 }, { th: -3, sh: 0 }] },
      { hip: [100, 72], arms: [{ ua: 92, fa: 92 }, { ua: -92, fa: -92 }], legs: [{ th: 3, sh: 0 }, { th: -3, sh: 0 }] }] },
    reardelt: { front: true, dyn: J => dbEnd(J.hand[0]) + dbEnd(J.hand[1]), frames: [
      { hip: [100, 72], arms: [{ hand: [110, 44], b: -1 }, { hand: [90, 44], b: 1 }], legs: [{ th: 3, sh: 0 }, { th: -3, sh: 0 }] },
      { hip: [100, 72], arms: [{ ua: 92, fa: 92 }, { ua: -92, fa: -92 }], legs: [{ th: 3, sh: 0 }, { th: -3, sh: 0 }] }] },
    wallangel: { front: true, bg: rect(46, -15, 108, 165, "wall"), dur: 1700, frames: [
      { hip: [100, 72], arms: [{ ua: 90, fa: 180 }, { ua: -90, fa: 180 }], legs: [{ th: 3, sh: 0 }, { th: -3, sh: 0 }] },
      { hip: [100, 72], arms: [{ ua: 150, fa: 172 }, { ua: -150, fa: -172 }], legs: [{ th: 3, sh: 0 }, { th: -3, sh: 0 }] }] },
    facepull: { dyn: J => cable(J.hand[0], [196, 30]), frames: [
      { hip: [100, 72], arms: [{ hand: [152, 30] }], legs: [{ foot: [112, 150] }, { foot: [86, 150] }] },
      { hip: [98, 72], t: 182, arms: [{ hand: [116, 10], b: -1 }], legs: [{ foot: [112, 150] }, { foot: [86, 150] }] }] },
    row: { dyn: J => plate(J.hand[0]), frames: [
      { hip: [90, 85], t: 122, arms: [{ hand: [133, 112] }], legs: [{ foot: [102, 150] }] },
      { hip: [90, 85], t: 122, arms: [{ hand: [114, 88] }], legs: [{ foot: [102, 150] }] }] },
    rowchest: { bg: line([84, 122], [124, 82], "furn", 7) + line([100, 108], [100, 150], "furnl") + line([84, 122], [84, 150], "furnl"),
      dyn: J => db(J.hand[0]), frames: [
      { hip: [78, 112], t: 135, arms: [{ hand: [116, 128] }], legs: [{ foot: [56, 150] }] },
      { hip: [78, 112], t: 135, arms: [{ hand: [100, 104] }], legs: [{ foot: [56, 150] }] }] },
    pulldown: { vb: "0 -22 200 182", bg: rect(74, 116, 44, 6) + line([96, 122], [96, 150], "furnl") + rect(124, 100, 22, 6),
      dyn: J => cable(J.hand[0], [J.hand[0][0], -22]) + line([J.hand[0][0] - 20, J.hand[0][1]], [J.hand[0][0] + 20, J.hand[0][1]], "eq", 4), frames: [
      { hip: [98, 112], t: 190, arms: [{ hand: [98, 10] }], legs: [{ th: 90, sh: 0 }] },
      { hip: [98, 112], t: 196, arms: [{ hand: [96, 58] }], legs: [{ th: 90, sh: 0 }] }] },
    curl: { dyn: J => db(J.hand[0]), frames: [
      { hip: [100, 72], arms: [{ hand: [102, 76] }], legs: [{ foot: [100, 150] }] },
      { hip: [100, 72], arms: [{ hand: [114, 28] }], legs: [{ foot: [100, 150] }] }] },
    ezcurl: { dyn: J => plate(J.hand[0], 10), frames: [
      { hip: [100, 72], arms: [{ hand: [104, 76] }], legs: [{ foot: [100, 150] }] },
      { hip: [100, 72], arms: [{ hand: [116, 30] }], legs: [{ foot: [100, 150] }] }] },
    tricepoh: { vb: "0 -45 200 200", dyn: J => cable(J.hand[0], [24, 150]), frames: [
      { hip: [100, 72], t: 172, arms: [{ hand: [80, 16], b: 1 }], legs: [{ foot: [112, 150] }, { foot: [84, 150] }] },
      { hip: [100, 72], t: 172, arms: [{ hand: [118, -28] }], legs: [{ foot: [112, 150] }, { foot: [84, 150] }] }] },
    dip: { bg: rect(70, 74, 70, 5, "eqr") + line([78, 79], [78, 150], "furnl") + line([132, 79], [132, 150], "furnl"), frames: [
      { hip: [98, 72], arms: [{ hand: [100, 74] }], legs: [{ th: 15, sh: -60 }] },
      { hip: [106, 102], t: 165, arms: [{ hand: [100, 74] }], legs: [{ th: 25, sh: -50 }] }] },
    pike: { frames: [
      { hip: [88, 78], t: 46, arms: [{ hand: [162, 150] }], legs: [{ foot: [60, 150], ft: 160 }] },
      { hip: [100, 84], t: 58, arms: [{ hand: [162, 150] }], legs: [{ foot: [60, 150], ft: 160 }] }] },
    hacksquat: { dyn: J => line(add(J.hip, J.perp, -7), add(J.neck, J.perp, -7), "furn", 6), frames: [
      { hip: [100, 72], arms: [{ rel: [8, 4] }], legs: [{ foot: [104, 150] }] },
      { hip: [80, 112], t: 155, arms: [{ rel: [8, 4] }], legs: [{ foot: [104, 150] }] }] },
    rdl: { dyn: J => plate(J.hand[0]), frames: [
      { hip: [100, 72], arms: [{ hand: [101, 76] }], legs: [{ foot: [100, 150] }] },
      { hip: [80, 80], t: 105, arms: [{ hand: [124, 122] }], legs: [{ foot: [100, 150] }] }] },
    deadlift: { dyn: J => plate(J.hand[0]), frames: [
      { hip: [80, 104], t: 112, arms: [{ hand: [120, 137] }], legs: [{ foot: [112, 150] }] },
      { hip: [104, 72], arms: [{ hand: [106, 76] }], legs: [{ foot: [112, 150] }] }] },
    backext: { bg: line([92, 104], [112, 92], "furn", 8) + line([102, 100], [62, 150], "furnl") + circ([48, 150], 5, "furnf"), frames: [
      { hip: [100, 88], t: 135, arms: [{ on: 0.8, side: 6 }], legs: [{ th: -45, sh: -45, ft: 45 }] },
      { hip: [100, 88], t: 55, arms: [{ on: 0.8, side: 6 }], legs: [{ th: -45, sh: -45, ft: 45 }] }] },
    bulgarian: { bg: rect(20, 104, 44, 6) + line([30, 110], [30, 150], "furnl") + line([56, 110], [56, 150], "furnl"),
      dyn: J => db(J.hand[0]), frames: [
      { hip: [100, 76], t: 178, arms: [{ rel: [2, 54] }], legs: [{ foot: [124, 150] }, { foot: [54, 104], ft: -90 }] },
      { hip: [94, 108], t: 168, arms: [{ rel: [4, 52] }], legs: [{ foot: [124, 150] }, { foot: [54, 104], ft: -90 }] }] },
    lunge: { dyn: J => db(J.hand[0]), frames: [
      { hip: [100, 76], arms: [{ rel: [2, 54] }], legs: [{ foot: [124, 150] }, { foot: [74, 150], ft: 60 }] },
      { hip: [92, 110], t: 178, arms: [{ rel: [2, 52] }], legs: [{ foot: [124, 150] }, { foot: [56, 150], ft: 20, b: 1 }] }] },
    legcurl: { bg: rect(30, 104, 132, 6) + line([44, 110], [44, 150], "furnl") + line([150, 110], [150, 150], "furnl"),
      dyn: J => circ(J.foot[0], 5, "eqf"), frames: [
      { hip: [95, 98], t: 90, h: 100, arms: [{ hand: [162, 112] }], legs: [{ th: -90, sh: -90, ft: 0 }] },
      { hip: [95, 98], t: 90, h: 100, arms: [{ hand: [162, 112] }], legs: [{ th: -90, sh: 168, ft: -100 }] }] },
    legext: { bg: rect(62, 112, 70, 6) + rect(62, 52, 6, 60) + line([96, 118], [96, 150], "furnl"),
      dyn: J => circ(J.foot[0], 5, "eqf"), frames: [
      { hip: [90, 108], arms: [{ hand: [104, 114] }], legs: [{ th: 90, sh: 5, ft: 95 }] },
      { hip: [90, 108], arms: [{ hand: [104, 114] }], legs: [{ th: 90, sh: 86, ft: 170 }] }] },
    legpress: { bg: line([66, 128], [10, 82], "furn", 6) + line([66, 128], [92, 128], "furn", 6) + line([60, 130], [60, 150], "furnl"),
      dyn: J => { const a = J.foot[0]; return line(add(a, [-8, -14]), add(a, [10, 16]), "eq", 5); }, frames: [
      { hip: [62, 118], t: -130, arms: [{ hand: [78, 128] }], legs: [{ foot: [130, 76], ft: 150 }] },
      { hip: [62, 118], t: -130, arms: [{ hand: [78, 128] }], legs: [{ foot: [100, 82], ft: 150 }] }] },
    calf: { bg: rect(98, 148, 50, 8, "furnf"), frames: [
      { hip: [100, 70], arms: [{ hand: [101, 74] }], legs: [{ th: 0, sh: 0, ft: 90 }] },
      { hip: [100, 60], arms: [{ hand: [101, 64] }], legs: [{ th: 0, sh: 0, ft: 40 }] }] },
    bridge: { frames: [
      { hip: [100, 141], t: -90, arms: [{ ua: 90, fa: 90 }], legs: [{ foot: [138, 150], ft: 90 }] },
      { hip: [100, 112], t: -59, arms: [{ ua: 96, fa: 90 }], legs: [{ foot: [138, 150], ft: 90 }] }] },
    birddog: { dur: 1600, frames: [
      { hip: [72, 110], t: 106, arms: [{ hand: [120, 150] }, { hand: [120, 150] }], legs: [{ th: 0, sh: -90, ft: -90 }, { th: 0, sh: -90, ft: -90 }] },
      { hip: [72, 110], t: 106, arms: [{ ua: 104, fa: 104 }, { hand: [120, 150] }], legs: [{ th: 0, sh: -90, ft: -90 }, { th: -100, sh: -100, ft: -150 }] }] },
    sideplank: { dur: 2000, frames: [
      { hip: [95, 133], t: 102.6, arms: [{ ua: 0, fa: 90 }, { hand: [98, 124] }], legs: [{ th: -77.4, sh: -77.4, ft: -77 }] },
      { hip: [95, 130], t: 101, arms: [{ ua: 0, fa: 90 }, { hand: [98, 121] }], legs: [{ th: -79, sh: -79, ft: -79 }] }] },
    curlup: { dur: 1600, frames: [
      { hip: [100, 144], t: -90, arms: [{ ua: 90, fa: 90 }], legs: [{ foot: [140, 150] }, { th: 90, sh: 90, ft: 180 }] },
      { hip: [100, 144], t: -97, h: -103, arms: [{ ua: 92, fa: 90 }], legs: [{ foot: [140, 150] }, { th: 90, sh: 90, ft: 180 }] }] },
    chintuck: { vb: "35 -25 130 110", dur: 1500, frames: [
      { hip: [100, 72], t: 176, h: 148, arms: [{ hand: [102, 76] }], legs: [{ foot: [100, 150] }] },
      { hip: [100, 72], t: 180, h: 186, arms: [{ hand: [102, 76] }], legs: [{ foot: [100, 150] }] }] },
    thoracic: { bg: circ([84, 138], 9, "furnf"), dur: 1800, frames: [
      { hip: [120, 145], t: -114, h: -114, arms: [{ nearHead: [6, -10], b: -1 }], legs: [{ foot: [160, 150] }] },
      { hip: [120, 146], t: -104, h: -62, arms: [{ nearHead: [6, -8], b: -1 }], legs: [{ foot: [160, 150] }] }] },
    pecstretch: { bg: rect(62, -15, 7, 165, "furnf"), dur: 1800, frames: [
      { hip: [100, 72], arms: [{ hand: [72, -2], b: -1 }], legs: [{ foot: [104, 150] }, { foot: [92, 150] }] },
      { hip: [108, 72], t: 172, arms: [{ hand: [72, -2], b: -1 }], legs: [{ foot: [118, 150] }, { foot: [92, 150] }] }] },
    handstand: { vb: "0 -52 200 207", bg: rect(118, -52, 8, 202, "wall"), dur: 1900, frames: [
      { hip: [100, 46], t: 0, h: 0, arms: [{ hand: [100, 150] }], legs: [{ th: 180, sh: 180, ft: 180 }] },
      { hip: [103, 46], t: 3, h: 2, arms: [{ hand: [100, 150] }], legs: [{ th: 177, sh: 177, ft: 177 }] }] },
    pistol: { frames: [
      { hip: [100, 72], arms: [{ ua: 15, fa: 15 }], legs: [{ foot: [100, 150] }, { th: 14, sh: 14, ft: 100 }] },
      { hip: [84, 118], t: 148, arms: [{ ua: 90, fa: 90 }], legs: [{ foot: [100, 150] }, { th: 85, sh: 88, ft: 95 }] }] }
  };

  const solved = {};
  function getPat(key) {
    const p = P[key];
    if (!p) return null;
    if (!solved[key]) solved[key] = p.frames.map(f => solve(f, p));
    return p;
  }

  const ease = k => 0.5 - 0.5 * Math.cos(Math.PI * k);
  function poseAt(key, time) {
    const p = P[key], S = solved[key];
    const seg = p.dur || 1300, hold = 260, n = S.length - 1;
    const cycle = 2 * n * (seg + hold);
    let tt = time % cycle;
    let idx = 0, dir = 1;
    for (let i = 0; i < 2 * n; i++) {
      if (tt < seg + hold) { idx = i; break; }
      tt -= seg + hold;
    }
    const k = ease(Math.min(1, tt / seg));
    let a, b;
    if (idx < n) { a = S[idx]; b = S[idx + 1]; }
    else { const j = 2 * n - idx; a = S[j]; b = S[j - 1]; }
    return mix(a, b, k);
  }

  const seg = (pts, cls) => `<polyline class="${cls}" points="${pts.map(p => f1(p[0]) + "," + f1(p[1])).join(" ")}"/>`;
  function drawFigure(key, time) {
    const p = P[key];
    const J = joints(poseAt(key, time), p);
    const far = p.front ? "limb" : "limb far";
    let s = "";
    // far side first
    if (J.legs[1]) s += seg(J.legs[1], far);
    if (J.arms[1]) s += seg(J.arms[1], far);
    s += seg(J.legs[0], "limb");
    s += seg([J.hip, J.neck], "limb torso");
    s += seg([J.neck, J.head], "limb neck");
    s += `<circle class="head" cx="${f1(J.head[0])}" cy="${f1(J.head[1])}" r="${L.hr}"/>`;
    s += seg(J.arms[0], "limb");
    if (p.dyn) s += p.dyn(J);
    return s;
  }

  const figs = new Set();
  const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => { e.target._vis = e.isIntersecting; }), { rootMargin: "80px" }) : null;
  const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  function mount(el, key) {
    const p = getPat(key);
    if (!p) return false;
    const vb = p.vb || "0 -18 200 178";
    const floor = p.noFloor ? "" : `<line class="floor" x1="-20" y1="${G}" x2="220" y2="${G}"/>`;
    el.innerHTML = `<svg viewBox="${vb}" class="fig" role="img" aria-hidden="true">${floor}${p.bg || ""}<g class="live"></g></svg>`;
    const g = el.querySelector(".live");
    const item = { el, g, key, off: Math.random() * 600 };
    g.innerHTML = drawFigure(key, reduce ? 0 : item.off);
    figs.add(item);
    if (io) io.observe(el); else el._vis = true;
    return true;
  }

  let last = 0;
  function loop(now) {
    if (!reduce && now - last > 33) {
      last = now;
      figs.forEach(f => {
        if (!f.el.isConnected) { figs.delete(f); return; }
        if (f.el._vis !== false && !document.hidden) f.g.innerHTML = drawFigure(f.key, now + f.off);
      });
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  function still(el, key, i) {
    const p = getPat(key);
    const s = solved[key][i];
    const J = joints(s, p);
    const far = p.front ? "limb" : "limb far";
    let g = "";
    if (J.legs[1]) g += seg(J.legs[1], far);
    if (J.arms[1]) g += seg(J.arms[1], far);
    g += seg(J.legs[0], "limb") + seg([J.hip, J.neck], "limb torso") + seg([J.neck, J.head], "limb neck");
    g += `<circle class="head" cx="${f1(J.head[0])}" cy="${f1(J.head[1])}" r="${L.hr}"/>` + seg(J.arms[0], "limb");
    if (p.dyn) g += p.dyn(J);
    el.innerHTML = `<svg viewBox="${p.vb || "0 -18 200 178"}" class="fig"><line class="floor" x1="-20" y1="${G}" x2="220" y2="${G}"/>${p.bg || ""}${g}</svg>`;
  }

  window.Anim = { mount, still, keys: Object.keys(P), frames: k => P[k].frames.length };
})();
