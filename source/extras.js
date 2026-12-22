/* CSM 251 tutor extras: drawn figures (FIG), glossary (GLOSSARY), end-of-semester guide (ENDSEM),
   number drills that make new numbers every time (DRILLS), and a forgiving number parser (parseNum). */

/* ------------------------------------------------------------------ figures */
var FIG = (function () {
  function r2(v) { return Math.round(v * 10) / 10; }
  function tx(s) {
    var out = "", last = 0, m, re = /_\{([^}]*)\}|_([A-Za-z0-9]+)/g, down = false;
    s = String(s);
    while ((m = re.exec(s))) {
      var pre = s.slice(last, m.index);
      if (pre) out += down ? '<tspan dy="-4">' + pre + "</tspan>" : pre;
      out += '<tspan dy="' + (down && !pre ? 0 : 4) + '" font-size="75%">' + (m[1] || m[2]) + "</tspan>";
      down = true; last = re.lastIndex;
    }
    var rest = s.slice(last);
    if (rest) out += down ? '<tspan dy="-4">' + rest + "</tspan>" : rest;
    return out;
  }
  function T(x, y, s, cls, anchor) { return '<text x="' + x + '" y="' + y + '"' + (anchor ? ' text-anchor="' + anchor + '"' : "") + (cls ? ' class="' + cls + '"' : "") + ">" + tx(s) + "</text>"; }
  function P(pts, cls) { return '<polyline class="w ' + (cls || "") + '" points="' + pts + '"/>'; }
  function Ln(x1, y1, x2, y2, cls) { return '<line class="w ' + (cls || "") + '" x1="' + r2(x1) + '" y1="' + r2(y1) + '" x2="' + r2(x2) + '" y2="' + r2(y2) + '"/>'; }
  function Ci(x, y, r, cls) { return '<circle class="' + (cls || "w") + '" cx="' + r2(x) + '" cy="' + r2(y) + '" r="' + r + '"/>'; }
  function Rect(x, y, w, h, cls) { return '<rect class="' + cls + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3"/>'; }
  function dot(x, y, cls) { return '<circle class="dot ' + (cls || "") + '" cx="' + r2(x) + '" cy="' + r2(y) + '" r="3.4"/>'; }
  function hole(x, y) { return '<circle class="hole" cx="' + r2(x) + '" cy="' + r2(y) + '" r="4"/>'; }
  function head(x, y, ux, uy, cls, s) {
    s = s || 7; var px = -uy, py = ux;
    return '<polygon class="fd ' + (cls || "") + '" points="' + r2(x) + "," + r2(y) + " " + r2(x - ux * s * 1.6 + px * s * 0.7) + "," + r2(y - uy * s * 1.6 + py * s * 0.7) + " " + r2(x - ux * s * 1.6 - px * s * 0.7) + "," + r2(y - uy * s * 1.6 - py * s * 0.7) + '"/>';
  }
  function arrow(x1, y1, x2, y2, cls) {
    var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy), ux = dx / L, uy = dy / L;
    return Ln(x1, y1, x2 - ux * 6, y2 - uy * 6, cls) + head(x2, y2, ux, uy, cls);
  }
  function arrow2(x1, y1, x2, y2, cls) { return arrow((x1 + x2) / 2, (y1 + y2) / 2, x2, y2, cls) + arrow((x1 + x2) / 2, (y1 + y2) / 2, x1, y1, cls); }
  function res(x1, y1, x2, y2, cls) {
    var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy), ux = dx / L, uy = dy / L, px = -uy, py = ux;
    var a = 0.2 * L, b = 0.8 * L, n = 6, seg = (b - a) / n, pts = [x1 + "," + y1, r2(x1 + ux * a) + "," + r2(y1 + uy * a)];
    for (var i = 0; i < n; i++) { var s = a + seg * (i + 0.5), side = (i % 2 ? -1 : 1) * 7; pts.push(r2(x1 + ux * s + px * side) + "," + r2(y1 + uy * s + py * side)); }
    pts.push(r2(x1 + ux * b) + "," + r2(y1 + uy * b)); pts.push(x2 + "," + y2);
    return P(pts.join(" "), cls);
  }
  function diode(x1, y1, x2, y2, cls) { /* anode at (x1,y1), pointing to the cathode at (x2,y2) */
    var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy), ux = dx / L, uy = dy / L, px = -uy, py = ux;
    var mx = (x1 + x2) / 2, my = (y1 + y2) / 2, h = 11, bx = mx - ux * h, by = my - uy * h, ax = mx + ux * h, ay = my + uy * h;
    return Ln(x1, y1, bx, by, cls) +
      '<polygon class="fd ' + (cls || "") + '" points="' + r2(bx + px * h) + "," + r2(by + py * h) + " " + r2(bx - px * h) + "," + r2(by - py * h) + " " + r2(ax) + "," + r2(ay) + '"/>' +
      Ln(ax + px * h, ay + py * h, ax - px * h, ay - py * h, cls) + Ln(ax, ay, x2, y2, cls);
  }
  function gnd(x, y) { return Ln(x, y, x, y + 6) + Ln(x - 12, y + 6, x + 12, y + 6) + Ln(x - 7, y + 11, x + 7, y + 11) + Ln(x - 3, y + 16, x + 3, y + 16); }
  function svg(w, h, body, label) { return '<svg class="svgf" viewBox="0 0 ' + w + " " + h + '" role="img" aria-label="' + label + '" style="max-width:' + w + 'px">' + body + "</svg>"; }
  function wave(x0, x1, y0, amp, T, f, cls) {
    var pts = [];
    for (var x = x0; x <= x1; x += 2) pts.push(r2(x) + "," + r2(y0 - amp * f((x - x0) / T)));
    return P(pts.join(" "), cls);
  }
  var sin = function (u) { return Math.sin(2 * Math.PI * u); };

  function atom(x, y, r, label, cls) { return Ci(x, y, r, "atom " + (cls || "")) + T(x, y + 4, label, cls === "a" ? "ac b" : "b", "middle"); }

  var F = {};
  F.lattice = function () {
    var xs = [50, 130, 210, 290], ys = [45, 125, 205], b = "";
    ys.forEach(function (y) { for (var i = 0; i < 3; i++) { var m = (xs[i] + xs[i + 1]) / 2; b += Ln(xs[i] + 18, y, xs[i + 1] - 18, y, "thin"); if (y === 125 && i === 1) { b += dot(m - 6, y) + hole(m + 6, y); } else { b += dot(m - 6, y) + dot(m + 6, y); } } });
    xs.forEach(function (x) { for (var j = 0; j < 2; j++) { var m = (ys[j] + ys[j + 1]) / 2; b += Ln(x, ys[j] + 18, x, ys[j + 1] - 18, "thin") + dot(x, m - 6) + dot(x, m + 6); } });
    ys.forEach(function (y) { xs.forEach(function (x) { b += atom(x, y, 18, "Si"); }); });
    b += arrow(181, 131, 243, 160, "a dash") + dot(250, 165, "a") + T(250, 188, "free electron", "ac s", "middle") + T(176, 112, "hole", "ac s", "middle");
    b += T(330, 70, "Each line", "m", "start") + T(330, 86, "is a bond", "m", "start") + T(330, 102, "holding two", "m", "start") + T(330, 118, "electrons", "m", "start");
    return svg(420, 225, b, "Silicon lattice with one broken bond: a free electron and a hole");
  };
  F.bands = function () {
    var b = arrow(14, 215, 14, 22) + T(22, 26, "Energy", "m", "start");
    var x = 40; b += Rect(x, 28, 110, 36, "band") + Rect(x, 168, 110, 36, "bandf") + arrow2(x + 55, 66, x + 55, 166, "a") + T(x + 60, 120, "E_g > 5 eV", "ac", "start") + T(x + 55, 51, "conduction band", "s", "middle") + T(x + 55, 191, "valence band", "s", "middle") + T(x + 55, 228, "Insulator", "b", "middle");
    x = 180; b += Rect(x, 28, 110, 50, "band") + Rect(x, 140, 110, 64, "bandf") + arrow2(x + 30, 80, x + 30, 138, "a") + T(x + 38, 114, "E_g ≈ 1.1 eV", "ac", "start") + dot(x + 70, 62) + dot(x + 88, 52) + hole(x + 70, 152) + hole(x + 90, 160) + T(x + 55, 228, "Semiconductor (Si)", "b", "middle");
    x = 320; b += Rect(x, 50, 110, 80, "band") + Rect(x, 105, 110, 99, "bandf") + T(x + 55, 92, "bands overlap", "s", "middle") + T(x + 55, 228, "Conductor (metal)", "b", "middle");
    return svg(440, 238, b, "Energy bands of an insulator, a semiconductor and a conductor");
  };
  F.dopants = function () {
    var b = "";
    [[110, "P", "n-type: phosphorus (5 valence electrons)"], [330, "B", "p-type: boron (3 valence electrons)"]].forEach(function (p, k) {
      var cx = p[0], cy = 92, nb = [[cx - 72, cy], [cx + 72, cy], [cx, cy - 64], [cx, cy + 64]];
      nb.forEach(function (n, i) {
        var dx = n[0] - cx, dy = n[1] - cy, L = Math.sqrt(dx * dx + dy * dy), ux = dx / L, uy = dy / L, mx = cx + ux * 38, my = cy + uy * 38;
        b += Ln(cx + ux * 20, cy + uy * 20, n[0] - ux * 16, n[1] - uy * 16, "thin");
        if (k === 1 && i === 1) b += dot(mx - 6, my) + hole(mx + 6, my);
        else b += dot(mx - ux * 6 - uy * 0, my - uy * 6) + dot(mx + ux * 6, my + uy * 6);
        b += atom(n[0], n[1], 16, "Si");
      });
      b += atom(cx, cy, 20, p[1], "a");
      if (k === 0) b += dot(cx + 36, cy - 34, "a") + T(cx + 44, cy - 38, "extra electron:", "ac s", "start") + T(cx + 44, cy - 24, "free to move", "ac s", "start");
      else b += T(cx + 34, cy + 26, "hole", "ac s", "start");
      b += T(cx, 190, p[2], "s", "middle");
    });
    return svg(440, 200, b, "Donor (phosphorus) and acceptor (boron) atoms in a silicon lattice");
  };
  F.levels = function () {
    var b = "";
    [[50, "n"], [270, "p"]].forEach(function (p) {
      var x = p[0], w = 160;
      b += Rect(x, 14, w, 30, "band") + Rect(x, 166, w, 30, "bandf") + Ln(x, 44, x + w, 44, "thick") + Ln(x, 166, x + w, 166, "thick");
      b += T(x - 6, 48, "E_C", "s", "end") + T(x - 6, 170, "E_V", "s", "end");
      if (p[1] === "n") {
        b += Ln(x + 12, 60, x + w - 12, 60, "a dash") + T(x - 6, 64, "E_D", "ac s", "end");
        [30, 70, 110, 140].forEach(function (d) { b += T(x + d, 75, "+", "ok b", "middle"); });
        [30, 70, 110, 140].forEach(function (d) { b += dot(x + d, 30); });
        b += T(x + w / 2, 104, "E_D ≈ 0.045 eV below E_C", "m", "middle") + T(x + w / 2, 132, "electrons in the", "m", "middle") + T(x + w / 2, 146, "conduction band", "m", "middle") + T(x + w / 2, 212, "n-type", "b", "middle");
      } else {
        b += Ln(x + 12, 150, x + w - 12, 150, "a dash") + T(x - 6, 154, "E_A", "ac s", "end");
        [30, 70, 110, 140].forEach(function (d) { b += T(x + d, 145, "−", "bad b", "middle"); });
        [30, 70, 110, 140].forEach(function (d) { b += hole(x + d, 181); });
        b += T(x + w / 2, 70, "holes in the", "m", "middle") + T(x + w / 2, 84, "valence band", "m", "middle") + T(x + w / 2, 116, "E_A ≈ 0.044 eV above E_V", "m", "middle") + T(x + w / 2, 212, "p-type", "b", "middle");
      }
    });
    return svg(440, 220, b, "Band diagrams with the donor level near E_C and the acceptor level near E_V");
  };
  F.junction = function () {
    var b = Rect(180, 30, 100, 110, "shade") + Rect(20, 30, 420, 110, "w") + Ln(180, 30, 180, 140, "dash thin") + Ln(280, 30, 280, 140, "dash thin") + Ln(230, 30, 230, 140, "thin");
    [45, 85, 125, 160].forEach(function (x, i) { [52, 84, 116].forEach(function (y, j) { b += hole(x + ((i + j) % 2) * 6, y); }); });
    [300, 340, 380, 415].forEach(function (x, i) { [52, 84, 116].forEach(function (y, j) { b += dot(x + ((i + j) % 2) * 6, y); }); });
    [195, 215].forEach(function (x) { [55, 87, 119].forEach(function (y) { b += T(x, y + 5, "−", "bad b", "middle"); }); });
    [245, 265].forEach(function (x) { [55, 87, 119].forEach(function (y) { b += T(x, y + 5, "+", "ok b", "middle"); }); });
    b += T(100, 22, "p side", "b", "middle") + T(360, 22, "n side", "b", "middle") + T(230, 22, "depletion region", "m", "middle");
    b += arrow(272, 160, 188, 160, "a") + T(230, 178, "field E (n → p)", "ac s", "middle");
    b += hole(30, 196) + T(40, 200, "hole", "s", "start") + dot(30, 214) + T(40, 218, "free electron", "s", "start");
    b += T(300, 200, "− fixed acceptor ion", "s", "start") + T(300, 218, "+ fixed donor ion", "s", "start") + T(230, 236, "barrier V_0 ≈ 0.7 V (Si) across the junction", "m", "middle");
    return svg(460, 244, b, "A p-n junction with its depletion region, fixed ions and built-in field");
  };
  F.iv = function () {
    var b = arrow(20, 160, 405, 160) + arrow(230, 258, 230, 14) + T(402, 178, "v", "b", "end") + T(240, 22, "i", "b", "start");
    b += '<path class="w a" d="M230,160 C 285,160 300,150 312,16"/>';
    b += '<path class="w a" d="M230,160 L 104,163 C 94,165 90,190 84,256"/>';
    b += Ln(300, 155, 300, 165) + T(300, 178, "≈ 0.7 V (Si)", "m", "middle");
    b += T(320, 90, "forward bias:", "s", "start") + T(320, 105, "current rises", "s", "start") + T(320, 120, "steeply", "s", "start");
    b += T(160, 150, "reverse bias", "s", "middle") + T(165, 182, "tiny current −I_S", "m", "middle");
    b += T(100, 222, "breakdown at −V_Z", "s", "start");
    return svg(420, 266, b, "Diode current-voltage characteristic");
  };
  F.diodesym = function () {
    var b = diode(70, 55, 310, 55) + T(60, 47, "+", "ok b", "end") + T(322, 47, "−", "bad b", "start");
    b += T(110, 84, "anode (p side)", "s", "middle") + T(270, 84, "cathode (n side)", "s", "middle") + T(192, 25, "triangle → bar", "m", "middle");
    b += arrow(130, 106, 254, 106, "a") + T(192, 126, "forward (conventional) current flows this way only", "ac s", "middle");
    return svg(380, 134, b, "Diode symbol with anode and cathode");
  };
  F.twodiode = function (r1, r2, v, x0, label) {
    x0 = x0 || 0; var x = x0 + 130, b = "";
    b += T(x, 16, "+" + v + " V", "b", "middle") + Ci(x, 26, 3) + Ln(x, 29, x, 40) + res(x, 40, x, 100) + T(x + 14, 74, r1 + " kΩ", "s", "start");
    b += diode(x, 100, x, 150) + T(x + 16, 130, "D_2", "s", "start");
    b += Ln(x, 150, x, 175) + dot(x, 160) + T(x + 10, 166, "B (V)", "ac s", "start");
    b += res(x, 175, x, 235) + T(x + 14, 209, r2 + " kΩ", "s", "start") + Ln(x, 235, x, 245) + Ci(x, 248, 3) + T(x, 268, "−" + v + " V", "b", "middle");
    b += diode(x0 + 40, 160, x, 160) + Ln(x0 + 40, 160, x0 + 40, 170) + gnd(x0 + 40, 170) + T(x0 + 85, 186, "D_1", "s", "middle");
    b += arrow(x0 + 62, 144, x0 + 104, 144, "a") + T(x0 + 83, 136, "I", "ac b", "middle");
    if (label) b += T(x0 + 100, 292, label, "b", "middle");
    return b;
  };
  F.twodiodeSvg = function (r1, r2, v) { return svg(220, 280, F.twodiode(r1, r2, v, 0, ""), "Two-diode circuit"); };
  F.models = function () {
    var b = "";
    [[10, "Ideal", "short or open"], [160, "Constant drop", "fixed 0.7 V when on"], [310, "Piecewise linear", "V_DO plus r_D"]].forEach(function (p, k) {
      var px = p[0], ox = px + 40, oy = 140;
      b += arrow(px + 4, oy, px + 140, oy, "thin") + arrow(ox, oy + 8, ox, 26, "thin") + T(px + 138, oy + 14, "v", "m", "end") + T(ox + 6, 32, "i", "m", "start");
      if (k === 0) b += Ln(ox, oy, ox, 34, "a thick") + Ln(px + 6, oy, ox, oy, "a thick");
      if (k === 1) b += Ln(px + 6, oy, ox + 50, oy, "a thick") + Ln(ox + 50, oy, ox + 50, 34, "a thick") + T(ox + 50, oy + 14, "0.7 V", "m", "middle");
      if (k === 2) b += Ln(px + 6, oy, ox + 44, oy, "a thick") + Ln(ox + 44, oy, ox + 88, 34, "a thick") + T(ox + 44, oy + 14, "V_DO", "m", "middle") + T(ox + 60, 70, "slope 1/r_D", "ac s", "end");
      b += T(px + 75, 172, p[1], "b", "middle") + T(px + 75, 188, p[2], "m", "middle");
    });
    return svg(460, 196, b, "Ideal, constant-drop and piecewise-linear diode models");
  };
  F.sine = function () {
    var y0 = 110, A = 70, x0 = 50, Tp = 320, b = arrow(40, y0, 420, y0, "thin") + arrow(x0, 200, x0, 18, "thin") + T(418, 128, "t", "m", "end") + T(58, 24, "v", "m", "start");
    b += wave(x0, x0 + Tp, y0, A, Tp, sin, "a");
    b += arrow(130, y0, 130, y0 - A + 2, "") + T(136, 78, "V_p", "b", "start");
    b += Ln(130, y0 - A, 405, y0 - A, "dash thin") + Ln(290, y0 + A, 405, y0 + A, "dash thin") + arrow2(398, y0 - A, 398, y0 + A, "") + T(392, 100, "V_pp = 2V_p", "s", "end");
    b += Ln(x0, y0 - 0.707 * A, 215, y0 - 0.707 * A, "dash thin ok") + T(182, 52, "V_rms = 0.707 V_p", "ok s", "start");
    b += arrow2(x0, 214, x0 + Tp, 214, "thin") + T(x0 + Tp / 2, 207, "period T = 1/f (20 ms at 50 Hz)", "m", "middle");
    return svg(430, 224, b, "Sine wave with peak, peak-to-peak, rms and period");
  };
  function rectFig(full, title, note) {
    var y0 = 100, A = 62, x0 = 40, Tp = 180, b = arrow(30, y0, 420, y0, "thin");
    b += wave(x0, x0 + 2 * Tp, y0, A, Tp, sin, "dash thin");
    b += wave(x0, x0 + 2 * Tp, y0, A - 6, Tp, function (u) { var s = sin(u); return full ? Math.abs(s) : Math.max(0, s); }, "a thick");
    b += T(x0 + Tp / 4 + 12, 34, title, "ac s", "start") + T(225, 190, note, "m", "middle") + T(410, 92, "t", "m", "end");
    b += T(x0 + 3 * Tp / 4, y0 + A + 16, "input (dashed)", "m", "middle");
    return svg(430, 200, b, full ? "Full-wave rectified output" : "Half-wave rectified output");
  }
  F.hw = function () { return rectFig(false, "V_p(out) = V_p(sec) − 0.7 V", "Only the positive half-cycles reach the load; f_out = f_in"); };
  F.fw = function () { return rectFig(true, "bridge: V_p(out) = V_p(sec) − 1.4 V", "Every half-cycle becomes a positive hump; f_out = 2 f_in"); };
  F.filt = function () {
    var y0 = 170, A = 120, x0 = 30, half = 90, d = 0.2 / half, cap = 0, pts = [], vmin = 1, b = arrow(20, y0, 420, y0, "thin");
    b += wave(x0, x0 + 4 * half, y0, A, 2 * half, function (u) { return Math.abs(sin(u)); }, "dash thin");
    for (var x = x0; x <= x0 + 4 * half; x += 1) {
      var h = Math.abs(sin((x - x0) / (2 * half))), was = cap; cap = Math.max(h, cap - d);
      if (x > x0 + half && cap < vmin) vmin = cap;
      pts.push(x + "," + r2(y0 - A * cap));
    }
    b += P(pts.join(" "), "a thick");
    var yt = y0 - A, yb = y0 - A * vmin, ym = (yt + yb) / 2;
    b += Ln(x0 + 40, yt, 412, yt, "dash thin") + Ln(x0 + 150, yb, 412, yb, "dash thin") + arrow2(406, yt, 406, yb, "") + T(400, yb + 18, "V_r(pp)", "b", "end");
    b += T(x0 + 150, yt - 8, "average V_DC ≈ V_p − V_r(pp)/2", "ok s", "start");
    b += T(220, 196, "C charges at each peak, then discharges through R_L until the next hump", "m", "middle");
    return svg(430, 204, b, "Capacitor-filtered full-wave output with ripple");
  };
  F.bjt = function () {
    var b = "";
    [[110, false], [320, true]].forEach(function (p) {
      var cx = p[0], cy = 95, pnp = p[1];
      b += Ci(cx, cy, 38, "w") + Ln(cx - 12, cy - 22, cx - 12, cy + 22, "thick") + Ln(cx - 62, cy, cx - 12, cy);
      b += Ln(cx - 12, cy - 10, cx + 18, cy - 30) + Ln(cx + 18, cy - 30, cx + 18, cy - 66);
      b += Ln(cx - 12, cy + 10, cx + 18, cy + 30) + Ln(cx + 18, cy + 30, cx + 18, cy + 66);
      b += pnp ? head(cx - 2, cy + 16.7, -0.832, -0.555, "", 7.5) : head(cx + 13, cy + 26.7, 0.832, 0.555, "", 7.5);
      b += T(cx + 26, cy - 50, "C", "b", "start") + T(cx - 66, cy - 8, "B", "b", "start") + T(cx + 26, cy + 58, "E", "b", "start");
      if (!pnp) b += arrow(cx + 40, cy - 86, cx + 40, cy - 56, "a") + T(cx + 46, cy - 72, "I_C", "ac s", "start") + arrow(cx - 60, cy + 14, cx - 30, cy + 14, "a") + T(cx - 52, cy + 32, "I_B", "ac s", "start") + arrow(cx + 40, cy + 54, cx + 40, cy + 84, "a") + T(cx + 46, cy + 74, "I_E", "ac s", "start");
      else b += arrow(cx + 40, cy + 84, cx + 40, cy + 54, "a") + T(cx + 46, cy + 74, "I_E", "ac s", "start") + arrow(cx - 30, cy + 14, cx - 60, cy + 14, "a") + T(cx - 52, cy + 32, "I_B", "ac s", "start") + arrow(cx + 40, cy - 56, cx + 40, cy - 86, "a") + T(cx + 46, cy - 72, "I_C", "ac s", "start");
      b += T(cx, 200, pnp ? "PNP: arrow points in" : "NPN: arrow points out", "b", "middle");
    });
    b += T(215, 222, "Both: I_E = I_C + I_B,  I_C = βI_B", "m", "middle");
    return svg(430, 230, b, "NPN and PNP transistor symbols with current directions");
  };
  F.twodiodeBoth = function () { return svg(420, 300, F.twodiode(10, 5, 10, 0, "(a) top 10 kΩ, bottom 5 kΩ") + F.twodiode(5, 10, 10, 210, "(b) top 5 kΩ, bottom 10 kΩ"), "Two two-diode circuits from the lecture"); };
  F.tx = tx;
  return F;
})();

