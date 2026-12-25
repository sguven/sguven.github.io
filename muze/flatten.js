/* The restoration department.

   Finds the sheet of paper in a phone photo, straightens it, and evens out the light.
   Everything runs on this device. No libraries, nothing is sent anywhere.

   Flatten.look(photo)                      -> { corners, sheet, sure }: where the paper is, and whether to ask
   Flatten.find(photo, faint)               -> { corners, score } or null
   Flatten.refine(photo, corners)           -> the same corners, placed more exactly
   Flatten.size(photo, corners, longest)    -> { w, h }
   Flatten.straighten(photo, corners, opts) -> Promise of a canvas (works in small slices, so typing stays smooth)
   Flatten.readLight(canvas)                -> a map of the light falling on the paper
   Flatten.relight(canvas, light, amount)   -> the same canvas, evened out

   Corners are four [x, y] pairs from 0 to 1, clockwise from the top left. */
var Flatten = (function () {
  "use strict";

  var WHOLE = [[0, 0], [1, 0], [1, 1], [0, 1]];                             /* the photo as it is */
  var LOOSE = [[.12, .12], [.88, .12], [.88, .88], [.12, .88]];             /* somewhere to start, when nothing was found */

  function widthOf(img) { return img.naturalWidth || img.width; }
  function heightOf(img) { return img.naturalHeight || img.height; }
  function canvas(w, h) {
    var c = document.createElement("canvas");
    c.width = Math.max(1, Math.round(w));
    c.height = Math.max(1, Math.round(h));
    return c;
  }
  function pen(c) { return c.getContext("2d", { willReadFrequently: true }); }
  /* a copy no longer than "most" on its long side, halved in steps so thin crayon lines survive */
  function shrink(src, most) {
    var w = widthOf(src), h = heightOf(src), k = Math.min(1, most / Math.max(w, h)), W = w * k, H = h * k, now = src;
    function copy(x, y) {
      var c = canvas(x, y), g = c.getContext("2d");
      g.imageSmoothingQuality = "high";
      g.drawImage(now, 0, 0, c.width, c.height);
      return c;
    }
    while (w / 2 > W) { now = copy(w / 2, h / 2); w = now.width; h = now.height; }
    return copy(W, H);
  }

  /* ---------- finding the paper ---------- */

  /* a quick box blur, so crayon texture does not read as an edge */
  function blur(a, w, h, r) {
    var t = new Float32Array(a.length), out = new Float32Array(a.length), n = 2 * r + 1, x, y, i, s;
    for (y = 0; y < h; y++) {
      s = 0;
      for (i = -r; i <= r; i++) s += a[y * w + Math.min(w - 1, Math.max(0, i))];
      for (x = 0; x < w; x++) {
        t[y * w + x] = s / n;
        s += a[y * w + Math.min(w - 1, x + r + 1)] - a[y * w + Math.max(0, x - r)];
      }
    }
    for (x = 0; x < w; x++) {
      s = 0;
      for (i = -r; i <= r; i++) s += t[Math.min(h - 1, Math.max(0, i)) * w + x];
      for (y = 0; y < h; y++) {
        out[y * w + x] = s / n;
        s += t[Math.min(h - 1, y + r + 1) * w + x] - t[Math.max(0, y - r) * w + x];
      }
    }
    return out;
  }

  /* The sheet is taken to be the best four-sided shape whose sides follow strong edges
     and whose inside looks different from its outside.
     faint: a second look, for white paper on something white. The strong lines there are ink,
     so they are left out, and the soft edge of the paper can be heard. */
  function find(photo, faint) {
    var scale = Math.min(1, 360 / Math.max(widthOf(photo), heightOf(photo)));
    var c = canvas(Math.max(8, widthOf(photo) * scale), Math.max(8, heightOf(photo) * scale)), g = pen(c);
    g.drawImage(photo, 0, 0, c.width, c.height);
    var w = c.width, h = c.height, n = w * h, d = g.getImageData(0, 0, w, h).data, i, j, k, x, y, t;

    /* three plain channels: lightness, red against green, yellow against blue */
    var light = new Float32Array(n), red = new Float32Array(n), yellow = new Float32Array(n);
    for (i = 0; i < n; i++) {
      var R = d[i * 4], G = d[i * 4 + 1], B = d[i * 4 + 2];
      light[i] = .299 * R + .587 * G + .114 * B;
      red[i] = (R - G) * .7;
      yellow[i] = (.5 * (R + G) - B) * .6;
    }
    var channels = [blur(light, w, h, 2), blur(red, w, h, 2), blur(yellow, w, h, 2)];

    /* how strong the edge is at each point */
    var edge = new Float32Array(n);
    for (y = 1; y < h - 1; y++) for (x = 1; x < w - 1; x++) {
      i = y * w + x;
      var most = 0;
      for (k = 0; k < 3; k++) {
        var a = channels[k];
        var gx = a[i + 1] - a[i - 1] + .5 * (a[i + w + 1] - a[i + w - 1] + a[i - w + 1] - a[i - w - 1]);
        var gy = a[i + w] - a[i - w] + .5 * (a[i + w + 1] - a[i - w + 1] + a[i + w - 1] - a[i - w - 1]);
        most = Math.max(most, Math.hypot(gx, gy));
      }
      edge[i] = most;
    }

    if (faint) {
      var ink = new Uint8Array(n);
      for (y = 3; y < h - 3; y++) for (x = 3; x < w - 3; x++) {
        if (edge[y * w + x] <= 30) continue;
        for (var iy = -3; iy <= 3; iy++) for (var ix = -3; ix <= 3; ix++) ink[(y + iy) * w + x + ix] = 1;
      }
      for (i = 0; i < n; i++) if (ink[i]) edge[i] = 0;
    }

    /* straight lines, by letting every edge point vote for the lines that pass through it */
    var TURNS = 180, reach = Math.ceil(Math.hypot(w, h)), row = 2 * reach + 1;
    var votes = new Float32Array(TURNS * row), cos = [], sin = [];
    for (t = 0; t < TURNS; t++) { cos[t] = Math.cos(t * Math.PI / TURNS); sin[t] = Math.sin(t * Math.PI / TURNS); }
    var ranked = Array.prototype.slice.call(edge).sort(function (p, q) { return p - q; });
    var weak = Math.max(faint ? 2.6 : 6, ranked[Math.floor(n * .86)]), strong = ranked[Math.floor(n * .985)] || 1;
    for (y = 2; y < h - 2; y++) for (x = 2; x < w - 2; x++) {
      i = y * w + x;
      if (edge[i] < weak) continue;
      var bx = 0, by = 0, best2 = 0;
      for (k = 0; k < 3; k++) {
        var q = channels[k], qx = q[i + 1] - q[i - 1], qy = q[i + w] - q[i - w], m2 = qx * qx + qy * qy;
        if (m2 > best2) { best2 = m2; bx = qx; by = qy; }
      }
      var angle = Math.atan2(by, bx) * 180 / Math.PI;
      angle = ((angle % 180) + 180) % 180;
      for (var off = -4; off <= 4; off++) {
        t = ((Math.round(angle) + off) % TURNS + TURNS) % TURNS;
        votes[t * row + Math.round(x * cos[t] + y * sin[t]) + reach] += Math.min(edge[i], strong) * (1 - Math.abs(off) * .12);
      }
    }
    var lines = [], sum = new Float32Array(votes.length);
    for (t = 0; t < TURNS; t++) for (k = 1; k < row - 1; k++) {
      i = t * row + k;
      sum[i] = votes[i - 1] * .6 + votes[i] + votes[i + 1] * .6;
    }
    for (k = 0; k < 26; k++) {
      var at = -1, top = 0;
      for (i = 0; i < sum.length; i++) if (sum[i] > top) { top = sum[i]; at = i; }
      if (at < 0 || (lines.length && top < lines[0].v * .1)) break;
      var lt = Math.floor(at / row), lr = at % row - reach;
      lines.push({ t: lt, r: lr, v: top });
      /* clear the votes around it, so the next line found is a different one */
      for (var da = -7; da <= 7; da++) for (var dr = -7; dr <= 7; dr++) {
        var tt = lt + da, rr = lr + dr;
        if (tt < 0) { tt += TURNS; rr = -rr; } else if (tt >= TURNS) { tt -= TURNS; rr = -rr; }
        if (rr + reach >= 0 && rr + reach < row) sum[tt * row + rr + reach] = 0;
      }
    }

    /* when the paper runs out of the picture, the edge of the photo is one of its sides */
    if (!faint) lines.push({ t: 0, r: 1, v: 0, rim: true }, { t: 0, r: w - 2, v: 0, rim: true }, { t: 90, r: 1, v: 0, rim: true }, { t: 90, r: h - 2, v: 0, rim: true });

    function meet(p, q) {
      var z = cos[p.t] * sin[q.t] - sin[p.t] * cos[q.t];
      if (Math.abs(z) < .25) return null;
      return [(p.r * sin[q.t] - q.r * sin[p.t]) / z, (cos[p.t] * q.r - cos[q.t] * p.r) / z];
    }
    function apart(p, q) { var z = Math.abs(p.t - q.t); return Math.min(z, 180 - z); }
    /* how much of a side really lies on an edge */
    function follow(p, q) {
      var len = Math.hypot(q[0] - p[0], q[1] - p[1]), steps = Math.max(8, Math.round(len / 2));
      var hit = 0, total = 0, nx = -(q[1] - p[1]) / len, ny = (q[0] - p[0]) / len;
      for (var s = 0; s <= steps; s++) {
        var px = p[0] + (q[0] - p[0]) * s / steps, py = p[1] + (q[1] - p[1]) * s / steps, m = 0;
        for (var o = -2; o <= 2; o++) {
          var ex = Math.round(px + nx * o), ey = Math.round(py + ny * o);
          if (ex > 0 && ey > 0 && ex < w - 1 && ey < h - 1) m = Math.max(m, edge[ey * w + ex]);
        }
        if (m > weak * .6) hit++;
        total += Math.min(m, strong);
      }
      return { hit: hit / (steps + 1), strength: total / (steps + 1) / strong };
    }
    /* the average color just inside or just outside a shape */
    function average(shape, grow) {
      var cx = (shape[0][0] + shape[1][0] + shape[2][0] + shape[3][0]) / 4, cy = (shape[0][1] + shape[1][1] + shape[2][1] + shape[3][1]) / 4;
      var o = [0, 0, 0], m = 0;
      for (var s = 0; s < 4; s++) {
        var p = shape[s], q = shape[(s + 1) % 4];
        for (var u = .12; u < .9; u += .06) {
          var ex = Math.round(cx + (p[0] + (q[0] - p[0]) * u - cx) * grow), ey = Math.round(cy + (p[1] + (q[1] - p[1]) * u - cy) * grow);
          if (ex < 0 || ey < 0 || ex >= w || ey >= h) continue;
          var z = ey * w + ex;
          o[0] += channels[0][z]; o[1] += channels[1][z]; o[2] += channels[2][z]; m++;
        }
      }
      return m < 12 ? null : [o[0] / m, o[1] / m, o[2] / m];
    }

    /* Try every two pairs of lines as the four sides. In a photo taken from low down, opposite sides lean far apart. */
    var pairs = [], best = null, inner = null;
    for (i = 0; i < lines.length; i++) for (k = i + 1; k < lines.length; k++) if (apart(lines[i], lines[k]) <= 55) pairs.push([lines[i], lines[k]]);
    for (i = 0; i < pairs.length; i++) for (k = i + 1; k < pairs.length; k++) {
      var P = pairs[i], Q = pairs[k];
      if (apart(P[0], Q[0]) < 34 || apart(P[0], Q[1]) < 34 || apart(P[1], Q[0]) < 34 || apart(P[1], Q[1]) < 34) continue;
      var shape = [meet(P[0], Q[0]), meet(Q[0], P[1]), meet(P[1], Q[1]), meet(Q[1], P[0])];
      if (shape.some(function (v) { return !v || v[0] < -w * .04 || v[1] < -h * .04 || v[0] > w * 1.04 || v[1] > h * 1.04; })) continue;
      var area = 0, side = [], sides = [];
      for (j = 0; j < 4; j++) {
        var v1 = shape[j], v2 = shape[(j + 1) % 4];
        area += v1[0] * v2[1] - v2[0] * v1[1];
        side.push(Math.hypot(v1[0] - v2[0], v1[1] - v2[1]));
      }
      area = Math.abs(area / 2) / n;
      if (area < .12 || area > .995) continue;
      var on = [Q[0], P[1], Q[1], P[0]], rims = 0;
      for (j = 0; j < 4; j++) {
        if (on[j].rim) { rims++; sides.push({ hit: .62, strength: .35 }); }
        else sides.push(follow(shape[j], shape[(j + 1) % 4]));
      }
      if (rims > 2 || (!rims && area > .97)) continue;
      var worst = Math.min(sides[0].hit, sides[1].hit, sides[2].hit, sides[3].hit);
      if (worst < .45) continue;
      var even = Math.min(side[0] / side[2], side[2] / side[0], side[1] / side[3], side[3] / side[1]);
      if (even < .3) continue;
      var inside = average(shape, .93), outside = average(shape, 1.07);
      var contrast = inside && outside ? Math.min(1, Math.hypot(inside[0] - outside[0], (inside[1] - outside[1]) * 1.6, (inside[2] - outside[2]) * 1.6) / (faint ? 12 : 60)) : .3;
      var mean = (sides[0].hit + sides[1].hit + sides[2].hit + sides[3].hit) / 4;
      var force = (sides[0].strength + sides[1].strength + sides[2].strength + sides[3].strength) / 4;
      var score = mean * .9 + worst * .7 + force * .8 + contrast * 1.1 + Math.sqrt(area) * .75 + even * .3;
      var one = { score: score, shape: shape, contrast: contrast, area: area, worst: worst, rims: rims };
      if (!best || score > best.score) best = one;
      if (!rims && (!inner || score > inner.score)) inner = one;
    }
    if (!best) return null;
    /* paper that runs out of the picture has to be plain to see. Otherwise a sheet with four sides of its own is the better guess. */
    if (best.rims && best.score < 1.6 + 2.4 * .88 && inner) best = inner;
    /* the same paper goes on past two of its sides: the artist drew that line, so it is worth asking */
    if (!faint && beyond(best) > 1) best.score = Math.min(best.score, 1.6 + 2.4 * .82);
    var corners = best.shape.map(function (p) { return [Math.max(0, Math.min(1, p[0] / w)), Math.max(0, Math.min(1, p[1] / h))]; });
    return {
      corners: clockwise(corners, w, h),
      score: Math.max(0, Math.min(1, (best.score - 1.6) / 2.4)),
      contrast: best.contrast, area: best.area, worst: best.worst, rims: best.rims
    };

    /* past how many sides does the color stay the same as just inside? */
    function beyond(b) {
      var q = b.shape, mx = (q[0][0] + q[1][0] + q[2][0] + q[3][0]) / 4, my = (q[0][1] + q[1][1] + q[2][1] + q[3][1]) / 4, size = Math.sqrt(b.area * n), count = 0;
      function middle(v) { v.sort(function (p, q) { return p - q; }); return v[v.length >> 1]; }
      for (var s = 0; s < 4; s++) {
        var p = q[s], z = q[(s + 1) % 4], len = Math.hypot(z[0] - p[0], z[1] - p[1]), nx = -(z[1] - p[1]) / len, ny = (z[0] - p[0]) / len;
        if ((mx - p[0]) * nx + (my - p[1]) * ny > 0) { nx = -nx; ny = -ny; }        /* point away from the middle */
        var tone = function (off) {
          var v = [[], [], []];
          for (var u = .1; u < .91; u += .04) {
            var X = Math.round(p[0] + (z[0] - p[0]) * u + nx * off), Y = Math.round(p[1] + (z[1] - p[1]) * u + ny * off);
            if (X < 1 || Y < 1 || X > w - 2 || Y > h - 2) continue;
            for (var c = 0; c < 3; c++) v[c].push(channels[c][Y * w + X]);
          }
          return v[0].length < 8 ? null : v.map(middle);
        };
        var here = tone(-size * .05);
        if (here && [.03, .04, .05].some(function (d) { var o = tone(size * d); return o && Math.hypot(here[0] - o[0], (here[1] - o[1]) * 1.6, (here[2] - o[2]) * 1.6) < 9; })) count++;
      }
      return count;
    }
  }

  /* The finder works on a small copy, so its sides can be a pixel or two off, and a sliver of table
     would show in the frame. Look once more along each side on a larger copy: forty short scans
     across the line, then the straight line that most of them agree on. */
  function refine(photo, quad) {
    var c = shrink(photo, 1200), W = c.width, H = c.height, d = pen(c).getImageData(0, 0, W, H).data;
    var Q = quad.map(function (p) { return [p[0] * W, p[1] * H]; }), reach = Math.round(Math.max(W, H) * .014), sides = [], s, i, j, k;
    var cx = (Q[0][0] + Q[1][0] + Q[2][0] + Q[3][0]) / 4, cy = (Q[0][1] + Q[1][1] + Q[2][1] + Q[3][1]) / 4;

    for (s = 0; s < 4; s++) {
      var a = Q[s], b = Q[(s + 1) % 4], len = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / len, uy = (b[1] - a[1]) / len, nx = -uy, ny = ux, hits = [];
      if ((cx - a[0]) * nx + (cy - a[1]) * ny > 0) { nx = -nx; ny = -ny; }
      for (i = 0; i < 40; i++) {
        var along = (.05 + .9 * i / 39) * len, row = [], most = 0, at = 0;
        for (var o = -reach - 2; o <= reach + 2; o++) {
          var sum = [0, 0, 0], m = 0;
          for (var side = -4; side <= 4; side++) {
            var X = Math.round(a[0] + ux * (along + side) + nx * o), Y = Math.round(a[1] + uy * (along + side) + ny * o);
            if (X < 0 || Y < 0 || X >= W || Y >= H) continue;
            j = (Y * W + X) * 4; sum[0] += d[j]; sum[1] += d[j + 1]; sum[2] += d[j + 2]; m++;
          }
          row.push(m ? [sum[0] / m, sum[1] / m, sum[2] / m] : null);
        }
        for (j = 2; j < row.length - 2; j++) {
          var l1 = row[j - 2], l2 = row[j - 1], r1 = row[j + 1], r2 = row[j + 2], step = 0;
          if (!l1 || !l2 || !r1 || !r2) continue;
          for (k = 0; k < 3; k++) step += Math.pow((l1[k] + l2[k] - r1[k] - r2[k]) / 2, 2);
          step = Math.sqrt(step) * (1 - .25 * Math.abs(j - reach - 2) / reach);
          if (step > most) { most = step; at = j - reach - 2; }
        }
        if (most > 7) hits.push([along, at]);
      }
      /* the line most scans agree on, as an offset that may change slowly along the side */
      var slope = 0, shift = 0, good = [], top = -1;
      if (hits.length >= 12) {
        for (i = 0; i < hits.length; i++) for (j = i + 6; j < hits.length; j++) {
          var sl = (hits[j][1] - hits[i][1]) / (hits[j][0] - hits[i][0]), sh = hits[i][1] - sl * hits[i][0], agree = 0;
          if (Math.abs(sl) > .05) continue;
          for (k = 0; k < hits.length; k++) if (Math.abs(hits[k][1] - sl * hits[k][0] - sh) < 1.6) agree++;
          if (agree > top) { top = agree; slope = sl; shift = sh; }
        }
        for (var pass = 0; pass < 3; pass++) {
          good = hits.filter(function (p) { return Math.abs(p[1] - slope * p[0] - shift) < 1.8; });
          if (good.length < 10) break;
          var sx = 0, sy = 0, sxx = 0, sxy = 0, n = good.length;
          good.forEach(function (p) { sx += p[0]; sy += p[1]; sxx += p[0] * p[0]; sxy += p[0] * p[1]; });
          slope = (n * sxy - sx * sy) / (n * sxx - sx * sx); shift = (sy - slope * sx) / n;
        }
      }
      if (good.length < 12 || good.length < hits.length * .5) slope = shift = 0;
      sides.push([[a[0] + nx * shift, a[1] + ny * shift], [b[0] + nx * (slope * len + shift), b[1] + ny * (slope * len + shift)]]);
    }

    function cross(p, q) {
      var z = (p[0][0] - p[1][0]) * (q[0][1] - q[1][1]) - (p[0][1] - p[1][1]) * (q[0][0] - q[1][0]);
      if (Math.abs(z) < 1e-6) return null;
      var u = p[0][0] * p[1][1] - p[0][1] * p[1][0], v = q[0][0] * q[1][1] - q[0][1] * q[1][0];
      return [(u * (q[0][0] - q[1][0]) - (p[0][0] - p[1][0]) * v) / z, (u * (q[0][1] - q[1][1]) - (p[0][1] - p[1][1]) * v) / z];
    }
    var out = [0, 1, 2, 3].map(function (i) { return cross(sides[(i + 3) % 4], sides[i]); });
    if (out.some(function (p, i) { return !p || Math.hypot(p[0] - Q[i][0], p[1] - Q[i][1]) > Math.max(W, H) * .04; })) return quad;
    return out.map(function (p) { return [Math.max(0, Math.min(1, p[0] / W)), Math.max(0, Math.min(1, p[1] / H))]; });
  }

  /* ---------- deciding what a photo shows ---------- */

  /* how bright each point of a tiny copy is, with its colors */
  function tiny(photo) {
    var c = shrink(photo, 200), d = pen(c).getImageData(0, 0, c.width, c.height).data, l = [];
    for (var i = 0; i < d.length; i += 4) l.push(d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11);
    return { w: c.width, h: c.height, d: d, l: l };
  }
  function byNumber(a, b) { return a - b; }
  /* A scan, or a photo already cropped to the paper, is bright and even all the way around its edge. */
  function evenRim(t) {
    var v = [];
    for (var y = 0; y < t.h; y++) for (var x = 0; x < t.w; x++) if (x < 6 || y < 6 || x > t.w - 7 || y > t.h - 7) v.push(t.l[y * t.w + x]);
    v.sort(byNumber);
    var lo = v[Math.floor(v.length * .05)], hi = v[Math.floor(v.length * .95)];
    return lo > 140 && hi - lo < 80;
  }
  /* Where the drawing is. A scan is full of drawing. A sheet on a white table has a wide empty border around it. */
  function inkOf(t) {
    var W = t.w, H = t.h, d = t.d, xs = [], ys = [], around = [[-14, 0], [14, 0], [0, -14], [0, 14], [-10, -10], [10, 10]];
    for (var y = 2; y < H - 2; y++) for (var x = 2; x < W - 2; x++) {
      /* compared with the brightest spot nearby, so soft light does not count as ink */
      var i = y * W + x, best = 0, at = i;
      around.forEach(function (o) {
        var j = Math.max(0, Math.min(H - 1, y + o[1])) * W + Math.max(0, Math.min(W - 1, x + o[0]));
        if (t.l[j] > best) { best = t.l[j]; at = j; }
      });
      var warm = (d[i * 4] - d[i * 4 + 2]) - (d[at * 4] - d[at * 4 + 2]), red = (d[i * 4] - d[i * 4 + 1]) - (d[at * 4] - d[at * 4 + 1]);
      if (best - t.l[i] > 34 || Math.hypot(warm, red) > 30) { xs.push(x); ys.push(y); }
    }
    if (xs.length < 30) return null;
    function wide(v) { v = v.slice().sort(byNumber); return v[Math.floor((v.length - 1) * .99)] - v[Math.floor((v.length - 1) * .01)]; }
    return {
      span: Math.max(wide(xs) / W, wide(ys) / H),
      /* how much of the ink lies on this sheet, give or take a hair */
      on: function (q) {
        var got = 0;
        q = inward(q, -.03);
        xs.forEach(function (x, i) {
          var px = (x + .5) / W, py = (ys[i] + .5) / H;
          if (q.every(function (a, j) { var b = q[(j + 1) % 4]; return (b[0] - a[0]) * (py - a[1]) - (b[1] - a[1]) * (px - a[0]) >= 0; })) got++;
        });
        return got / xs.length;
      }
    };
  }
  /* draw the outline in by a hair, so no table shows along the edge */
  function inward(q, by) {
    var cx = (q[0][0] + q[1][0] + q[2][0] + q[3][0]) / 4, cy = (q[0][1] + q[1][1] + q[2][1] + q[3][1]) / 4;
    return q.map(function (p) { return [p[0] + (cx - p[0]) * by, p[1] + (cy - p[1]) * by]; });
  }
  /* sheet: it is flat paper. sure: no need to ask anybody. placed: the corners are a good guess, not just a start. */
  function look(photo) {
    var f = find(photo), t = tiny(photo);
    function found(g, sure) { return { corners: inward(refine(photo, g.corners), .012), sheet: true, sure: sure, placed: true }; }
    if (evenRim(t) && !(f && !f.rims && f.score > .92 && f.area > .3)) {
      /* a scan, most likely. But white paper on a white table looks the same around the edge. */
      var g = find(shrink(photo, 720), true), ink = inkOf(t);
      if (g && (g.score >= .7 || (g.score >= .47 && ink && ink.on(g.corners) > .9))) return found(g, false);
      if (f && !f.rims && f.score >= .8 && f.area < .5 && ink && ink.on(f.corners) > .75) return found(f, false);
      if (!ink || ink.span >= .58) return { corners: WHOLE, sheet: true, sure: true, placed: true };
      return { corners: LOOSE, sheet: true, sure: false, placed: false };
    }
    if (f && f.score >= (f.rims ? .88 : .85)) return found(f, true);
    if (f && f.score >= (f.rims ? .8 : .6) && f.area > .2) return found(f, false);
    return { corners: LOOSE, sheet: true, sure: false, placed: false };
  }

  /* start at the corner nearest the top left and go around clockwise */
  function clockwise(q, w, h) {
    var cx = (q[0][0] + q[1][0] + q[2][0] + q[3][0]) / 4, cy = (q[0][1] + q[1][1] + q[2][1] + q[3][1]) / 4;
    q = q.slice().sort(function (a, b) { return Math.atan2(a[1] - cy, a[0] - cx) - Math.atan2(b[1] - cy, b[0] - cx); });
    var first = 0, least = Infinity;
    q.forEach(function (p, i) { var s = (p[0] * w + p[1] * h) / (w + h); if (s < least) { least = s; first = i; } });
    return q.slice(first).concat(q.slice(0, first));
  }

  /* ---------- straightening ---------- */

  /* plain Gaussian elimination */
  function solve(m, v) {
    var n = v.length, i, j, k, f, t;
    for (i = 0; i < n; i++) {
      var p = i;
      for (j = i + 1; j < n; j++) if (Math.abs(m[j][i]) > Math.abs(m[p][i])) p = j;
      t = m[i]; m[i] = m[p]; m[p] = t;
      t = v[i]; v[i] = v[p]; v[p] = t;
      for (j = i + 1; j < n; j++) {
        f = m[j][i] / m[i][i];
        for (k = i; k < n; k++) m[j][k] -= f * m[i][k];
        v[j] -= f * v[i];
      }
    }
    for (i = n - 1; i >= 0; i--) {
      for (j = i + 1; j < n; j++) v[i] -= m[i][j] * v[j];
      v[i] /= m[i][i];
    }
    return v;
  }
  /* the eight numbers that carry four points onto four others */
  function carry(from, to) {
    var m = [], v = [];
    for (var i = 0; i < 4; i++) {
      var x = from[i][0], y = from[i][1], X = to[i][0], Y = to[i][1];
      m.push([x, y, 1, 0, 0, 0, -x * X, -y * X]); v.push(X);
      m.push([0, 0, 0, x, y, 1, -x * Y, -y * Y]); v.push(Y);
    }
    return solve(m, v);
  }

  /* The true proportions of the sheet, worked out from its perspective. That also gives the camera's lens.
     When the perspective is too slight to read a lens from it, a phone's main camera is assumed. */
  function proportion(q, w, h) {
    var P = q.map(function (p) { return [(p[0] - .5) * w, (p[1] - .5) * h]; });
    function dist(a, b) { return Math.hypot(P[a][0] - P[b][0], P[a][1] - P[b][1]); }
    function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
    function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
    var plain = (dist(0, 1) + dist(3, 2)) / (dist(0, 3) + dist(1, 2));
    var m = [P[0], P[1], P[3], P[2]].map(function (p) { return [p[0], p[1], 1]; });
    var k2 = dot(cross(m[0], m[3]), m[2]) / dot(cross(m[1], m[3]), m[2]);
    var k3 = dot(cross(m[0], m[3]), m[1]) / dot(cross(m[2], m[3]), m[1]);
    var n2 = [0, 1, 2].map(function (i) { return k2 * m[1][i] - m[0][i]; });
    var n3 = [0, 1, 2].map(function (i) { return k3 * m[2][i] - m[0][i]; });
    var f2 = -(n2[0] * n3[0] + n2[1] * n3[1]) / (n2[2] * n3[2]), big = Math.max(w, h), lens = Math.sqrt(f2) / big;
    if (!(lens > .62 && lens < 1.6)) f2 = Math.pow(big * .74, 2);
    var a = Math.sqrt((n2[0] * n2[0] + n2[1] * n2[1]) / f2 + n2[2] * n2[2]);
    var b = Math.sqrt((n3[0] * n3[0] + n3[1] * n3[1]) / f2 + n3[2] * n3[2]);
    var r = a / b;
    return !(r > 0) || r > plain * 1.6 || r < plain / 1.6 ? plain : r;
  }

  function longestSide(photo, q) {
    var w = widthOf(photo), h = heightOf(photo);
    function d(a, b) { return Math.hypot((q[a][0] - q[b][0]) * w, (q[a][1] - q[b][1]) * h); }
    return Math.max(d(0, 1), d(3, 2), d(0, 3), d(1, 2));
  }
  function size(photo, q, longest) {
    var r = proportion(q, widthOf(photo), heightOf(photo)), long = Math.max(8, Math.min(longest || 1600, longestSide(photo, q)));
    return { w: Math.max(1, Math.round(r >= 1 ? long : long * r)), h: Math.max(1, Math.round(r >= 1 ? long / r : long)) };
  }

  /* opts: longest (pixels), light (from readLight), amount (0 to 1), stop() returning true to give up, now (true: all in one go) */
  function straighten(photo, q, opts) {
    opts = opts || {};
    var s = size(photo, q, opts.longest), W = s.w, H = s.h;
    /* read only as many of the photo's pixels as the result needs */
    var k = Math.min(1, Math.max(W, H) * 1.35 / longestSide(photo, q));
    var c = canvas(widthOf(photo) * k, heightOf(photo) * k), g = pen(c);
    g.imageSmoothingQuality = "high";
    g.drawImage(photo, 0, 0, c.width, c.height);
    var from = g.getImageData(0, 0, c.width, c.height).data, cw = c.width, ch = c.height;
    var out = canvas(W, H), og = pen(out);
    var m = carry([[0, 0], [W, 0], [W, H], [0, H]], q.map(function (p) { return [p[0] * (cw - 1), p[1] * (ch - 1)]; }));
    c.width = c.height = 1;

    function rows(y0, y1) {
      var part = og.createImageData(W, y1 - y0), to = part.data, p = 0;
      for (var y = y0; y < y1; y++) for (var x = 0; x < W; x++, p += 4) {
        var z = m[6] * (x + .5) + m[7] * (y + .5) + 1;
        var X = (m[0] * (x + .5) + m[1] * (y + .5) + m[2]) / z, Y = (m[3] * (x + .5) + m[4] * (y + .5) + m[5]) / z;
        X = X < 0 ? 0 : X > cw - 1.001 ? cw - 1.001 : X;
        Y = Y < 0 ? 0 : Y > ch - 1.001 ? ch - 1.001 : Y;
        var x0 = X | 0, yy = Y | 0, fx = X - x0, fy = Y - yy, i = (yy * cw + x0) * 4, j = i + cw * 4;
        var a = (1 - fx) * (1 - fy), b = fx * (1 - fy), e = (1 - fx) * fy, f = fx * fy;
        to[p] = from[i] * a + from[i + 4] * b + from[j] * e + from[j + 4] * f;
        to[p + 1] = from[i + 1] * a + from[i + 5] * b + from[j + 1] * e + from[j + 5] * f;
        to[p + 2] = from[i + 2] * a + from[i + 6] * b + from[j + 2] * e + from[j + 6] * f;
        to[p + 3] = 255;
      }
      if (opts.light) relightRows(to, W, H, y0, y1, opts.light, opts.amount == null ? 1 : opts.amount);
      og.putImageData(part, 0, y0);
    }

    if (opts.now) { rows(0, H); return Promise.resolve(out); }
    return new Promise(function (done) {
      var y = 0, step = 24;
      (function slice() {
        if (opts.stop && opts.stop()) return done(null);
        var t = performance.now();
        while (y < H && performance.now() - t < 9) { rows(y, Math.min(H, y + step)); y += step; }
        if (y < H) setTimeout(slice, 0); else done(out);
      })();
    });
  }

  /* ---------- the light ---------- */

  /* Shadows and yellow bulbs: estimate the bare paper color in every neighborhood.
     White paper is brought to a warm white. Colored paper keeps its own color. Dark paper is left alone. */
  function readLight(cv) {
    var W = cv.width, H = cv.height, d = pen(cv).getImageData(0, 0, W, H).data;
    var gw = 24, gh = Math.max(6, Math.round(gw * H / W)), cells = [], i, k, x, y;
    for (y = 0; y < gh; y++) for (x = 0; x < gw; x++) {
      var x0 = Math.floor(x * W / gw), x1 = Math.floor((x + 1) * W / gw), y0 = Math.floor(y * H / gh), y1 = Math.floor((y + 1) * H / gh);
      var px = [], every = Math.max(1, Math.floor((x1 - x0) * (y1 - y0) / 500));
      for (var yy = y0; yy < y1; yy++) for (var xx = x0; xx < x1; xx++) {
        if ((yy * 7 + xx * 3) % every) continue;
        i = (yy * W + xx) * 4;
        px.push([d[i], d[i + 1], d[i + 2], d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11]);
      }
      if (!px.length) { cells.push([200, 200, 200]); continue; }
      px.sort(function (a, b) { return a[3] - b[3]; });
      /* bright, but not the very brightest: that is paper, not a glint */
      var lo = Math.floor(px.length * .72), hi = Math.max(lo + 1, Math.floor(px.length * .94)), s = [0, 0, 0], n = 0;
      for (k = lo; k < hi && k < px.length; k++) { s[0] += px[k][0]; s[1] += px[k][1]; s[2] += px[k][2]; n++; }
      cells.push([s[0] / n, s[1] / n, s[2] / n]);
    }
    var bright = cells.map(function (c) { return c[0] * .3 + c[1] * .59 + c[2] * .11; });
    var color = cells.map(function (c) { return Math.max(c[0], c[1], c[2]) - Math.min(c[0], c[1], c[2]); });
    var usual = bright.slice().sort(byNumber)[Math.floor(bright.length * .6)], plain = color.slice().sort(byNumber)[Math.floor(color.length * .12)];
    /* The least colorful cells are the paper. Cells covered in ink or paint say nothing about it: let the bare ones around them speak. */
    var bare = cells.map(function (c, j) { return bright[j] > usual * .5 && color[j] < plain + 24; });
    var est = cells.map(function (c) { return c.slice(); });
    for (var pass = 0; pass < 60; pass++) {
      var next = est.map(function (c) { return c.slice(); });
      for (y = 0; y < gh; y++) for (x = 0; x < gw; x++) {
        i = y * gw + x;
        var a = [0, 0, 0], sum = 0;
        for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) {
          var X = x + dx, Y = y + dy;
          if (X < 0 || Y < 0 || X >= gw || Y >= gh) continue;
          var j = Y * gw + X, wt = (bare[j] ? 1 : .04) * (dx || dy ? .6 : 1);
          a[0] += est[j][0] * wt; a[1] += est[j][1] * wt; a[2] += est[j][2] * wt; sum += wt;
        }
        var keep = bare[i] ? .55 : 0;
        for (k = 0; k < 3; k++) next[i][k] = est[i][k] * keep + a[k] / sum * (1 - keep);
      }
      est = next;
    }
    var mid = [0, 1, 2].map(function (q) { return est.map(function (c) { return c[q]; }).sort(byNumber)[Math.floor(est.length * .55)]; });
    var hiC = Math.max(mid[0], mid[1], mid[2]), sat = (hiC - Math.min(mid[0], mid[1], mid[2])) / hiC, lum = mid[0] * .3 + mid[1] * .59 + mid[2] * .11;
    /* White paper under a lamp turns yellow in a certain way, and blue in the shade. Any other tint is the paper's own. */
    var warm = mid[0] - mid[1], cool = mid[1] - mid[2], lamp = warm >= 0 && cool > 0 && warm / cool > .28 && warm / cool < 1.1 && sat < .42, shade = warm <= 0 && cool <= 0 && sat < .17;
    var white = lum > 105 && (sat < .07 || lamp || shade), up = Math.min(1.35, Math.max(1, 150 / Math.max(60, hiC)));
    /* how much of the picture is bare paper? On dark paper, or under a full coat of paint, there is little to go by. */
    var paper = 0, seen = 0, hop = Math.max(1, Math.round(Math.sqrt(W * H / 9000)));
    for (y = 0; y < H; y += hop) for (x = 0; x < W; x += hop) {
      var cell = est[Math.min(gh - 1, Math.floor(y * gh / H)) * gw + Math.min(gw - 1, Math.floor(x * gw / W))], at = (y * W + x) * 4;
      seen++;
      if (d[at] > cell[0] * .82 && d[at + 1] > cell[1] * .82 && d[at + 2] > cell[2] * .8) paper++;
    }
    return { gw: gw, gh: gh, est: est, white: white, bare: paper / seen, target: white ? [250, 248, 243] : [mid[0] * up, mid[1] * up, mid[2] * up] };
  }

  function relightRows(d, W, H, y0, y1, L, amount) {
    var gw = L.gw, gh = L.gh, est = L.est, tg = L.target, i = 0;
    for (var y = y0; y < y1; y++) {
      var gy = (y + .5) * gh / H - .5, ya = Math.max(0, Math.min(gh - 1, Math.floor(gy))), yb = Math.min(gh - 1, ya + 1), fy = Math.max(0, Math.min(1, gy - ya));
      for (var x = 0; x < W; x++, i += 4) {
        var gx = (x + .5) * gw / W - .5, xa = Math.max(0, Math.min(gw - 1, Math.floor(gx))), xb = Math.min(gw - 1, xa + 1), fx = Math.max(0, Math.min(1, gx - xa));
        var c0 = est[ya * gw + xa], c1 = est[ya * gw + xb], c2 = est[yb * gw + xa], c3 = est[yb * gw + xb];
        for (var k = 0; k < 3; k++) {
          var e = (c0[k] * (1 - fx) + c1[k] * fx) * (1 - fy) + (c2[k] * (1 - fx) + c3[k] * fx) * fy;
          var v = d[i + k] * tg[k] / Math.max(18, e);
          if (L.white && v > 222) v = 222 + (v - 222) * .72;   /* a soft shoulder, so the paper grain survives */
          v = d[i + k] * (1 - amount) + v * amount;
          d[i + k] = v > 255 ? 255 : v;
        }
      }
    }
  }
  function relight(cv, light, amount) {
    var g = pen(cv), all = g.getImageData(0, 0, cv.width, cv.height);
    relightRows(all.data, cv.width, cv.height, 0, cv.height, light, amount == null ? 1 : amount);
    g.putImageData(all, 0, 0);
    return cv;
  }

  return { look: look, find: find, refine: refine, shrink: shrink, size: size, straighten: straighten, readLight: readLight, relight: relight, carry: carry, WHOLE: WHOLE };
})();