/* token name → drawn figure */
var SVGFIG = {
  lattice: FIG.lattice, bands: FIG.bands, dopants: FIG.dopants, levels: FIG.levels, junction: FIG.junction, iv: FIG.iv,
  diodesym: FIG.diodesym, twodiode: FIG.twodiodeBoth, models: FIG.models, sine: FIG.sine, hw: FIG.hw, fw: FIG.fw, filt: FIG.filt, bjt: FIG.bjt
};

/* ------------------------------------------------------------------ number parsing */
function parseNum(str) {
  if (str == null) return NaN;
  var sup = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9", "⁻": "-" };
  var s = String(str).trim().replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g, function (m) { return "^" + m.split("").map(function (c) { return sup[c]; }).join(""); });
  s = s.replace(/[−–—]/g, "-").replace(/\s+/g, "").replace(/,(?=\d{3}(\D|$))/g, "").replace(/,/g, ".");
  var m = s.match(/^([-+]?(?:\d+\.?\d*|\.\d+))(?:[eE]([-+]?\d+)|(?:x|X|×|\*)10\^?([-+]?\d+))?([a-zA-ZΩμµ%°/]*)$/);
  if (!m) { m = s.match(/^10\^([-+]?\d+)([a-zA-ZΩμµ%°/]*)$/); return m ? Math.pow(10, +m[1]) : NaN; }
  var v = parseFloat(m[1]), e = m[2] || m[3];
  return e ? v * Math.pow(10, +e) : v;
}
function numOk(x, a) {
  if (isNaN(x)) return false;
  var tol = a.tol == null ? 0.02 : a.tol, abs = a.abs == null ? 1e-9 : a.abs;
  return Math.abs(x - a.v) <= Math.max(tol * Math.abs(a.v), abs);
}
function fmtNum(x, n) {
  n = n || 3;
  if (x === 0) return "0";
  var ax = Math.abs(x);
  if (ax >= 1e5 || ax < 1e-3) { var e = Math.floor(Math.log10(ax)), m = x / Math.pow(10, e); m = +m.toPrecision(n); if (Math.abs(m) >= 10) { m /= 10; e += 1; } return m + " × 10<sup>" + (e < 0 ? "−" + (-e) : e) + "</sup>"; }
  var s = (+x.toPrecision(n)).toString();
  return s.replace("-", "−");
}

/* ------------------------------------------------------------------ drills */
var DRILLS = (function () {
  var f = fmtNum, sci = function (x) { return fmtNum(x, 3); };
  function E(m, e) { return m + " × 10<sup>" + e + "</sup>"; }
  function steps(a) { return '<ol class="steps">' + a.map(function (s) { return "<li>" + s + "</li>"; }).join("") + "</ol>"; }
  var D = {};

  D.carriers = { name: "Carrier concentrations in doped silicon", lesson: "doping", gen: function (r) {
    var type = r.pick(["n", "p"]), mt = r.pick([1, 2, 5]), ex = r.int(14, 17), N = mt * Math.pow(10, ex), ni = 1.5e10, min = ni * ni / N;
    var maj = type === "n" ? "n" : "p", mi = type === "n" ? "p" : "n";
    return { q: "Silicon at 300 K (n<sub>i</sub> = 1.5 × 10<sup>10</sup> cm<sup>−3</sup>) is doped with " + (type === "n" ? "N<sub>D</sub>" : "N<sub>A</sub>") + " = " + E(mt, ex) + " cm<sup>−3</sup> " + (type === "n" ? "donors" : "acceptors") + ". Find the electron and hole concentrations.",
      ask: [{ k: maj, label: maj + " (majority)", unit: "cm<sup>−3</sup>", v: N, tol: 0.02 }, { k: mi, label: mi + " (minority)", unit: "cm<sup>−3</sup>", v: min, tol: 0.03 }],
      sol: steps(["Every dopant is ionised at room temperature, so the majority concentration equals the doping: " + maj + " ≈ " + E(mt, ex) + " cm<sup>−3</sup>.", "Mass-action law: n p = n<sub>i</sub><sup>2</sup> = 2.25 × 10<sup>20</sup>.", mi + " = n<sub>i</sub><sup>2</sup> / " + maj + " = 2.25 × 10<sup>20</sup> / " + E(mt, ex) + " = <b>" + sci(min) + " cm<sup>−3</sup></b>."]),
      tip: "Type numbers like 2.25e4 or 2.25x10^4." };
  } };

  D.ni = { name: "Intrinsic concentration n<sub>i</sub> at a temperature", lesson: "intrinsic", gen: function (r) {
    var T = r.pick([300, 350, 400, 450, 500]), B = 5.23e15, Eg = 1.1, k = 8.62e-5, kT = k * T, x = Eg / (2 * kT), ni = B * Math.pow(T, 1.5) * Math.exp(-x);
    return { q: "Find n<sub>i</sub> for silicon at " + T + " K. Use n<sub>i</sub> = B T<sup>3/2</sup> e<sup>−E<sub>g</sub>/2kT</sup> with B = 5.23 × 10<sup>15</sup> cm<sup>−3</sup>K<sup>−3/2</sup>, E<sub>g</sub> = 1.1 eV and k = 8.62 × 10<sup>−5</sup> eV/K.",
      ask: [{ k: "kT", label: "kT", unit: "eV", v: kT, tol: 0.01 }, { k: "x", label: "E<sub>g</sub>/2kT", unit: "", v: x, tol: 0.01 }, { k: "ni", label: "n<sub>i</sub>", unit: "cm<sup>−3</sup>", v: ni, tol: 0.06 }],
      sol: steps(["kT = 8.62 × 10<sup>−5</sup> × " + T + " = <b>" + f(kT, 4) + " eV</b>.", "E<sub>g</sub>/2kT = 1.1 / " + f(2 * kT, 4) + " = <b>" + f(x, 4) + "</b>, so e<sup>−" + f(x, 4) + "</sup> = " + sci(Math.exp(-x)) + ".", "T<sup>3/2</sup> = " + T + "<sup>1.5</sup> = " + f(Math.pow(T, 1.5), 5) + ".", "n<sub>i</sub> = 5.23 × 10<sup>15</sup> × " + f(Math.pow(T, 1.5), 5) + " × " + sci(Math.exp(-x)) + " = <b>" + sci(ni) + " cm<sup>−3</sup></b>."]),
      tip: "The exponential is very sensitive: keep 4 significant figures in E<sub>g</sub>/2kT." };
  } };

  D.vbi = { name: "Built-in potential of a p–n junction", lesson: "junction", gen: function (r) {
    var ma = r.pick([1, 2, 5]), ea = r.int(15, 18), md = r.pick([1, 2, 5]), ed = r.int(15, 18), NA = ma * Math.pow(10, ea), ND = md * Math.pow(10, ed), ni = 1.5e10, ratio = NA * ND / (ni * ni), V = 0.026 * Math.log(ratio);
    return { q: "A silicon junction at 300 K has N<sub>A</sub> = " + E(ma, ea) + " cm<sup>−3</sup> and N<sub>D</sub> = " + E(md, ed) + " cm<sup>−3</sup>. With n<sub>i</sub> = 1.5 × 10<sup>10</sup> cm<sup>−3</sup> and V<sub>T</sub> = 0.026 V, find V<sub>bi</sub>.",
      ask: [{ k: "ratio", label: "N<sub>A</sub>N<sub>D</sub>/n<sub>i</sub><sup>2</sup>", unit: "", v: ratio, tol: 0.02 }, { k: "V", label: "V<sub>bi</sub>", unit: "V", v: V, tol: 0.01 }],
      sol: steps(["N<sub>A</sub>N<sub>D</sub> = " + sci(NA * ND) + "; n<sub>i</sub><sup>2</sup> = 2.25 × 10<sup>20</sup>.", "Ratio = <b>" + sci(ratio) + "</b>; ln(ratio) = " + f(Math.log(ratio), 4) + ".", "V<sub>bi</sub> = 0.026 × " + f(Math.log(ratio), 4) + " = <b>" + f(V, 3) + " V</b>."]),
      tip: "Use ln, not log<sub>10</sub>, and remember to square n<sub>i</sub>." };
  } };

  D.shockley = { name: "The diode equation", lesson: "real", gen: function (r) {
    var IS = r.pick([1e-14, 2e-14, 5e-15, 1e-15]), v = r.pick([0.6, 0.62, 0.65, 0.68, 0.7, 0.72]), VT = 0.026, i = IS * Math.exp(v / VT) * 1000, i2 = r.pick([0.5, 1, 2, 5, 10]), v2 = VT * Math.log(i2 / 1000 / IS);
    return { q: "A diode has I<sub>S</sub> = " + sci(IS) + " A and n = 1; take V<sub>T</sub> = 26 mV. (a) Find the current at v = " + v + " V. (b) Find the voltage when the current is " + i2 + " mA.",
      ask: [{ k: "i", label: "(a) i", unit: "mA", v: i, tol: 0.03 }, { k: "v", label: "(b) v", unit: "V", v: v2, tol: 0.004 }],
      sol: steps(["Forward bias, so i ≈ I<sub>S</sub> e<sup>v/V<sub>T</sub></sup> (the −1 is negligible).", "(a) v/V<sub>T</sub> = " + v + "/0.026 = " + f(v / VT, 4) + "; i = " + sci(IS) + " × e<sup>" + f(v / VT, 4) + "</sup> = <b>" + f(i, 3) + " mA</b>.", "(b) v = V<sub>T</sub> ln(i/I<sub>S</sub>) = 0.026 × ln(" + sci(i2 / 1000) + " / " + sci(IS) + ") = 0.026 × " + f(Math.log(i2 / 1000 / IS), 4) + " = <b>" + f(v2, 3) + " V</b>."]) };
  } };

  D.decade = { name: "Voltage change for a change in current", lesson: "real", gen: function (r) {
    var n = r.pick([1, 2]), V1 = r.pick([0.6, 0.65, 0.7]), I1 = r.pick([0.1, 0.5, 1, 2]), ratio = r.pick([10, 100, 0.1, 2, 5]), I2 = I1 * ratio, dV = 2.3 * n * 0.026 * Math.log10(ratio), V2 = V1 + dV;
    return { q: "A diode with n = " + n + " conducts " + I1 + " mA at " + V1 + " V. Taking V<sub>T</sub> = 26 mV, find the change in voltage and the new voltage when the current becomes " + f(I2) + " mA.",
      ask: [{ k: "dV", label: "V<sub>2</sub> − V<sub>1</sub>", unit: "mV", v: dV * 1000, tol: 0.03 }, { k: "V2", label: "V<sub>2</sub>", unit: "V", v: V2, tol: 0.004 }],
      sol: steps(["Divide the two diode equations: V<sub>2</sub> − V<sub>1</sub> = 2.3 nV<sub>T</sub> log<sub>10</sub>(I<sub>2</sub>/I<sub>1</sub>).", "I<sub>2</sub>/I<sub>1</sub> = " + f(ratio) + ", log<sub>10</sub> = " + f(Math.log10(ratio), 3) + ".", "ΔV = 2.3 × " + n + " × 26 mV × " + f(Math.log10(ratio), 3) + " = <b>" + f(dV * 1000, 3) + " mV</b>.", "V<sub>2</sub> = " + V1 + " + " + f(dV, 3) + " = <b>" + f(V2, 3) + " V</b>."]) };
  } };

  D.series = { name: "Diode in series with a resistor (models)", lesson: "models", gen: function (r) {
    var V = r.pick([5, 9, 10, 12, 15, 20]), R = r.pick([220, 330, 470, 680, 1000, 2200]), pwl = r.pick([true, false]);
    if (!pwl) { var I = (V - 0.7) / R * 1000; return { q: "A " + V + " V source drives a " + R + " Ω resistor in series with a silicon diode. Using the <b>constant-voltage-drop model</b>, find the current.", ask: [{ k: "I", label: "I", unit: "mA", v: I, tol: 0.01 }], sol: steps(["Constant-drop model: the diode is a fixed 0.7 V.", "KVL: " + V + " = I × " + R + " + 0.7.", "I = (" + V + " − 0.7)/" + R + " = <b>" + f(I, 3) + " mA</b>."]) }; }
    var I2 = (V - 0.65) / (R + 20), VD = 0.65 + I2 * 20;
    return { q: "A " + V + " V source drives a " + R + " Ω resistor in series with a diode. Using the <b>piecewise-linear model</b> (V<sub>DO</sub> = 0.65 V, r<sub>D</sub> = 20 Ω), find the current and the diode voltage.",
      ask: [{ k: "I", label: "I", unit: "mA", v: I2 * 1000, tol: 0.01 }, { k: "VD", label: "V<sub>D</sub>", unit: "V", v: VD, tol: 0.01 }],
      sol: steps(["PWL model: the diode is a 0.65 V battery in series with 20 Ω.", "KVL: " + V + " = I(" + R + ") + 0.65 + I(20).", "I = (" + V + " − 0.65)/(" + R + " + 20) = <b>" + f(I2 * 1000, 3) + " mA</b>.", "V<sub>D</sub> = 0.65 + I × 20 = <b>" + f(VD, 3) + " V</b>."]) };
  } };

  D.twodiode = { name: "Two ideal diodes: assume and check", lesson: "dcirc", gen: function (r) {
    var R1 = r.pick([2, 5, 10, 20]), R2 = r.pick([2, 5, 10, 20]), V = r.pick([5, 10, 12, 15]), I2 = V / R1, I = V / R2 - V / R1, s, Vb, Iout;
    if (I > 0) { Iout = I; Vb = 0; s = ["Assume both diodes ON. D<sub>1</sub> (a short) ties B to ground: <b>V = 0</b>.", "Current through the top resistor and D<sub>2</sub>: (" + V + " − 0)/" + R1 + " kΩ = " + f(I2) + " mA.", "Current down the bottom resistor: (0 − (−" + V + "))/" + R2 + " kΩ = " + f(V / R2) + " mA.", "KCL at B: I + " + f(I2) + " = " + f(V / R2) + ", so <b>I = " + f(I, 3) + " mA</b>.", "Check: I &gt; 0 and I<sub>D2</sub> &gt; 0, so both really are ON."]; }
    else { var Id = 2 * V / (R1 + R2); Iout = 0; Vb = -V + Id * R2; s = ["Assume both ON: V<sub>B</sub> = 0, I<sub>D2</sub> = " + V + "/" + R1 + " = " + f(I2) + " mA, bottom resistor " + f(V / R2) + " mA.", "KCL at B gives I = " + f(V / R2) + " − " + f(I2) + " = " + f(I, 3) + " mA &lt; 0. <b>Impossible</b>: D<sub>1</sub> cannot conduct backwards.", "Re-solve with D<sub>1</sub> OFF (<b>I = 0</b>): one loop, I<sub>D2</sub> = (" + V + " − (−" + V + "))/(" + R1 + " + " + R2 + ") = " + f(Id, 3) + " mA.", "V = −" + V + " + " + f(Id, 3) + " × " + R2 + " = <b>" + f(Vb, 3) + " V</b>.", "Check D<sub>1</sub>: anode 0 V, cathode " + f(Vb, 3) + " V, so it is reverse biased, as assumed."]; }
    return { q: "In the circuit, both diodes are ideal. The top resistor is " + R1 + " kΩ, the bottom resistor " + R2 + " kΩ, and the rails are ±" + V + " V. Find I (through D<sub>1</sub>) and V (at node B).", fig: FIG.twodiodeSvg(R1, R2, V),
      ask: [{ k: "I", label: "I", unit: "mA", v: Iout, tol: 0.02, abs: 0.01 }, { k: "V", label: "V", unit: "V", v: Vb, tol: 0.02, abs: 0.02 }], sol: steps(s) };
  } };

  D.led = { name: "LED series resistor", lesson: "types", gen: function (r) {
    var VS = r.pick([5, 9, 12]), c = r.pick([["red", 1.8], ["yellow", 2.0], ["green", 2.1], ["blue", 3.2]]), I = r.pick([10, 15, 20]), R = (VS - c[1]) / I * 1000, P = I * I * R / 1000;
    return { q: "A " + c[0] + " LED (V<sub>LED</sub> = " + c[1] + " V) is run at " + I + " mA from a " + VS + " V supply. Find the series resistor and the power it dissipates.",
      ask: [{ k: "R", label: "R", unit: "Ω", v: R, tol: 0.01 }, { k: "P", label: "P<sub>R</sub>", unit: "mW", v: P, tol: 0.02 }],
      sol: steps(["The resistor drops the rest of the supply: V<sub>R</sub> = " + VS + " − " + c[1] + " = " + f(VS - c[1]) + " V.", "R = V<sub>R</sub>/I = " + f(VS - c[1]) + "/" + (I / 1000) + " = <b>" + f(R, 3) + " Ω</b>.", "P = I<sup>2</sup>R = (" + (I / 1000) + ")<sup>2</sup> × " + f(R, 3) + " = <b>" + f(P, 3) + " mW</b>."]) };
  } };

  D.rms = { name: "Peak, peak-to-peak, rms and period", lesson: "supply", gen: function (r) {
    var Vr = r.pick([6, 9, 12, 15, 18, 24, 230]), fr = r.pick([50, 60]), Vp = Vr * Math.SQRT2, Tm = 1000 / fr;
    return { q: "A sine wave measures " + Vr + " V rms at " + fr + " Hz. Find V<sub>p</sub>, V<sub>pp</sub> and the period.",
      ask: [{ k: "Vp", label: "V<sub>p</sub>", unit: "V", v: Vp, tol: 0.01 }, { k: "Vpp", label: "V<sub>pp</sub>", unit: "V", v: 2 * Vp, tol: 0.01 }, { k: "T", label: "T", unit: "ms", v: Tm, tol: 0.01 }],
      sol: steps(["V<sub>p</sub> = √2 × V<sub>rms</sub> = 1.414 × " + Vr + " = <b>" + f(Vp, 4) + " V</b>.", "V<sub>pp</sub> = 2V<sub>p</sub> = <b>" + f(2 * Vp, 4) + " V</b>.", "T = 1/f = 1/" + fr + " s = <b>" + f(Tm, 3) + " ms</b>."]) };
  } };

  D.halfwave = { name: "Half-wave rectifier from the mains", lesson: "halfwave", gen: function (r) {
    var N = r.pick([5, 10, 12, 15, 20, 23]), Vs = 230 / N, Vp = Vs * Math.SQRT2, Vo = Vp - 0.7, Va = Vo / Math.PI;
    return { q: "A " + N + ":1 step-down transformer is fed from 230 V rms, 50 Hz mains and drives a half-wave rectifier (silicon diode) and a resistive load. Find V<sub>p(sec)</sub>, V<sub>p(out)</sub>, V<sub>avg</sub> and the PIV.",
      ask: [{ k: "Vps", label: "V<sub>p(sec)</sub>", unit: "V", v: Vp, tol: 0.01 }, { k: "Vpo", label: "V<sub>p(out)</sub>", unit: "V", v: Vo, tol: 0.01 }, { k: "Va", label: "V<sub>avg</sub>", unit: "V", v: Va, tol: 0.015 }, { k: "PIV", label: "PIV", unit: "V", v: Vp, tol: 0.01 }],
      sol: steps(["Secondary rms = 230/" + N + " = " + f(Vs, 4) + " V, so V<sub>p(sec)</sub> = 1.414 × " + f(Vs, 4) + " = <b>" + f(Vp, 4) + " V</b>.", "V<sub>p(out)</sub> = V<sub>p(sec)</sub> − 0.7 = <b>" + f(Vo, 4) + " V</b>.", "V<sub>avg</sub> = V<sub>p(out)</sub>/π = <b>" + f(Va, 3) + " V</b>.", "PIV = V<sub>p(sec)</sub> = <b>" + f(Vp, 4) + " V</b> (the reverse-biased diode sees the whole negative peak)."]) };
  } };

  D.bridge = { name: "Bridge rectifier", lesson: "fullwave", gen: function (r) {
    var Vs = r.pick([9, 12, 15, 18, 24]), Vp = Vs * Math.SQRT2, Vo = Vp - 1.4, Va = 2 * Vo / Math.PI, PIV = Vo + 0.7;
    return { q: "A bridge rectifier with silicon diodes is fed by a " + Vs + " V rms, 50 Hz secondary. Find V<sub>p(out)</sub>, V<sub>avg</sub>, the PIV of each diode and the output frequency.",
      ask: [{ k: "Vo", label: "V<sub>p(out)</sub>", unit: "V", v: Vo, tol: 0.01 }, { k: "Va", label: "V<sub>avg</sub>", unit: "V", v: Va, tol: 0.015 }, { k: "PIV", label: "PIV", unit: "V", v: PIV, tol: 0.01 }, { k: "f", label: "f<sub>out</sub>", unit: "Hz", v: 100, tol: 0.001 }],
      sol: steps(["V<sub>p(sec)</sub> = 1.414 × " + Vs + " = " + f(Vp, 4) + " V.", "Two diodes conduct in series: V<sub>p(out)</sub> = " + f(Vp, 4) + " − 1.4 = <b>" + f(Vo, 4) + " V</b>.", "V<sub>avg</sub> = 2V<sub>p(out)</sub>/π = <b>" + f(Va, 3) + " V</b>.", "PIV = V<sub>p(out)</sub> + 0.7 = <b>" + f(PIV, 4) + " V</b>.", "Full wave: f<sub>out</sub> = 2 × 50 = <b>100 Hz</b>."]) };
  } };

  D.centretap = { name: "Centre-tapped full-wave rectifier", lesson: "fullwave", gen: function (r) {
    var Vs = r.pick([12, 18, 24, 30]), Vp = Vs * Math.SQRT2, Vo = Vp / 2 - 0.7, PIV = 2 * Vo + 0.7, Va = 2 * Vo / Math.PI;
    return { q: "A centre-tapped transformer has " + Vs + " V rms across the <b>whole</b> secondary and feeds a two-diode full-wave rectifier (silicon). Find V<sub>p(out)</sub>, V<sub>avg</sub> and the PIV.",
      ask: [{ k: "Vo", label: "V<sub>p(out)</sub>", unit: "V", v: Vo, tol: 0.01 }, { k: "Va", label: "V<sub>avg</sub>", unit: "V", v: Va, tol: 0.015 }, { k: "PIV", label: "PIV", unit: "V", v: PIV, tol: 0.01 }],
      sol: steps(["V<sub>p(sec)</sub> = 1.414 × " + Vs + " = " + f(Vp, 4) + " V; each half-winding gives " + f(Vp / 2, 4) + " V.", "V<sub>p(out)</sub> = V<sub>p(sec)</sub>/2 − 0.7 = <b>" + f(Vo, 4) + " V</b>.", "V<sub>avg</sub> = 2V<sub>p(out)</sub>/π = <b>" + f(Va, 3) + " V</b>.", "PIV = 2V<sub>p(out)</sub> + 0.7 = <b>" + f(PIV, 4) + " V</b>."]) };
  } };

  D.ripple = { name: "Capacitor filter ripple", lesson: "filter", gen: function (r) {
    var full, Vp, RL, C, fr, Vr;
    do { full = r.pick([true, false]); Vp = r.pick([12, 15, 18, 20, 25]); RL = r.pick([220, 470, 1000, 2200]); C = r.pick([220, 470, 1000, 2200]); fr = full ? 100 : 50; Vr = Vp / (fr * RL * C * 1e-6); } while (Vr / Vp > 0.25);
    var Vdc = Vp - Vr / 2, rf = Vr / Vdc * 100;
    return { q: "A " + (full ? "full-wave" : "half-wave") + " rectifier on 50 Hz mains gives a peak of " + Vp + " V. It feeds a " + C + " μF capacitor and a " + RL + " Ω load. Find the ripple frequency, V<sub>r(pp)</sub>, V<sub>DC</sub> and the ripple factor.",
      ask: [{ k: "f", label: "ripple frequency", unit: "Hz", v: fr, tol: 0.001 }, { k: "Vr", label: "V<sub>r(pp)</sub>", unit: "V", v: Vr, tol: 0.02 }, { k: "Vdc", label: "V<sub>DC</sub>", unit: "V", v: Vdc, tol: 0.01 }, { k: "r", label: "ripple factor", unit: "%", v: rf, tol: 0.03 }],
      sol: steps([(full ? "Full wave: f = 2 × 50 = " : "Half wave: f = f<sub>in</sub> = ") + "<b>" + fr + " Hz</b>.", "V<sub>r(pp)</sub> ≈ V<sub>p</sub>/(f R<sub>L</sub> C) = " + Vp + "/(" + fr + " × " + RL + " × " + C + " × 10<sup>−6</sup>) = <b>" + f(Vr, 3) + " V</b>.", "V<sub>DC</sub> ≈ V<sub>p</sub> − V<sub>r</sub>/2 = <b>" + f(Vdc, 4) + " V</b>.", "r = V<sub>r(pp)</sub>/V<sub>DC</sub> × 100 = <b>" + f(rf, 3) + " %</b>."]) };
  } };

  D.zener = { name: "Zener regulator currents", lesson: "regulator", gen: function (r) {
    var VZ, Vin, R, RL, IR, IL, IZ;
    do { VZ = r.pick([5.1, 6.2, 9.1, 12]); Vin = VZ + r.pick([3, 5, 6, 8]); R = r.pick([100, 150, 220, 330]); RL = r.pick([470, 1000, 2200]); IR = (Vin - VZ) / R * 1000; IL = VZ / RL * 1000; IZ = IR - IL; } while (IZ < 2);
    return { q: "A " + VZ + " V Zener regulator is fed from " + f(Vin, 3) + " V through R = " + R + " Ω and drives R<sub>L</sub> = " + RL + " Ω. Find I<sub>R</sub>, I<sub>L</sub> and I<sub>Z</sub>.",
      ask: [{ k: "IR", label: "I<sub>R</sub>", unit: "mA", v: IR, tol: 0.01 }, { k: "IL", label: "I<sub>L</sub>", unit: "mA", v: IL, tol: 0.01 }, { k: "IZ", label: "I<sub>Z</sub>", unit: "mA", v: IZ, tol: 0.02 }],
      sol: steps(["The Zener holds the load at V<sub>Z</sub> = " + VZ + " V.", "I<sub>R</sub> = (V<sub>in</sub> − V<sub>Z</sub>)/R = (" + f(Vin, 3) + " − " + VZ + ")/" + R + " = <b>" + f(IR, 3) + " mA</b>.", "I<sub>L</sub> = V<sub>Z</sub>/R<sub>L</sub> = " + VZ + "/" + RL + " = <b>" + f(IL, 3) + " mA</b>.", "KCL: I<sub>Z</sub> = I<sub>R</sub> − I<sub>L</sub> = <b>" + f(IZ, 3) + " mA</b>."]) };
  } };

  D.lm317 = { name: "LM317 output voltage", lesson: "regulator", gen: function (r) {
    var R1 = 240;
    if (r.pick([true, false])) { var R2 = r.pick([240, 470, 720, 1000, 1500, 2200, 2700]), V = 1.25 * (1 + R2 / R1);
      return { q: "An LM317 has R<sub>1</sub> = 240 Ω and R<sub>2</sub> = " + R2 + " Ω. Neglecting I<sub>adj</sub>, find V<sub>out</sub>.", ask: [{ k: "V", label: "V<sub>out</sub>", unit: "V", v: V, tol: 0.01 }], sol: steps(["V<sub>out</sub> = 1.25(1 + R<sub>2</sub>/R<sub>1</sub>) = 1.25 × (1 + " + R2 + "/240) = <b>" + f(V, 3) + " V</b>."]) }; }
    var Vt = r.pick([5, 6, 9, 12, 15]), R2b = R1 * (Vt / 1.25 - 1);
    return { q: "An LM317 has R<sub>1</sub> = 240 Ω. Neglecting I<sub>adj</sub>, what R<sub>2</sub> gives V<sub>out</sub> = " + Vt + " V?", ask: [{ k: "R2", label: "R<sub>2</sub>", unit: "Ω", v: R2b, tol: 0.01 }], sol: steps(["Rearrange V<sub>out</sub> = 1.25(1 + R<sub>2</sub>/R<sub>1</sub>): R<sub>2</sub> = R<sub>1</sub>(V<sub>out</sub>/1.25 − 1).", "R<sub>2</sub> = 240 × (" + Vt + "/1.25 − 1) = <b>" + f(R2b, 3) + " Ω</b>."]) };
  } };

  D.alphabeta = { name: "α, β and the three currents", lesson: "bjt", gen: function (r) {
    var mode = r.int(0, 2);
    if (mode === 0) { var b = r.pick([50, 80, 100, 150, 200, 250]), a = b / (b + 1); return { q: "A BJT has β = " + b + ". Find α.", ask: [{ k: "a", label: "α", unit: "", v: a, tol: 0.0005 }], sol: steps(["α = β/(β + 1) = " + b + "/" + (b + 1) + " = <b>" + a.toFixed(4) + "</b>."]) }; }
    if (mode === 1) { var a2 = r.pick([0.98, 0.99, 0.995, 0.975, 0.985]), b2 = a2 / (1 - a2); return { q: "A BJT has α = " + a2 + ". Find β.", ask: [{ k: "b", label: "β", unit: "", v: b2, tol: 0.01 }], sol: steps(["β = α/(1 − α) = " + a2 + "/" + f(1 - a2, 3) + " = <b>" + f(b2, 3) + "</b>."]) }; }
    var b3 = r.pick([50, 100, 120, 150, 200]), IB = r.pick([10, 20, 25, 40, 50]), IC = b3 * IB / 1000, IE = IC + IB / 1000;
    return { q: "A BJT with β = " + b3 + " in the active region has I<sub>B</sub> = " + IB + " μA. Find I<sub>C</sub> and I<sub>E</sub>.", ask: [{ k: "IC", label: "I<sub>C</sub>", unit: "mA", v: IC, tol: 0.01 }, { k: "IE", label: "I<sub>E</sub>", unit: "mA", v: IE, tol: 0.01 }], sol: steps(["I<sub>C</sub> = βI<sub>B</sub> = " + b3 + " × " + IB + " μA = <b>" + f(IC, 4) + " mA</b>.", "I<sub>E</sub> = I<sub>C</sub> + I<sub>B</sub> = " + f(IC, 4) + " + " + (IB / 1000) + " = <b>" + f(IE, 4) + " mA</b>."]) };
  } };

  D.basebias = { name: "Base-biased NPN: active or saturated?", lesson: "bjtdc", gen: function (r) {
    var VBB = r.pick([3, 5, 6, 9]), RB = r.pick([47, 68, 100, 150, 220]), VCC = r.pick([10, 12, 15]), RC = r.pick([1, 2, 2.2, 4.7]), b = r.pick([50, 100, 150]);
    var IB = (VBB - 0.7) / RB, ICa = b * IB, ICs = (VCC - 0.2) / RC, sat = ICa > ICs, IC = sat ? ICs : ICa, VCE = sat ? 0.2 : VCC - IC * RC;
    var s = ["Emitter grounded, so V<sub>B</sub> = 0.7 V. I<sub>B</sub> = (" + VBB + " − 0.7)/" + RB + " kΩ = <b>" + f(IB, 3) + " mA</b>.", "Assume active: βI<sub>B</sub> = " + b + " × " + f(IB, 3) + " = " + f(ICa, 3) + " mA.", "The most the collector loop allows is I<sub>C(sat)</sub> = (" + VCC + " − 0.2)/" + RC + " kΩ = " + f(ICs, 3) + " mA."];
    s.push(sat ? "βI<sub>B</sub> is larger than I<sub>C(sat)</sub>, so the transistor is <b>saturated</b>: I<sub>C</sub> = <b>" + f(IC, 3) + " mA</b> and V<sub>CE</sub> = <b>0.2 V</b>." : "βI<sub>B</sub> is below I<sub>C(sat)</sub>, so it is <b>active</b>: I<sub>C</sub> = <b>" + f(IC, 3) + " mA</b>, V<sub>CE</sub> = " + VCC + " − " + f(IC, 3) + " × " + RC + " = <b>" + f(VCE, 3) + " V</b>.");
    return { q: "An NPN (β = " + b + ") has V<sub>BB</sub> = " + VBB + " V through R<sub>B</sub> = " + RB + " kΩ into the base, the emitter grounded, and V<sub>CC</sub> = " + VCC + " V through R<sub>C</sub> = " + RC + " kΩ to the collector. Find I<sub>B</sub>, I<sub>C</sub> and V<sub>CE</sub>.",
      ask: [{ k: "IB", label: "I<sub>B</sub>", unit: "mA", v: IB, tol: 0.01 }, { k: "IC", label: "I<sub>C</sub>", unit: "mA", v: IC, tol: 0.015 }, { k: "VCE", label: "V<sub>CE</sub>", unit: "V", v: VCE, tol: 0.02, abs: 0.05 }], sol: steps(s) };
  } };

  D.groundedbase = { name: "Grounded-base transistor with two supplies", lesson: "bjtdc", gen: function (r) {
    var pnp, V, RE, RC, b = 100, VE, IE, IB, IC, VC;
    do { pnp = r.pick([true, false]); V = r.pick([5, 10, 12, 15]); RE = r.pick([1, 2, 3.3, 4.7]); RC = r.pick([1, 2, 2.2]);
      VE = pnp ? 0.7 : -0.7; IE = (V - 0.7) / RE; IB = IE / (b + 1); IC = IE * b / (b + 1); VC = pnp ? -V + IC * RC : V - IC * RC;
    } while (pnp ? VC > VE - 0.3 : VC < VE + 0.3);
    var t = pnp ? "PNP" : "NPN";
    return { q: "A " + t + " transistor (β = 100) has its base grounded. The emitter connects through R<sub>E</sub> = " + RE + " kΩ to " + (pnp ? "+" : "−") + V + " V and the collector through R<sub>C</sub> = " + RC + " kΩ to " + (pnp ? "−" : "+") + V + " V. Find V<sub>E</sub>, I<sub>E</sub>, I<sub>B</sub>, I<sub>C</sub> and V<sub>C</sub>.",
      ask: [{ k: "VE", label: "V<sub>E</sub>", unit: "V", v: VE, tol: 0.01 }, { k: "IE", label: "I<sub>E</sub>", unit: "mA", v: IE, tol: 0.01 }, { k: "IB", label: "I<sub>B</sub>", unit: "mA", v: IB, tol: 0.03 }, { k: "IC", label: "I<sub>C</sub>", unit: "mA", v: IC, tol: 0.01 }, { k: "VC", label: "V<sub>C</sub>", unit: "V", v: VC, tol: 0.02, abs: 0.05 }],
      sol: steps([t + ": the emitter sits 0.7 V " + (pnp ? "above" : "below") + " the grounded base, so <b>V<sub>E</sub> = " + (pnp ? "+0.7" : "−0.7") + " V</b>.", "I<sub>E</sub> = " + (V - 0.7).toFixed(1) + " V / " + RE + " kΩ = <b>" + f(IE, 4) + " mA</b>.", "I<sub>B</sub> = I<sub>E</sub>/(β + 1) = <b>" + f(IB, 3) + " mA</b>; I<sub>C</sub> = αI<sub>E</sub> = 0.990 × " + f(IE, 4) + " = <b>" + f(IC, 4) + " mA</b>.", "V<sub>C</sub> = " + (pnp ? "−" + V + " + " : V + " − ") + f(IC, 4) + " × " + RC + " = <b>" + f(VC, 3) + " V</b>. " + (pnp ? "V<sub>EC</sub>" : "V<sub>CE</sub>") + " is well above 0.2 V, so it is active."]) };
  } };

  return D;
})();
var DRILL_ORDER = ["carriers", "ni", "vbi", "shockley", "decade", "series", "twodiode", "led", "rms", "halfwave", "bridge", "centretap", "ripple", "zener", "lm317", "alphabeta", "basebias", "groundedbase"];

/* ------------------------------------------------------------------ glossary: [term, meaning, lesson] */
var GLOSSARY = [
  ["Semiconductor", "A material whose conductivity lies between a conductor's and an insulator's and can be controlled by doping, temperature or light. Silicon and germanium are the main examples.", "bands"],
  ["Energy band", "A range of allowed electron energies that forms when many atoms pack into a crystal and their individual levels spread out.", "bands"],
  ["Valence band", "The highest band that is full at 0 K. Its electrons are held in covalent bonds.", "bands"],
  ["Conduction band", "The band above the valence band. Electrons here are free to move and carry current.", "bands"],
  ["Band gap (E<sub>g</sub>)", "The forbidden energy range between the top of the valence band and the bottom of the conduction band: about 1.1 eV for Si and 0.67 eV for Ge.", "bands"],
  ["Electron-volt (eV)", "The energy one electron gains moving through 1 V: 1.602 × 10<sup>−19</sup> J.", "bands"],
  ["Covalent bond", "A pair of electrons shared between neighbouring atoms. Each Si atom forms four.", "bands"],
  ["Intrinsic semiconductor", "A pure semiconductor. Its carriers come only from thermally broken bonds, so n = p = n<sub>i</sub>.", "intrinsic"],
  ["Electron-hole pair", "A free electron and the hole it leaves behind when a bond breaks.", "intrinsic"],
  ["Hole", "A missing electron in a bond. It behaves like a positive carrier moving through the valence band.", "intrinsic"],
  ["Thermal generation", "The breaking of bonds by heat, which creates electron-hole pairs.", "intrinsic"],
  ["Recombination", "A free electron falling back into a hole, so both carriers disappear.", "intrinsic"],
  ["Intrinsic concentration (n<sub>i</sub>)", "The electron (and hole) concentration in pure material: n<sub>i</sub> = BT<sup>3/2</sup>e<sup>−E<sub>g</sub>/2kT</sup>, about 1.5 × 10<sup>10</sup> cm<sup>−3</sup> for Si at 300 K.", "intrinsic"],
  ["Mobility (μ)", "Average drift velocity per unit electric field. Electrons are more mobile than holes.", "intrinsic"],
  ["Negative temperature coefficient", "Resistance falls as temperature rises. Semiconductors behave this way because heat creates more carriers.", "intrinsic"],
  ["Extrinsic semiconductor", "A doped semiconductor, whose carriers come mainly from the dopant.", "doping"],
  ["Doping", "Adding a tiny, controlled amount of impurity to a semiconductor to set its carrier type and concentration.", "doping"],
  ["Donor", "A pentavalent impurity (P, As, Sb) that gives one free electron per atom and becomes a fixed + ion.", "doping"],
  ["Acceptor", "A trivalent impurity (B, Al, Ga, In) that accepts an electron, creating a hole, and becomes a fixed − ion.", "doping"],
  ["Pentavalent impurity", "An atom with five valence electrons. It acts as a donor and makes n-type material.", "doping"],
  ["Trivalent impurity", "An atom with three valence electrons. It acts as an acceptor and makes p-type material.", "doping"],
  ["n-type", "Material doped with donors. Electrons are the majority carriers; the material stays electrically neutral.", "doping"],
  ["p-type", "Material doped with acceptors. Holes are the majority carriers; the material stays electrically neutral.", "doping"],
  ["Majority carrier", "The more plentiful carrier: electrons in n-type, holes in p-type.", "doping"],
  ["Minority carrier", "The less plentiful carrier: holes in n-type, electrons in p-type. Minority carriers make the reverse saturation current.", "doping"],
  ["Mass-action law", "np = n<sub>i</sub><sup>2</sup> in thermal equilibrium, so doping one carrier up pushes the other down.", "doping"],
  ["Donor level (E<sub>D</sub>)", "The energy level of donor electrons, just below E<sub>C</sub> (about 0.045 eV for P in Si).", "doping"],
  ["Acceptor level (E<sub>A</sub>)", "The energy level of acceptor states, just above E<sub>V</sub> (about 0.044 eV for B in Si).", "doping"],
  ["Drift current", "Current caused by an electric field pushing carriers.", "drift"],
  ["Diffusion current", "Current caused by carriers spreading from high to low concentration.", "drift"],
  ["Drift velocity", "The average velocity carriers gain in a field: v<sub>d</sub> = μE.", "drift"],
  ["p–n junction", "The boundary where p-type and n-type regions meet in one crystal. It is the heart of a diode.", "junction"],
  ["Depletion region", "The zone at the junction emptied of mobile carriers, leaving fixed ions: − on the p side, + on the n side. Also called the space-charge region.", "junction"],
  ["Barrier potential (V<sub>0</sub>)", "The built-in voltage across the depletion region, about 0.7 V for Si and 0.3 V for Ge. Also called the built-in potential, V<sub>bi</sub> = V<sub>T</sub> ln(N<sub>A</sub>N<sub>D</sub>/n<sub>i</sub><sup>2</sup>).", "junction"],
  ["Thermal voltage (V<sub>T</sub>)", "V<sub>T</sub> = kT/q, about 25–26 mV at room temperature.", "junction"],
  ["Forward bias", "p side (anode) more positive than n side (cathode). The barrier drops and current flows once about 0.7 V (Si) is reached.", "bias"],
  ["Reverse bias", "p side more negative than n side. The depletion region widens and only a tiny minority-carrier current flows.", "bias"],
  ["Reverse saturation current (I<sub>S</sub>)", "The tiny reverse current carried by minority carriers. It depends strongly on temperature.", "real"],
  ["Breakdown voltage", "The reverse voltage at which the reverse current suddenly rises (Zener or avalanche).", "bias"],
  ["Zener breakdown", "Breakdown in heavily doped junctions (below about 5 V) where the field itself tears electrons out of bonds.", "bias"],
  ["Avalanche breakdown", "Breakdown where fast minority carriers knock more electrons free by impact ionisation, multiplying the current. Typical above about 7 V.", "bias"],
  ["Diode", "A two-terminal p–n junction device that conducts easily in one direction only.", "ideal"],
  ["Anode", "The p side of a diode: the triangle side of the symbol.", "ideal"],
  ["Cathode", "The n side of a diode: the bar side of the symbol.", "ideal"],
  ["Ideal diode", "A model: a short circuit (0 V) when forward biased and an open circuit (0 A) when reverse biased.", "ideal"],
  ["Rectification", "Converting AC to one-direction (pulsating DC) current using diodes.", "ideal"],
  ["Assume and check", "The method for diode circuits: assume each diode's state, solve, then check the currents and voltages agree with the assumptions.", "dcirc"],
  ["Thévenin equivalent", "Any linear circuit seen from two terminals can be replaced by one source V<sub>Th</sub> (open-circuit voltage) in series with R<sub>Th</sub> (resistance with sources off).", "dcirc"],
  ["KCL", "Kirchhoff's current law: the total current into a node equals the total current out.", "dcirc"],
  ["KVL", "Kirchhoff's voltage law: the voltages round any closed loop add to zero.", "dcirc"],
  ["Diode equation", "i = I<sub>S</sub>(e<sup>v/nV<sub>T</sub></sup> − 1), the Shockley equation for a real diode.", "real"],
  ["Emission coefficient (n)", "The ideality factor in the diode equation, between 1 and 2.", "real"],
  ["Cut-in voltage", "The forward voltage where current starts to rise noticeably: about 0.5 V for Si, with full conduction near 0.7 V.", "real"],
  ["Constant-voltage-drop model", "A model treating a conducting Si diode as a fixed 0.7 V drop.", "models"],
  ["Piecewise-linear model", "A model treating a conducting diode as a battery V<sub>DO</sub> in series with a resistance r<sub>D</sub>.", "models"],
  ["Iterative analysis", "Solving a diode circuit by repeatedly updating the current and the diode voltage until they agree.", "models"],
  ["Zener diode", "A diode designed to work in reverse breakdown, where its voltage stays almost constant. Used as a voltage regulator.", "types"],
  ["LED", "Light-emitting diode: emits light when forward biased (about 2 V). It needs a series current-limiting resistor.", "types"],
  ["RMS value", "The DC-equivalent value of an AC voltage: V<sub>rms</sub> = 0.707V<sub>p</sub> for a sine wave.", "supply"],
  ["Peak and peak-to-peak", "V<sub>p</sub> is the maximum from zero; V<sub>pp</sub> = 2V<sub>p</sub> is from the negative peak to the positive peak.", "supply"],
  ["Turns ratio", "The ratio of secondary to primary turns; it sets V<sub>sec</sub> = V<sub>pri</sub>N<sub>sec</sub>/N<sub>pri</sub>.", "supply"],
  ["DC power supply", "Transformer → rectifier → filter → regulator: turns mains AC into steady DC.", "supply"],
  ["Half-wave rectifier", "One diode that passes only one half of each cycle: f<sub>out</sub> = f<sub>in</sub>, V<sub>avg</sub> = V<sub>p</sub>/π.", "halfwave"],
  ["Peak inverse voltage (PIV)", "The largest reverse voltage a diode must withstand in the circuit. Choose a diode rated above it.", "halfwave"],
  ["Average (DC) value", "The mean of the output waveform: V<sub>p</sub>/π for half-wave, 2V<sub>p</sub>/π for full-wave.", "halfwave"],
  ["Full-wave rectifier", "A rectifier that uses both halves of the cycle: f<sub>out</sub> = 2f<sub>in</sub>.", "fullwave"],
  ["Centre-tapped rectifier", "A full-wave rectifier using two diodes and a centre-tapped transformer; each diode gets half the secondary.", "fullwave"],
  ["Bridge rectifier", "A full-wave rectifier using four diodes, two of which conduct on each half-cycle: V<sub>p(out)</sub> = V<sub>p(sec)</sub> − 1.4 V.", "fullwave"],
  ["Capacitor-input filter", "A capacitor across the rectifier output that charges at each peak and supplies the load between peaks.", "filter"],
  ["Ripple voltage", "The small peak-to-peak variation left on the filtered DC: V<sub>r(pp)</sub> ≈ V<sub>p</sub>/(fR<sub>L</sub>C).", "filter"],
  ["Ripple factor", "Ripple divided by DC level: r = V<sub>r(pp)</sub>/V<sub>DC</sub>. Smaller is better.", "filter"],
  ["Surge current", "The large current that charges an empty filter capacitor at switch-on.", "filter"],
  ["Voltage regulator", "A circuit that keeps the output voltage constant despite changes in input voltage or load current.", "regulator"],
  ["Line regulation", "How much the output changes for a change in input voltage. Smaller is better.", "regulator"],
  ["Load regulation", "How much the output changes as the load current changes. Smaller is better.", "regulator"],
  ["78XX / 79XX", "Three-terminal fixed regulators: 78XX gives +XX V, 79XX gives −XX V.", "regulator"],
  ["LM317", "An adjustable positive regulator: V<sub>out</sub> = 1.25(1 + R<sub>2</sub>/R<sub>1</sub>).", "regulator"],
  ["BJT", "Bipolar junction transistor: two junctions (BE and BC) in an NPN or PNP sandwich. A current-controlled device.", "bjt"],
  ["Emitter, base, collector", "The three BJT terminals. The emitter is heavily doped, the base thin and lightly doped, the collector the largest.", "bjt"],
  ["NPN / PNP", "The two BJT types. The emitter arrow points out for NPN and in for PNP.", "bjt"],
  ["α (alpha)", "Common-base current gain: α = I<sub>C</sub>/I<sub>E</sub> = β/(β + 1), always just below 1.", "bjt"],
  ["β (beta)", "Common-emitter current gain: β = I<sub>C</sub>/I<sub>B</sub>, typically 50–300.", "bjt"],
  ["Active region", "BE forward, BC reverse. I<sub>C</sub> = βI<sub>B</sub>; used for amplifying.", "bjt"],
  ["Saturation", "Both junctions forward biased. V<sub>CE</sub> ≈ 0.2 V and I<sub>C</sub> is set by the collector circuit: the switch is ON.", "bjt"],
  ["Cutoff", "Both junctions reverse biased (or BE below 0.7 V). No current flows: the switch is OFF.", "bjt"],
  ["V<sub>CE(sat)</sub>", "The small collector-emitter voltage of a saturated transistor, about 0.2 V.", "bjtdc"],
  ["Base bias", "Biasing a transistor with one resistor from a supply into the base: I<sub>B</sub> = (V<sub>BB</sub> − 0.7)/R<sub>B</sub>.", "bjtdc"],
  ["Grounded base", "A circuit with the base tied to 0 V, so V<sub>E</sub> = −0.7 V (NPN) or +0.7 V (PNP).", "bjtdc"]
];

/* ------------------------------------------------------------------ end-of-semester guide */
var ENDSEM = {
  coverage: [
    { unit: "D", label: "BJTs", qs: "Q37–74", n: 38, diag: 19 },
    { unit: "B", label: "Diodes", qs: "Q17–36", n: 20, diag: 12 },
    { unit: "A", label: "Semiconductor physics", qs: "Q1–16", n: 16, diag: 2 },
    { unit: "C", label: "Power supplies", qs: "Q75–80", n: 6, diag: 6 }
  ],
  format: [
    "The past end-of-semester paper was <b>80 multiple-choice questions</b>; 39 of them came with a circuit or figure.",
    "Your midsem had about <b>8 diagram questions worth big marks</b>. Expect written diagram solving again: show the working, not just the answer.",
    "The power-supply lectures (rectifiers, filters, regulators) are <b>new since the midsem</b>. The past paper had only 6 questions on them; expect more this time.",
    "BJTs were 38 of the 80 past-paper questions but are not in your notes folder. Ask your lecturer whether they are examined; if they are, they are worth the most marks."
  ],
  diagram: [
    "<b>Label the diagram.</b> Write the known node voltages (supplies, ground) straight onto the figure.",
    "<b>Identify each device.</b> Diode: which side is the anode? Transistor: NPN (arrow out) or PNP (arrow in)?",
    "<b>Decide the states.</b> Diodes on or off (assume and check). Transistor: is the BE junction forward biased?",
    "<b>Replace with a model.</b> Ideal diode = short/open; constant drop = 0.7 V; PWL = V<sub>DO</sub> + r<sub>D</sub>; active BJT: V<sub>BE</sub> = 0.7 V, I<sub>C</sub> = βI<sub>B</sub>.",
    "<b>Find a resistor with both end voltages known</b> and use Ohm's law. That is almost always the first number.",
    "<b>KCL at nodes</b> (I<sub>E</sub> = I<sub>C</sub> + I<sub>B</sub>, currents into a node = out), <b>KVL round loops</b>.",
    "<b>Check</b> your assumption (diode current positive? V<sub>CE</sub> above 0.2 V?). If it fails, change the state and re-solve.",
    "<b>Write it up</b>: state the model, each equation with numbers substituted, and the answer with units."
  ],
  technique: [
    "Do every figure question in two passes: first mark all the node voltages you can read off the figure, then calculate.",
    "Write units on every line. Most wrong options in the past paper are unit slips (mA versus A, Ω versus kΩ).",
    "For “which is false” questions, mark each option T or F in the margin before choosing.",
    "If a calculated answer is not among the options, re-check which model the question names (ideal, constant drop, PWL) and the Thévenin quirk (Q23–24).",
    "Never leave an MCQ blank unless there is negative marking; eliminate the impossible options first."
  ],
  night: [
    "Read the formula sheet once, aloud.",
    "Redo the diagram walkthroughs you got wrong, without looking at the hints.",
    "Run the recall cards for the topics you marked “again”.",
    "Pack: calculator (fresh battery), two pens, pencil, ruler, student ID, index number.",
    "Sleep. A tired brain makes sign and unit slips in circuit questions."
  ],
  blocks: [
    { t: "Power supply 1: the supply chain and rectifiers (new material)", ls: ["supply", "halfwave", "fullwave"], h: 4 },
    { t: "Power supply 2: filters, regulators and fault-finding (new material)", ls: ["filter", "regulator", "complete"], h: 4 },
    { t: "Diodes: ideal model and diode circuits (diagram heavy)", ls: ["ideal", "dcirc"], h: 3 },
    { t: "Diodes: real diode, models and types", ls: ["real", "models", "types"], h: 3 },
    { t: "BJT basics", ls: ["bjt"], h: 3 },
    { t: "BJT circuits (diagram heavy)", ls: ["bjtdc"], h: 4 },
    { t: "Semiconductor physics 1: bands, carriers and doping", ls: ["bands", "intrinsic", "doping"], h: 3 },
    { t: "Semiconductor physics 2: currents, the junction and breakdown", ls: ["drift", "junction", "bias"], h: 3 }
  ]
};
