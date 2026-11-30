    // ===================== Topics 17–20 · Work to Heat (heat pumps, property tables, vapour-compression cycle) =====================
    // Colour key: terracotta = hot side / Q_H, teal = cold side / Q_L / refrigerant flow, gold = work in, violet = states & phase boundaries,
    // muted = saturation dome and guide lines.
    {
      const S = (x, y, s, o) => T(x, y, s, Object.assign({ serif: true, fs: 13 }, o || {}));
      const lbl = (x, y, s, c, o) => T(x, y, s, Object.assign({ fs: 12, c: c || 'ink', a: 'middle' }, o || {}));
      const stateDot = (x, y, n, dx, dy, c) => dot(x, y, c || 'vio', 4.5) + T(x + (dx == null ? 8 : dx), y + (dy == null ? -8 : dy), String(n), { fs: 13, w: 700, c: c || 'vio', a: 'middle' });
      // cubic Bézier sample
      const bz = (p0, p1, p2, p3, t) => { const u = 1 - t; return [u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0], u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1]]; };
      // saturation dome in a box (x0 = left, yb = base y, w, h). Returns {d, liq(y), vap(y), cx, cy} — liq/vap give x on each branch at height y.
      const dome = (x0, yb, w, h, o) => {
        o = o || {};
        const cx = x0 + w * (o.cxf || 0.36), cy = yb - h;
        const L0 = [x0, yb], L1 = [x0 + w * 0.06, yb - h * 0.55], L2 = [cx - w * 0.12, cy], L3 = [cx, cy];
        const R1 = [cx + w * 0.16, cy], R2 = [x0 + w * 0.80, yb - h * 0.62], R3 = [x0 + w, yb];
        const sL = fn((t) => bz(L0, L1, L2, L3, t), 0, 1, 120), sR = fn((t) => bz(L3, R1, R2, R3, t), 0, 1, 120);
        const at = (arr, y) => { for (let i = 0; i < arr.length - 1; i++) { const a = arr[i], b = arr[i + 1]; if ((a[1] - y) * (b[1] - y) <= 0 && a[1] !== b[1]) return a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]); } return null; };
        const d = 'M ' + L0[0] + ' ' + L0[1] + ' C ' + L1.join(' ') + ' ' + L2.join(' ') + ' ' + L3.join(' ') + ' C ' + R1.join(' ') + ' ' + R2.join(' ') + ' ' + R3.join(' ');
        return { d, liq: (y) => at(sL, y), vap: (y) => at(sR, y), cx, cy };
      };
      const domeDraw = (dm, o) => { o = o || {}; return P(dm.d, o.c || 'mut', o.w || 2, o.fill || null, null, o.op) + (o.crit !== false ? dot(dm.cx, dm.cy, 'ink', 3.5) : ''); };
      // reservoir diagram: device circle at (x,y); mode 'engine' | 'pump' | 'fridge'
      const resv = (x, y, mode) => {
        const hot = R(x - 62, y - 118, 124, 40, null, 'terr', 1.8, null, 6) + lbl(x, y - 102, 'High-T reservoir', 'terr', { fs: 11.5 }) + lbl(x, y - 87, 'T_H', 'terr', { fs: 12 });
        const cold = R(x - 62, y + 78, 124, 40, null, 'tf', 1.8, null, 6) + lbl(x, y + 94, 'Low-T reservoir', 'tf', { fs: 11.5 }) + lbl(x, y + 109, 'T_L', 'tf', { fs: 12 });
        let s = hot + cold + ci(x, y, 32, 'ink', 1.8, null, 'paper');
        if (mode === 'engine') {
          s += lbl(x, y - 3, 'Heat', 'ink', { fs: 12 }) + lbl(x, y + 12, 'engine', 'ink', { fs: 12 });
          s += A(x, y - 78, x, y - 36, 'terr', 2.2) + V(x + 8, y - 52, 'Q_H', { c: 'terr', fs: 14 });
          s += A(x, y + 33, x, y + 74, 'tf', 2.2) + V(x + 8, y + 58, 'Q_L', { c: 'tf', fs: 14 });
          s += A(x + 33, y, x + 82, y, 'gold', 2.2) + V(x + 50, y - 8, 'W_out', { c: 'gold', fs: 14 });
        } else {
          s += lbl(x, y - 3, 'Heat', 'ink', { fs: 12 }) + lbl(x, y + 12, mode === 'pump' ? 'pump' : 'fridge', 'ink', { fs: 12 });
          s += A(x, y - 34, x, y - 76, 'terr', mode === 'pump' ? 3.2 : 2) + V(x + 8, y - 52, 'Q_H', { c: 'terr', fs: 14 });
          s += A(x, y + 76, x, y + 36, 'tf', mode === 'fridge' ? 3.2 : 2) + V(x + 8, y + 58, 'Q_L', { c: 'tf', fs: 14 });
          s += A(x + 82, y, x + 35, y, 'gold', 2.2) + V(x + 50, y - 8, 'W_in', { c: 'gold', fs: 14 });
        }
        return s;
      };
      // heat-pump hardware loop. o.states = [s1,s2,s3,s4] labels at evaporator exit / compressor exit / condenser exit / valve exit (or null)
      const loop = (x0, y0, o) => {
        o = o || {};
        const w = 360, h = 170, xL = x0, xR = x0 + w, yT = y0, yB = y0 + h;
        let s = '';
        // pipes
        s += L(xL, yT, xR - 40, yT, 'tf', 2.2) + L(xR, yT + 40, xR, yB - 40, 'tf', 2.2) + L(xL, yT, xL, yB, 'tf', 2.2) + L(xL, yB, xR, yB, 'tf', 2.2) + L(xR - 40, yT, xR, yT, 'tf', 2.2) + L(xR, yT, xR, yT + 40, 'tf', 2.2) + L(xR, yB - 40, xR, yB, 'tf', 2.2);
        // condenser (top) and evaporator (bottom) heat exchangers
        s += R(x0 + 110, yT - 18, 140, 36, 'paper', 'terr', 2, null, 6) + lbl(x0 + 180, yT + 5, 'Condenser', 'terr', { fs: 12.5, w: 600 });
        s += R(x0 + 110, yB - 18, 140, 36, 'paper', 'tf', 2, null, 6) + lbl(x0 + 180, yB + 5, 'Evaporator', 'tf', { fs: 12.5, w: 600 });
        // compressor (right): circle with a trapezoid
        s += ci(xR, y0 + h / 2, 30, 'gold', 2, null, 'paper') + P('M ' + (xR - 16) + ' ' + (y0 + h / 2 + 14) + ' L ' + (xR - 9) + ' ' + (y0 + h / 2 - 14) + ' L ' + (xR + 9) + ' ' + (y0 + h / 2 - 14) + ' L ' + (xR + 16) + ' ' + (y0 + h / 2 + 14) + ' Z', 'gold', 1.6);
        s += T(xR + 40, y0 + h / 2 + 4, 'Compressor', { fs: 12.5, w: 600, c: 'gold' });
        // expansion valve (left): bow-tie
        const vy = y0 + h / 2;
        s += pgon([[xL - 14, vy - 16], [xL + 14, vy + 16], [xL + 14, vy - 16], [xL - 14, vy + 16]], 'paper', 'ink', 1.8);
        s += T(xL - 22, vy - 4, 'Expansion', { fs: 12, w: 600, a: 'end' }) + T(xL - 22, vy + 11, 'valve', { fs: 12, w: 600, a: 'end' });
        // flow arrows (clockwise viewed: evaporator → compressor → condenser → valve)
        s += A(x0 + 262, yB, x0 + 300, yB, 'tf', 2.2) + A(xR, yB - 44, xR, yB - 62, 'tf', 2.2) + A(x0 + 300, yT, x0 + 262, yT, 'tf', 2.2) + A(xL, yT + 40, xL, yT + 58, 'tf', 2.2) + A(x0 + 60, yB, x0 + 98, yB, 'tf', 2.2);
        // heat and work
        if (o.spaces !== false) {
          s += R(x0 + 95, yT - 92, 170, 42, null, 'terr', 1.4, '5 4', 8) + lbl(x0 + 180, yT - 75, o.hotLab || 'Heated space', 'terr', { fs: 12 }) + V(x0 + 180, yT - 58, 'T_H', { c: 'terr', fs: 13, a: 'middle' });
          s += R(x0 + 95, yB + 50, 170, 42, null, 'tf', 1.4, '5 4', 8) + lbl(x0 + 180, yB + 67, o.coldLab || 'Cold environment', 'tf', { fs: 12 }) + V(x0 + 180, yB + 84, 'T_L', { c: 'tf', fs: 13, a: 'middle' });
          s += A(x0 + 180, yT - 20, x0 + 180, yT - 47, 'terr', 2.6) + V(x0 + 190, yT - 30, 'Q_H', { c: 'terr', fs: 14 });
          s += A(x0 + 180, yB + 47, x0 + 180, yB + 21, 'tf', 2.6) + V(x0 + 190, yB + 38, 'Q_L', { c: 'tf', fs: 14 });
        }
        s += A(xR + 86, y0 + h / 2 + 62, xR + 22, y0 + h / 2 + 22, 'gold', 2.2) + V(xR + 60, y0 + h / 2 + 82, 'W_net,in', { c: 'gold', fs: 13 });
        if (o.states) {
          const pos = [[x0 + 300, yB + 18, 0, 22], [xR - 4, yT + 18, -16, 6], [x0 + 70, yT, 0, -10], [xL, yB - 12, 18, 6]];
          // positions: after evaporator (bottom right), after compressor (top right), after condenser (top left), after valve (bottom left)
          const P4 = [[x0 + 300, yB], [xR, yT + 30], [x0 + 72, yT], [xL, yB - 30]];
          o.states.forEach((n, i) => { if (n == null) return; s += stateDot(P4[i][0], P4[i][1], n, pos[i][2] || 0, pos[i][3], 'vio'); });
        }
        return s;
      };

      // ---------- Topic 17 ----------
      // 1 · Reservoir diagrams (lecture 1.2)
      D.tf_hp_reservoirs = () => {
        let s = T(110, 22, 'Heat engine', { a: 'middle', fs: 13.5, w: 600 }) + T(360, 22, 'Heat pump', { a: 'middle', fs: 13.5, w: 600 }) + T(610, 22, 'Refrigerator / AC', { a: 'middle', fs: 13.5, w: 600 });
        s += resv(110, 160, 'engine') + resv(360, 160, 'pump') + resv(610, 160, 'fridge');
        s += N(110, 306, 'η = W_out / Q_H', { a: 'middle', fs: 11.5 }) + N(360, 306, 'useful: Q_H  ·  COP_HP = Q_H / W_in', { a: 'middle', fs: 11.5, c: 'terr' }) + N(610, 306, 'useful: Q_L  ·  COP_R = Q_L / W_in', { a: 'middle', fs: 11.5, c: 'tf' });
        s += N(360, 326, 'all three:  Q_H = Q_L + W  (first law over a cycle)', { a: 'middle', fs: 11.5 });
        return W(720, 336, s);
      };

      // 2 · Basic heat-pump loop (lecture 1.3)
      D.tf_hp_loop = () => {
        let s = loop(150, 110, {});
        s += N(330, 155, 'vapour → liquid (releases heat)', { a: 'middle', fs: 10.5, c: 'terr' }) + N(330, 258, 'liquid → vapour (absorbs heat)', { a: 'middle', fs: 10.5, c: 'tf' });
        s += N(118, 230, 'P, T drop', { a: 'end', fs: 10.5 }) + N(550, 216, 'P, T rise', { fs: 10.5, c: 'gold' });
        s += N(330, 404, 'refrigerant (e.g. R-134a) circulates: evaporator → compressor → condenser → valve', { a: 'middle', fs: 10.5 });
        return W(720, 414, s);
      };

      // 3 · Carnot vs reversed Carnot on P-V (lecture 3.1)
      D.tf_hp_carnot_pv = () => {
        // schematic ideal-gas Carnot cycle (R = 1, γ = 5/3, T_H/T_L = 2.5); pressure axis on a square-root scale so both isotherms separate
        const g = 5 / 3, TL = 1, TH = 2.5;
        const panel = (ox, title, rev) => {
          const X = (v) => ox + 34 + (v - 0.3) / 4.0 * 270, Y = (p) => 252 - Math.sqrt(p / 5.4) * 210;
          const iso = (T, v1, v2) => fn((v) => [X(v), Y(T / v)], v1, v2, 50);
          const ad = (c, T1, T2) => fn((T) => { const v = Math.pow(c / T, 1 / (g - 1)); return [X(v), Y(T / v)]; }, T1, T2, 50);
          const cA = Math.pow(4, g - 1), cB = Math.pow(2, g - 1);
          const Va = Math.pow(cB / TH, 1 / (g - 1)), Vb = Math.pow(cA / TH, 1 / (g - 1));
          let s = axes(ox + 34, 252, 290, 215, 'V', 'P') + T(ox + 180, 22, title, { a: 'middle', fs: 13.5, w: 600 });
          s += poly(iso(TH, Va, Vb), 'terr', 2.6) + poly(iso(TL, 2, 4), 'tf', 2.6) + poly(ad(cA, TL, TH), 'ink', 1.8) + poly(ad(cB, TL, TH), 'ink', 1.8);
          const pts = { a: [X(Va), Y(TH / Va)], b: [X(Vb), Y(TH / Vb)], c: [X(4), Y(TL / 4)], d: [X(2), Y(TL / 2)] };
          const lab = rev ? { d: 1, c: 2, b: 3, a: 4 } : { a: 1, b: 2, c: 3, d: 4 };
          const off = { a: [-12, -8], b: [12, -8], c: [12, 16], d: [-12, 16] };
          Object.keys(pts).forEach((k) => { s += stateDot(pts[k][0], pts[k][1], lab[k], off[k][0], off[k][1]); });
          const vmH = 0.75, vmL = 2.9;
          const h1 = [X(vmH - 0.06), Y(TH / (vmH - 0.06))], h2 = [X(vmH + 0.06), Y(TH / (vmH + 0.06))];
          const l1 = [X(vmL - 0.15), Y(TL / (vmL - 0.15))], l2 = [X(vmL + 0.15), Y(TL / (vmL + 0.15))];
          s += rev ? A(h2[0], h2[1], h1[0], h1[1], 'terr', 2.6) + A(l1[0], l1[1], l2[0], l2[1], 'tf', 2.6) : A(h1[0], h1[1], h2[0], h2[1], 'terr', 2.6) + A(l2[0], l2[1], l1[0], l1[1], 'tf', 2.6);
          s += V(X(vmH) + 10, Y(TH / vmH) - 10, 'T_H', { c: 'terr', fs: 13 }) + V(X(vmH) + 40, Y(TH / vmH) + 4, rev ? 'Q_H out' : 'Q_H in', { c: 'terr', fs: 12.5 });
          s += V(X(vmL), Y(TL / vmL) + 20, 'T_L', { c: 'tf', fs: 13, a: 'middle' }) + V(X(vmL), Y(TL / vmL) - 12, rev ? 'Q_L in' : 'Q_L out', { c: 'tf', fs: 12.5, a: 'middle' });
          s += N(ox + 180, 286, rev ? 'anticlockwise · net work IN' : 'clockwise · net work OUT', { a: 'middle', fs: 11.5, c: 'gold' });
          return s;
        };
        return W(740, 298, panel(0, 'Carnot cycle (engine)', false) + panel(380, 'Reversed Carnot cycle', true));
      };

      // 4 · Reversed Carnot on T-s inside the dome (lecture 3.1 / handout 3.2 Fig 1a)
      D.tf_hp_carnot_ts = () => {
        const dm = dome(70, 280, 420, 230);
        const yH = 120, yL = 205;
        const x4 = dm.liq(yH), x3 = dm.vap(yH), x1 = x4, x2 = x3;
        let s = axes(50, 290, 470, 250, 's', 'T') + domeDraw(dm);
        s += L(x1, yL, x2, yL, 'tf', 2.6) + L(x2, yL, x3, yH, 'ink', 2.2) + L(x3, yH, x4, yH, 'terr', 2.6) + L(x4, yH, x1, yL, 'ink', 2.2);
        s += A((x1 + x2) / 2 - 20, yL, (x1 + x2) / 2 + 10, yL, 'tf', 2.6) + A(x2, (yL + yH) / 2 + 12, x2, (yL + yH) / 2 - 8, 'ink', 2.2) + A((x3 + x4) / 2 + 20, yH, (x3 + x4) / 2 - 10, yH, 'terr', 2.6) + A(x4, (yL + yH) / 2 - 12, x4, (yL + yH) / 2 + 8, 'ink', 2.2);
        s += stateDot(x1, yL, 1, -12, 16) + stateDot(x2, yL, 2, 12, 16) + stateDot(x3, yH, 3, 12, -8) + stateDot(x4, yH, 4, -12, -8);
        s += L(50, yH, x4, yH, 'mut', 1, '4 4') + L(50, yL, x1, yL, 'mut', 1, '4 4') + V(42, yH + 5, 'T_H', { c: 'terr', fs: 13, a: 'end' }) + V(42, yL + 5, 'T_L', { c: 'tf', fs: 13, a: 'end' });
        s += A((x3 + x4) / 2, yH - 6, (x3 + x4) / 2, yH - 40, 'terr', 2.4) + V((x3 + x4) / 2 + 8, yH - 26, 'Q_H', { c: 'terr', fs: 14 });
        s += A((x1 + x2) / 2, yL + 42, (x1 + x2) / 2, yL + 8, 'tf', 2.4) + V((x1 + x2) / 2 + 8, yL + 30, 'Q_L', { c: 'tf', fs: 14 });
        // labels for processes
        s += T(540, 70, '1–2  isothermal heat addition at T_L', { fs: 11.5, c: 'tf' }) + T(540, 90, '2–3  isentropic compression', { fs: 11.5 }) + T(540, 110, '3–4  isothermal heat rejection at T_H', { fs: 11.5, c: 'terr' }) + T(540, 130, '4–1  isentropic expansion', { fs: 11.5 });
        s += N(540, 165, 'Q_H = T_H Δs (area under 3–4)', { fs: 11 }) + N(540, 183, 'Q_L = T_L Δs (area under 1–2)', { fs: 11 }) + N(540, 201, 'W_net,in = enclosed rectangle', { fs: 11, c: 'gold' }) + N(540, 225, 'COP_HP = T_H / (T_H − T_L)', { fs: 11.5, c: 'ink' });
        s += N(dm.cx, dm.cy - 8, 'critical point', { a: 'middle', fs: 10 }) + N(dm.liq(255) - 8, 262, 'sat. liquid', { a: 'end', fs: 10 }) + N(dm.vap(255) + 8, 262, 'sat. vapour', { fs: 10 });
        return W(800, 310, s);
      };

      // 5 · Carnot COP vs source temperature
      D.tf_hp_cop_curve = () => {
        const x0 = 70, y0 = 270, w = 520, h = 220, X = (t) => x0 + (t + 15) / 30 * w, Y = (c) => y0 - c / 40 * h;
        let s = axes(x0, y0, w, h, 'source temperature T_L (°C)', 'COP_HP,Carnot');
        [-15, -10, -5, 0, 5, 10, 15].forEach((t) => { s += tick(X(t), y0, String(t)); });
        [0, 10, 20, 30, 40].forEach((c) => { s += tick(x0, Y(c), String(c), true) + (c ? L(x0, Y(c), x0 + w, Y(c), 'mut', 0.6, '2 5') : ''); });
        const cop = (TL, TH) => (TH + 273.15) / (TH - TL);
        const c20 = fn((t) => [X(t), Y(Math.min(cop(t, 20), 41))], -15, 12.6, 80), c50 = fn((t) => [X(t), Y(cop(t, 50))], -15, 15, 60);
        s += poly(c20, 'terr', 2.4) + poly(c50, 'gold', 2.2, '7 5');
        s += stateDot(X(10), Y(29.3), '', 0, 0, 'ink') + T(X(10) - 8, Y(29.3) - 10, '10 °C → 20 °C: COP 29.3', { fs: 11, a: 'end' });
        s += T(X(-14), Y(9.5), 'T_H = 20 °C (heated space)', { fs: 11.5, c: 'terr' }) + T(X(-14), Y(3) + 16, 'T_H = 50 °C (flow temperature)', { fs: 11.5, c: 'gold' });
        s += N(x0 + w, 34, 'COP rises steeply as the lift T_H − T_L shrinks', { a: 'end', fs: 11 });
        return W(640, 300, s);
      };

      // 6 · Balance point (lecture 4.1, after Eastop & McConkey)
      D.tf_hp_balance = () => {
        const x0 = 80, y0 = 250, w = 480, h = 200;
        const X = (t) => x0 + (t + 10) / 30 * w, Y = (q) => y0 - q * h;
        const hp = (t) => 0.32 + 0.016 * (t + 10), loss = (t) => 0.95 - 0.034 * (t + 10);
        const tb = (0.95 - 0.32) / (0.016 + 0.034) - 10;
        let s = axes(x0, y0, w, h, 'ambient temperature', 'heating capacity');
        const shade = fn((t) => [X(t), Y(loss(t))], -10, tb, 20).concat(fn((t) => [X(t), Y(hp(t))], tb, -10, 20));
        s += pgon(shade, 'terr', null, 0, 0.14);
        s += poly(fn((t) => [X(t), Y(hp(t))], -10, 18, 2), 'tf', 2.6) + poly(fn((t) => [X(t), Y(loss(t))], -10, 18, 2), 'terr', 2.6);
        s += stateDot(X(tb), Y(hp(tb)), '', 0, 0, 'ink') + L(X(tb), Y(hp(tb)), X(tb), y0, 'mut', 1.2, '4 4');
        s += T(X(tb) + 8, Y(hp(tb)) - 10, 'balance point', { fs: 12, w: 600 }) + T(X(tb), y0 + 18, 'balance temperature', { fs: 11, a: 'middle', c: 'mtx' });
        s += T(X(16), Y(hp(16)) - 10, 'heat pump heating effect', { fs: 12, c: 'tf', a: 'end' }) + T(X(8), Y(loss(8)) + 20, 'heat loss from building', { fs: 12, c: 'terr' });
        s += T(X(-9), Y(0.55), 'supplementary', { fs: 11.5, c: 'terr' }) + T(X(-9), Y(0.55) + 15, 'heating needed', { fs: 11.5, c: 'terr' });
        s += N(X(tb + 2), 62, '← colder: interior cools', { fs: 10.5, a: 'end' }) + N(X(tb + 4), 62, 'warmer: interior warms up →', { fs: 10.5 });
        return W(620, 286, s);
      };

      // 7 · Ground temperature against depth (lecture 4.1, after GSHP 2007)
      D.tf_hp_ground = () => {
        const x0 = 90, yT = 50, w = 420, h = 220, X = (T) => x0 + (T + 2) / 24 * w, Y = (z) => yT + z / 12 * h;
        let s = L(x0, yT, x0 + w, yT, 'ink', 1.6) + A(x0, yT, x0, yT + h + 12, 'ink', 1.4) + T(x0 + w, yT - 10, 'ground temperature (°C)', { fs: 11.5, a: 'end', c: 'mtx' }) + T(x0 - 10, yT + h + 16, 'depth', { fs: 12, a: 'end', serif: true });
        [0, 5, 10, 15, 20].forEach((t) => { s += L(X(t), yT, X(t), yT - 4, 'ink', 1.2) + T(X(t), yT - 8, String(t), { fs: 10.5, a: 'middle', c: 'mtx' }); });
        [0, 2, 4, 6, 8, 10, 12].forEach((z) => { s += tick(x0, Y(z), z + ' m', true); });
        const Tm = 10, Amp = 8, d = 2.4;
        const env = (sg) => fn((z) => [X(Tm + sg * Amp * Math.exp(-z / d)), Y(z)], 0, 12, 60);
        s += pgon(env(1).concat(env(-1).reverse()), 'gold', null, 0, 0.12);
        s += poly(env(1), 'terr', 2.4) + poly(env(-1), 'tf', 2.4) + L(X(Tm), yT, X(Tm), yT + h, 'ink', 1.2, '5 4');
        s += T(X(17.5), Y(0.7), 'summer', { fs: 12, c: 'terr' }) + T(X(2.6), Y(0.7), 'winter', { fs: 12, c: 'tf', a: 'end' });
        s += L(x0, Y(2), x0 + w, Y(2), 'mut', 1, '3 5') + N(x0 + w, Y(2) - 6, '≈ 2 m: still a seasonal swing', { a: 'end', fs: 10.5 });
        s += L(x0, Y(10), x0 + w, Y(10), 'mut', 1, '3 5') + N(x0 + w, Y(10) - 6, '> 10 m: effectively constant', { a: 'end', fs: 10.5 });
        s += N(X(Tm) + 6, Y(6), 'annual mean', { fs: 10.5 });
        return W(560, 300, s);
      };

      // 8 · COP against temperature lift (schematic of the live-session chart)
      D.tf_hp_cop_lift = () => {
        const x0 = 70, y0 = 250, w = 440, h = 200, X = (L) => x0 + (L - 25) / 40 * w, Y = (c) => y0 - (c - 1) / 4 * h;
        let s = axes(x0, y0, w, h, 'temperature lift T_flow − T_source (K)', 'COP');
        [25, 35, 45, 55, 65].forEach((L) => { s += tick(X(L), y0, String(L)); });
        [1, 2, 3, 4, 5].forEach((c) => { s += tick(x0, Y(c), String(c), true); });
        const f = (L) => 114.5 / (L - 7.27);
        s += poly(fn((L) => [X(L), Y(f(L))], 27, 64, 60), 'tf', 2.2, '7 5');
        s += stateDot(X(40), Y(3.5), '', 0, 0, 'ink') + T(X(40) + 10, Y(3.5) - 8, 'source 10 °C, flow 50 °C: COP 3.5', { fs: 11.5 });
        s += stateDot(X(55), Y(2.4), '', 0, 0, 'terr') + T(X(55) + 10, Y(2.4) - 8, 'source −5 °C: COP ≈ 2.4', { fs: 11.5, c: 'terr' });
        s += N(x0 + w, 36, 'course points solid · curve between them illustrative', { a: 'end', fs: 10.5 });
        return W(600, 286, s);
      };
          // ---------- Topic 18 ----------
      // isobar through a dome at height y (T-v / P-v style): liquid leg, flat across, superheated leg rising right
      const isobarTv = (dm, y, dyL, dxR, dyR, c, w, dash) => {
        const xl = dm.liq(y), xr = dm.vap(y);
        return P('M ' + (xl - 4) + ' ' + (y + dyL) + ' L ' + xl + ' ' + y + ' L ' + xr + ' ' + y + ' Q ' + (xr + dxR * 0.45) + ' ' + y + ' ' + (xr + dxR) + ' ' + (y - dyR), c || 'tf', w || 2.2, null, dash);
      };
      // 1 · Heating curve (lecture 2.1)
      D.tf_pr_heating_curve = () => {
        const x0 = 70, y0 = 250, X = (q) => x0 + q, Y = (t) => y0 - t;
        let s = axes(x0, y0, 520, 210, 'heat added, Q', 'T');
        const pts = [[0, 10], [60, 60], [140, 60], [210, 120], [400, 120], [470, 200]];
        s += poly(pts.map((p) => [X(p[0]), Y(p[1])]), 'terr', 2.6);
        s += T(X(18), Y(50), 'solid', { fs: 12, c: 'mtx' }) + T(X(160), Y(98), 'liquid', { fs: 12, c: 'mtx' }) + T(X(440), Y(178), 'gas', { fs: 12, c: 'mtx', a: 'end' });
        s += T(X(100), Y(60) - 10, 'melting / freezing', { fs: 11.5, a: 'middle', c: 'tf' }) + T(X(305), Y(120) - 10, 'vaporisation / condensation', { fs: 11.5, a: 'middle', c: 'tf' });
        s += A2(X(60), Y(60) + 18, X(140), Y(60) + 18, 'vio') + T(X(100), Y(60) + 34, 'latent heat of fusion', { fs: 11, a: 'middle', c: 'vio' });
        s += A2(X(210), Y(120) + 18, X(400), Y(120) + 18, 'vio') + T(X(305), Y(120) + 34, 'latent heat of vaporisation (h_fg)', { fs: 11, a: 'middle', c: 'vio' });
        s += N(X(520), 40, 'flat parts: heat goes in at constant T', { a: 'end', fs: 11 });
        return W(640, 290, s);
      };
      // 2 · Constant-pressure heating, 5 states (lecture 2.1)
      D.tf_pr_tv_process = () => {
        const dm = dome(70, 300, 430, 220), y = 200;
        let s = axes(50, 310, 470, 240, 'v', 'T (°C)') + domeDraw(dm, { c: 'mut', w: 1.4 });
        s += isobarTv(dm, y, 70, 120, 80, 'tf', 2.6);
        const xl = dm.liq(y), xr = dm.vap(y);
        const st = [[xl - 3, y + 50, 1, -14, 4], [xl, y, 2, -12, -8], [(xl + xr) / 2, y, 3, 0, -10], [xr, y, 4, 12, -8], [xr + 95, y - 52, 5, 12, 0]];
        st.forEach((q) => { s += stateDot(q[0], q[1], q[2], q[3], q[4]); });
        s += L(50, y, xl, y, 'mut', 1, '4 4') + T(44, y + 4, 'T_sat', { a: 'end', fs: 12, serif: true, c: 'tf' });
        s += N(520, 300, 'P = constant (e.g. 1 atm: T_sat = 100 °C for water)', { a: 'end', fs: 10.5 });
        // legend of states
        const lab = ['compressed (subcooled) liquid', 'saturated liquid', 'saturated liquid–vapour mixture', 'saturated vapour', 'superheated vapour'];
        lab.forEach((t, i) => { s += T(550, 90 + i * 24, (i + 1) + '  ' + t, { fs: 11.5, c: i === 2 ? 'tf' : 'ink' }); });
        // mini piston-cylinders
        const cyl = (x, yy, fl, fv) => { let c = R(x, yy, 30, 44, null, 'ink', 1.4) + R(x - 3, yy - 6, 36, 6, 'ink', 'ink', 1); if (fl) c += R(x + 1, yy + 44 - fl * 43, 28, fl * 43, 'tf', null, 0, null, 0); if (fv) c += R(x + 1, yy + 1, 28, fv * 43, 'tint', null, 0); return c; };
        s += cyl(560, 230, 1, 0) + cyl(600, 230, 1, 0) + cyl(640, 230, 0.45, 0.55) + cyl(680, 230, 0, 1) + cyl(720, 230, 0, 1);
        [1, 2, 3, 4, 5].forEach((n, i) => { s += T(575 + i * 40, 292, String(n), { fs: 11, a: 'middle', c: 'vio', w: 700 }); });
        return W(780, 330, s);
      };
      // 3 · T-v dome with regions and several isobars (lecture 2.1)
      D.tf_pr_dome_tv = () => {
        const dm = dome(80, 300, 430, 230);
        let s = axes(60, 310, 480, 250, 'v', 'T') + domeDraw(dm, { c: 'ink', w: 2.2 });
        [250, 200, 150, 110].forEach((y, i) => { s += isobarTv(dm, y, 46, 110 - i * 8, 60 + i * 10, 'tf', 1.6, '6 4'); });
        s += P('M ' + (dm.cx - 60) + ' ' + (dm.cy + 70) + ' Q ' + (dm.cx - 10) + ' ' + (dm.cy - 10) + ' ' + (dm.cx + 160) + ' ' + (dm.cy - 30), 'tf', 1.6, null, '6 4');
        s += N(dm.cx + 165, dm.cy - 32, 'P > P_cr', { fs: 10.5, c: 'tf' }) + N(470, 156, 'P increasing ↑', { fs: 10.5, c: 'tf' });
        s += T(dm.cx, dm.cy - 12, 'critical point', { fs: 11.5, a: 'middle', w: 600 });
        s += T(dm.liq(160) - 14, 160, 'compressed', { fs: 12, a: 'end', c: 'vio' }) + T(dm.liq(160) - 14, 175, 'liquid region', { fs: 12, a: 'end', c: 'vio' });
        s += T(dm.cx + 10, 228, 'saturated', { fs: 12, a: 'middle', c: 'vio' }) + T(dm.cx + 10, 243, 'liquid–vapour region', { fs: 12, a: 'middle', c: 'vio' });
        s += T(470, 110, 'superheated', { fs: 12, c: 'vio' }) + T(470, 125, 'vapour region', { fs: 12, c: 'vio' });
        s += N(dm.liq(285) - 6, 296, 'sat. liquid line', { a: 'end', fs: 10 }) + N(dm.vap(285) - 30, 296, 'sat. vapour line', { fs: 10 });
        return W(600, 330, s);
      };
      // 4 · P-v, T-s, P-h with regions (lecture 2.1)
      D.tf_pr_diagrams = () => {
        const panel = (ox, xlab, ylab, cxf, title, iso) => {
          const dm = dome(ox + 22, 232, 190, 170, { cxf });
          let s = axes(ox + 10, 240, 210, 200, xlab, ylab) + domeDraw(dm, { c: 'ink', w: 2 }) + T(ox + 115, 22, title, { a: 'middle', fs: 12.5, w: 600 });
          s += iso(dm);
          s += T(dm.liq(140) - 4, 120, 'liquid', { fs: 10.5, a: 'end', c: 'vio' }) + T(dm.cx + 4, 200, 'mixture', { fs: 10.5, a: 'middle', c: 'vio' }) + T(ox + 215, 90, 'superheated', { fs: 10.5, a: 'end', c: 'vio' });
          return s;
        };
        const pv = (dm) => { const y = 170; const xl = dm.liq(y), xr = dm.vap(y); return P('M ' + (xl - 10) + ' ' + (y - 90) + ' Q ' + (xl - 2) + ' ' + (y - 20) + ' ' + xl + ' ' + y + ' L ' + xr + ' ' + y + ' Q ' + (xr + 40) + ' ' + (y + 30) + ' ' + (xr + 70) + ' ' + (y + 40), 'tf', 1.8, null, '6 4') + N(xr + 34, y + 2, 'T = const', { fs: 9.5, c: 'tf' }); };
        const ts = (dm) => isobarTv(dm, 150, 60, 60, 70, 'tf', 1.8, '6 4') + N(dm.vap(150) - 34, 166, 'P = const', { fs: 9.5, c: 'tf' });
        const ph = (dm) => { const y = 140; return L(dm.liq(y) - 40, y, dm.vap(y) + 50, y, 'tf', 1.8, '6 4') + N(dm.vap(y) + 6, y - 6, 'P = const', { fs: 9.5, c: 'tf' }); };
        let s = panel(0, 'v', 'P', 0.2, 'P-v diagram', pv) + panel(240, 's', 'T', 0.42, 'T-s diagram', ts) + panel(480, 'h', 'P', 0.46, 'P-h diagram', ph);
        return W(720, 262, s);
      };
      // 5 · Which table? (lectures 2.2-2.4)
      D.tf_pr_table_map = () => {
        const dm = dome(170, 300, 380, 230, { cxf: 0.36 });
        let s = axes(150, 310, 430, 250, 'v', 'T') + domeDraw(dm, { c: 'mut', w: 1.6 });
        const box = (x, y, w, h, c, l1, l2, l3) => R(x, y, w, h, 'paper', c, 1.6, null, 7) + T(x + w / 2, y + 17, l1, { fs: 11.5, a: 'middle', w: 600, c }) + T(x + w / 2, y + 33, l2, { fs: 11, a: 'middle' }) + (l3 ? T(x + w / 2, y + 48, l3, { fs: 11, a: 'middle' }) : '');
        s += box(6, 60, 150, 58, 'vio', 'Compressed liquid', 'water: A-7', 'R-134a: y ≈ y_f @T (A-11)') + A(110, 118, dm.liq(190) - 6, 190, 'vio', 1.6);
        s += box(250, 210, 210, 58, 'tf', 'Sat. liquid / mixture / vapour', 'given T: A-4 (water) · A-11', 'given P: A-5 (water) · A-12') + A(dm.cx + 20, 210, dm.cx + 20, 168, 'tf', 1.6);
        s += box(560, 60, 150, 44, 'terr', 'Superheated vapour', 'water: A-6 · R-134a: A-13') + A(600, 104, dm.vap(150) + 30, 150, 'terr', 1.6);
        s += N(360, 22, 'unknown phase? start at the saturation table and compare', { a: 'middle', fs: 10.5 });
        return W(720, 330, s);
      };
      // 6 · Quality as a lever on T-v (lecture 2.3)
      D.tf_pr_quality = () => {
        const dm = dome(80, 280, 440, 220), y = 180;
        const xl = dm.liq(y), xr = dm.vap(y), x = 0.38, xa = xl + x * (xr - xl);
        let s = axes(60, 290, 490, 230, 'v', 'T') + domeDraw(dm, { c: 'mut', w: 1.6 });
        s += isobarTv(dm, y, 60, 70, 60, 'tf', 2.2);
        s += stateDot(xl, y, '', 0, 0, 'tf') + stateDot(xr, y, '', 0, 0, 'tf') + dot(xa, y, 'terr', 5.5);
        s += L(xl, y, xl, 290, 'mut', 1, '3 4') + L(xa, y, xa, 290, 'terr', 1.2, '3 4') + L(xr, y, xr, 290, 'mut', 1, '3 4');
        s += A2(60, 232, xl, 232, 'ink') + T((60 + xl) / 2, 226, 'v_f', { fs: 12, a: 'middle', serif: true });
        s += A2(xl, 250, xa, 250, 'terr') + T((xl + xa) / 2, 244, 'x·v_fg', { fs: 12, a: 'middle', serif: true, c: 'terr' });
        s += A2(xl, 268, xr, 268, 'vio') + T((xl + xr) / 2 + 40, 282, 'v_fg = v_g − v_f', { fs: 12, a: 'middle', serif: true, c: 'vio' });
        s += T(xl - 6, y - 10, 'v_f (x = 0)', { fs: 11.5, a: 'end', c: 'tf' }) + T(xr + 6, y - 10, 'v_g (x = 1)', { fs: 11.5, c: 'tf' }) + T(xa, y - 14, 'v_avg', { fs: 12, a: 'middle', c: 'terr', w: 600 });
        s += T(560, 90, 'v_avg = v_f + x v_fg', { fs: 13, c: 'terr' }) + T(560, 112, 'h_avg = h_f + x h_fg', { fs: 12 }) + T(560, 132, 'u_avg = u_f + x u_fg', { fs: 12 }) + T(560, 152, 's_avg = s_f + x s_fg', { fs: 12 });
        return W(740, 300, s);
      };
      // 7 · Linear interpolation (lecture 2.4)
      D.tf_pr_interp = () => {
        const x0 = 70, y0 = 240;
        let s = axes(x0, y0, 420, 190, 'x (e.g. P)', 'y (e.g. h)');
        const p1 = [150, 180], p2 = [430, 80], px = 250, py = p1[1] + (p2[1] - p1[1]) * (px - p1[0]) / (p2[0] - p1[0]);
        s += L(p1[0] - 40, p1[1] + (p2[1] - p1[1]) * (-40) / (p2[0] - p1[0]), p2[0] + 30, p2[1] + (p2[1] - p1[1]) * 30 / (p2[0] - p1[0]), 'tf', 2.2);
        s += dot(p1[0], p1[1], 'ink', 5) + dot(p2[0], p2[1], 'ink', 5) + dot(px, py, 'terr', 6);
        [[p1, 'x₁', 'y₁'], [p2, 'x₂', 'y₂'], [[px, py], 'x', 'y = ?']].forEach(([p, a, b], i) => { s += L(p[0], p[1], p[0], y0, 'mut', 1, '3 4') + L(x0, p[1], p[0], p[1], 'mut', 1, '3 4') + T(p[0], y0 + 18, a, { fs: 12.5, a: 'middle', serif: true, c: i === 2 ? 'terr' : 'ink' }) + T(x0 - 8, p[1] + 4, b, { fs: 12.5, a: 'end', serif: true, c: i === 2 ? 'terr' : 'ink' }); });
        s += T(520, 110, '(y − y₁)/(y₂ − y₁) = (x − x₁)/(x₂ − x₁)', { fs: 12 }) + N(520, 134, 'example: h_f at 515 kPa between', { fs: 11 }) + N(520, 152, '500 kPa (73.33) and 550 kPa (77.54)', { fs: 11 }) + N(520, 170, '→ 74.59 kJ/kg', { fs: 11, c: 'terr' });
        return W(780, 262, s);
      };
      // 8 · PS2 Q3 and Q4 on P-v
      D.tf_pr_ps2_rigid = () => {
        const dm = dome(80, 290, 420, 230, { cxf: 0.2 });
        let s = axes(60, 300, 480, 250, 'v', 'P') + domeDraw(dm, { c: 'ink', w: 2 });
        // Q4: near liquid line, inside the dome
        const xq4 = dm.liq(200) + 10;
        s += A(xq4, 236, xq4, 182, 'terr', 2.4) + stateDot(xq4, 236, 1, -12, 14, 'terr') + stateDot(xq4, 182, 2, -12, -6, 'terr');
        s += T(xq4 + 10, 260, 'Q4: 380 → 700 kPa', { fs: 11.5, c: 'terr' }) + T(xq4 + 10, 275, 'v = 0.002, stays a mixture', { fs: 11, c: 'terr' });
        // Q3: right of centre, from inside dome (low P) up to superheated
        const xq3 = 380, y1 = 268, y2 = 160;
        s += A(xq3, y1, xq3, y2, 'tf', 2.4) + stateDot(xq3, y1, 1, 12, 4, 'tf') + stateDot(xq3, y2, 2, 12, -4, 'tf');
        s += T(xq3 + 28, 196, 'Q3: 51.25 → 200 kPa', { fs: 11.5, c: 'tf' }) + T(xq3 + 28, 211, 'v = 0.1348: mixture → superheated', { fs: 11, c: 'tf' });
        s += N(300, 40, 'rigid container ⇒ constant v ⇒ vertical line on P-v (and T-v)', { a: 'middle', fs: 11 });
        return W(640, 316, s);
      };
          // ---------- Topic 19 ----------
      // ideal VCR cycle on T-s inside dome dm: low line yL, high line yH. Returns {s, pts}
      const vcTs = (dm, yL, yH, o) => {
        o = o || {};
        const x1 = dm.vap(yL), y2 = yH - (o.rise || 48), x3 = dm.liq(yH), xg = dm.vap(yH), x4 = x3 + (o.dx4 || 34);
        let s = '';
        s += L(x1, yL, x1, y2, 'gold', 2.6);                                                                  // 1-2 isentropic
        s += P('M ' + x1 + ' ' + y2 + ' Q ' + (xg + (x1 - xg) * 0.25) + ' ' + (yH - 6) + ' ' + xg + ' ' + yH + ' L ' + x3 + ' ' + yH, 'terr', 2.6); // 2-3
        s += P('M ' + x3 + ' ' + yH + ' Q ' + (x3 + 8) + ' ' + (yL - 30) + ' ' + x4 + ' ' + yL, 'ink', 2, null, '6 4');                       // 3-4 throttle
        s += L(x4, yL, x1, yL, 'tf', 2.6);                                                                    // 4-1
        s += A(x1, (yL + y2) / 2 + 10, x1, (yL + y2) / 2 - 10, 'gold', 2.4) + A((x3 + xg) / 2 + 12, yH, (x3 + xg) / 2 - 8, yH, 'terr', 2.4) + A((x4 + x1) / 2 - 12, yL, (x4 + x1) / 2 + 8, yL, 'tf', 2.4);
        return { s, x1, y2, x3, x4, xg };
      };
      D.tf_vc_loop = () => {
        let s = loop(150, 110, { states: [1, 2, 3, 4] });
        s += N(330, 155, 'superheated vapour in, saturated liquid out', { a: 'middle', fs: 10.5, c: 'terr' }) + N(330, 258, 'low-quality mixture in, saturated vapour out', { a: 'middle', fs: 10.5, c: 'tf' });
        s += N(118, 230, 'h₄ = h₃', { a: 'end', fs: 10.5 }) + N(550, 216, 's₂ = s₁', { fs: 10.5, c: 'gold' });
        return W(720, 400, s);
      };
      D.tf_vc_cycle_ts = () => {
        const dm = dome(70, 290, 430, 230, { cxf: 0.42 }), yL = 230, yH = 150;
        let s = axes(50, 300, 600, 250, 's', 'T') + domeDraw(dm, { c: 'mut', w: 1.6 });
        const c = vcTs(dm, yL, yH);
        s += c.s;
        s += L(c.x3, yH, c.x3, yL, 'vio', 1.2, '2 4') + dot(c.x3, yL, 'vio', 3.5) + T(c.x3 - 6, yL + 18, "4′", { fs: 12, c: 'vio', a: 'middle', w: 700 });
        s += stateDot(c.x1, yL, 1, 12, 16) + stateDot(c.x1, c.y2, 2, 12, -6) + stateDot(c.x3, yH, 3, -12, -8) + stateDot(c.x4, yL, 4, 4, 18);
        s += A((c.x3 + c.xg) / 2, yH - 6, (c.x3 + c.xg) / 2, yH - 40, 'terr', 2.4) + V((c.x3 + c.xg) / 2 + 8, yH - 24, 'Q_H', { c: 'terr', fs: 14 });
        s += A((c.x4 + c.x1) / 2, yL + 40, (c.x4 + c.x1) / 2, yL + 6, 'tf', 2.4) + V((c.x4 + c.x1) / 2 + 8, yL + 28, 'Q_L', { c: 'tf', fs: 14 });
        s += V(c.x1 + 10, (yL + c.y2) / 2 + 4, 'W_in', { c: 'gold', fs: 14 });
        s += L(50, yH, c.x3, yH, 'mut', 1, '4 4') + L(50, yL, c.x4, yL, 'mut', 1, '4 4') + T(44, yH + 4, 'T_H', { a: 'end', fs: 12, serif: true, c: 'terr' }) + T(44, yL + 4, 'T_L', { a: 'end', fs: 12, serif: true, c: 'tf' });
        s += T(560, 90, '1–2 isentropic compression', { fs: 11.5, c: 'gold' }) + T(560, 110, '2–3 isobaric heat rejection', { fs: 11.5, c: 'terr' }) + T(560, 130, '3–4 throttling (h const)', { fs: 11.5 }) + T(560, 150, '4–1 isobaric heat absorption', { fs: 11.5, c: 'tf' });
        s += N(560, 180, "4′: end of an isentropic", { fs: 10.5, c: 'vio' }) + N(560, 196, 'expansion (reversed Carnot)', { fs: 10.5, c: 'vio' });
        return W(780, 316, s);
      };
      D.tf_vc_cycle_ph = () => {
        const dm = dome(80, 280, 380, 220, { cxf: 0.46 }), yL = 230, yH = 140;
        const x3 = dm.liq(yH), x4 = x3, x1 = dm.vap(yL), x2 = x1 + 70, xg = dm.vap(yH);
        let s = axes(60, 300, 520, 250, 'h', 'P') + domeDraw(dm, { c: 'mut', w: 1.6 });
        s += P('M ' + x1 + ' ' + yL + ' Q ' + (x1 + 30) + ' ' + (yL - 50) + ' ' + x2 + ' ' + yH, 'gold', 2.6) + L(x2, yH, x3, yH, 'terr', 2.6) + L(x3, yH, x4, yL, 'ink', 2.2, '6 4') + L(x4, yL, x1, yL, 'tf', 2.6);
        s += A((x3 + xg) / 2 + 12, yH, (x3 + xg) / 2 - 8, yH, 'terr', 2.4) + A((x4 + x1) / 2 - 12, yL, (x4 + x1) / 2 + 8, yL, 'tf', 2.4) + A(x3, (yH + yL) / 2 - 10, x3, (yH + yL) / 2 + 10, 'ink', 2);
        s += stateDot(x1, yL, 1, 12, 16) + stateDot(x2, yH, 2, 12, -6) + stateDot(x3, yH, 3, -12, -8) + stateDot(x4, yL, 4, -12, 16);
        s += V((x3 + x2) / 2, yH - 14, 'Q_H', { c: 'terr', fs: 13, a: 'middle' }) + V((x4 + x1) / 2, yL + 22, 'Q_L', { c: 'tf', fs: 13, a: 'middle' }) + V(x1 + 40, (yL + yH) / 2 + 20, 'W_in', { c: 'gold', fs: 13 });
        s += L(60, yH, x3, yH, 'mut', 1, '4 4') + L(60, yL, x4, yL, 'mut', 1, '4 4') + T(54, yH + 4, 'P_H', { a: 'end', fs: 12, serif: true }) + T(54, yL + 4, 'P_L', { a: 'end', fs: 12, serif: true });
        // h brackets under the axis
        const br = (a, b, yy, c, lab) => A2(a, yy, b, yy, c) + T((a + b) / 2, yy - 5, lab, { fs: 11, a: 'middle', c });
        s += L(x3, yL, x3, 336, 'mut', 0.8, '2 3') + L(x1, yL, x1, 352, 'mut', 0.8, '2 3') + L(x2, yH, x2, 352, 'mut', 0.8, '2 3');
        s += br(x4, x1, 330, 'tf', 'q_L = h₁ − h₄') + br(x1, x2, 346, 'gold', 'w = h₂ − h₁') + br(x3, x2, 362, 'terr', 'q_H = h₂ − h₃');
        return W(640, 372, s);
      };
      D.tf_vc_sfee = () => {
        let s = R(220, 60, 260, 150, null, 'gold', 1.6, '6 5', 10) + T(470, 228, 'control volume (steady)', { fs: 11.5, a: 'middle', c: 'gold' });
        s += R(60, 165, 160, 26, 'tint', 'tf', 1.4) + R(480, 95, 180, 26, 'tint', 'tf', 1.4) + P('M 220 165 C 300 165, 380 121, 480 121 L 480 95 C 380 95, 300 191, 220 191 Z', 'tf', 1.2, 'tint');
        s += A(80, 178, 150, 178, 'tf', 2.4) + A(560, 108, 640, 108, 'tf', 2.4);
        s += T(90, 212, 'ṁ · h₁, ½c₁², gz₁', { fs: 11.5 }) + T(500, 140, 'ṁ · h₂, ½c₂², gz₂', { fs: 11.5 });
        s += A(350, 262, 350, 214, 'terr', 2.4) + V(358, 250, 'Q̇ (in +)', { c: 'terr', fs: 13 });
        s += L(330, 22, 330, 60, 'gold', 2.2) + ci(330, 74, 10, 'gold', 2, null, 'paper') + A(270, 30, 320, 30, 'gold', 2.2) + V(240, 26, 'Ẇ (in +)', { c: 'gold', fs: 13, a: 'end' });
        s += T(350, 290, 'Q̇ + Ẇ = ṁ[(h₂ − h₁) + ½(c₂² − c₁²) + g(z₂ − z₁)]', { fs: 12.5, a: 'middle' });
        return W(700, 302, s);
      };
      D.tf_vc_devices = () => {
        let s = '';
        // heat exchanger
        s += T(120, 22, 'Heat exchanger', { fs: 13, a: 'middle', w: 600 }) + R(30, 50, 180, 22, 'tint', 'tf', 1.4) + R(30, 96, 180, 22, null, 'terr', 1.4) + A(40, 61, 200, 61, 'tf', 2) + A(200, 107, 40, 107, 'terr', 2);
        s += A(120, 92, 120, 76, 'terr', 2) + N(128, 88, 'heat', { fs: 10.5 }) + T(120, 148, 'Q̇ = ṁ(h₂ − h₁)', { fs: 12, a: 'middle' }) + N(120, 168, 'no work · ΔKE, ΔPE ≈ 0', { fs: 10.5, a: 'middle' }) + N(120, 184, 'whole insulated HX: Q̇_CV = 0', { fs: 10.5, a: 'middle' });
        // compressor
        s += T(360, 22, 'Compressor (pump)', { fs: 13, a: 'middle', w: 600 }) + pgon([[310, 50], [410, 72], [410, 98], [310, 120]], 'paper', 'gold', 2) + A(270, 85, 306, 85, 'tf', 2) + A(414, 85, 450, 85, 'tf', 2);
        s += N(270, 76, '1', { fs: 11 }) + N(444, 76, '2', { fs: 11 }) + A(360, 30 + 14, 360, 60, 'gold', 2) + T(360, 148, 'Ẇ = ṁ(h₂ − h₁)', { fs: 12, a: 'middle' }) + N(360, 168, 'adiabatic · ΔKE, ΔPE ≈ 0', { fs: 10.5, a: 'middle' }) + N(360, 184, 'hot, high-pressure fluid out', { fs: 10.5, a: 'middle' });
        // throttle
        s += T(600, 22, 'Throttling valve', { fs: 13, a: 'middle', w: 600 }) + R(510, 72, 180, 26, 'tint', 'tf', 1.4) + R(592, 72, 16, 26, 'ink', 'ink', 1) + R(596, 82, 8, 6, 'tint', null, 0);
        s += A(520, 85, 580, 85, 'tf', 2) + A(620, 85, 680, 85, 'tf', 2) + N(530, 66, 'high P', { fs: 10.5 }) + N(640, 66, 'low P, low T', { fs: 10.5 });
        s += T(600, 148, 'h₂ ≅ h₁', { fs: 12, a: 'middle' }) + N(600, 168, 'adiabatic · no work', { fs: 10.5, a: 'middle' }) + N(600, 184, 'large pressure drop', { fs: 10.5, a: 'middle' });
        return W(720, 196, s);
      };
      D.tf_vc_live3_ts = () => {
        const dm = dome(70, 290, 430, 230, { cxf: 0.42 }), yL = 230, yH = 150;
        const xg = dm.vap(yL), x2 = xg + 34, x3 = x2, y3 = yH - 52, xgH = dm.vap(yH), xfH = dm.liq(yH), x4 = xfH - 12, y4 = yH + 26, x1 = xfH + 36;
        let s = axes(50, 300, 560, 250, 's', 'T') + domeDraw(dm, { c: 'mut', w: 1.6 });
        s += P('M ' + xg + ' ' + yL + ' Q ' + (xg + 20) + ' ' + (yL - 4) + ' ' + x2 + ' ' + (yL - 14), 'tf', 2.6) + L(x1, yL, xg, yL, 'tf', 2.6);  // 1→2 evaporate + superheat
        s += L(x2, yL - 14, x3, y3, 'gold', 2.6);                                                                               // 2→3 isentropic
        s += P('M ' + x3 + ' ' + y3 + ' Q ' + (xgH + 20) + ' ' + (yH - 4) + ' ' + xgH + ' ' + yH + ' L ' + xfH + ' ' + yH + ' L ' + x4 + ' ' + y4, 'terr', 2.6); // 3→4 desuperheat, condense, subcool
        s += P('M ' + x4 + ' ' + y4 + ' Q ' + (x4 + 10) + ' ' + (yL - 20) + ' ' + x1 + ' ' + yL, 'ink', 2, null, '6 4');            // 4→1 throttle
        s += stateDot(x1, yL, 1, -4, 18) + stateDot(x2, yL - 14, 2, 14, 10) + stateDot(x3, y3, 3, 12, -6) + stateDot(x4, y4, 4, -14, 6);
        s += N(x2 + 10, yL + 6, 'superheated 7.54 °C', { fs: 10.5, c: 'tf' }) + N(x4 - 10, y4 + 22, 'subcooled 4.29 °C', { fs: 10.5, a: 'end', c: 'terr' });
        s += T(44, yH + 4, '46.3 °C', { a: 'end', fs: 11, c: 'terr' }) + T(44, yL + 4, '2.5 °C', { a: 'end', fs: 11, c: 'tf' }) + L(50, yH, xfH, yH, 'mut', 1, '4 4') + L(50, yL, x1, yL, 'mut', 1, '4 4');
        s += N(630, 80, 'live-session numbering:', { fs: 11 }) + N(630, 98, '1 evaporator inlet', { fs: 10.5 }) + N(630, 114, '2 evaporator exit / compressor inlet', { fs: 10.5 }) + N(630, 130, '3 compressor exit', { fs: 10.5 }) + N(630, 146, '4 condenser exit', { fs: 10.5 });
        s += N(630, 170, 'P_L = 3.2 bar · P_H = 12 bar', { fs: 10.5 });
        return W(880, 316, s);
      };
      D.tf_vc_ps3_condenser = () => {
        let s = R(60, 40, 520, 150, null, 'gold', 1.6, '6 5', 10) + N(320, 32, 'whole condenser as CV: insulated, Q̇_CV = 0', { a: 'middle', fs: 11, c: 'gold' });
        s += R(20, 70, 600, 30, 'tint', 'terr', 1.4) + A(30, 85, 120, 85, 'terr', 2.2) + A(520, 85, 610, 85, 'terr', 2.2);
        s += T(20, 62, '1  R-134a, 1 MPa, 70 °C, 6 kg/min', { fs: 11.5, c: 'terr' }) + T(620, 62, '2  30 °C (compressed liquid)', { fs: 11.5, c: 'terr', a: 'end' });
        s += R(20, 130, 600, 30, 'tint', 'tf', 1.4) + A(610, 145, 520, 145, 'tf', 2.2) + A(120, 145, 30, 145, 'tf', 2.2);
        s += T(620, 180, 'water in: 3  300 kPa, 15 °C', { fs: 11.5, c: 'tf', a: 'end' }) + T(20, 180, '4  water out, 25 °C', { fs: 11.5, c: 'tf' });
        s += A(320, 103, 320, 127, 'terr', 2.4) + V(330, 120, 'Q̇', { c: 'terr', fs: 13 });
        return W(640, 200, s);
      };
          // ---------- Topic 20 ----------
      // superheated isobar starting at (xg, ys) on the vapour line, rising to the right
      const shY = (xg, ys, x) => ys - 0.22 * (x - xg) - 0.0016 * (x - xg) * (x - xg);
      const shPath = (xg, ys, x2) => poly(fn((x) => [x, shY(xg, ys, x)], xg, x2, 30), 'terr', 2);
      D.tf_rv_comp_ts = () => {
        const dm = dome(40, 300, 360, 240, { cxf: 0.42 }), yL = 230, yH = 140;
        const x1 = dm.vap(yL), xgH = dm.vap(yH), xgL = x1;
        let s = axes(30, 310, 560, 260, 's', 'T') + domeDraw(dm, { c: 'mut', w: 1.4 });
        s += poly(fn((x) => [x, shY(xgL, yL, x)], xgL, xgL + 220, 30), 'tf', 1.8, '6 4') + poly(fn((x) => [x, shY(xgH, yH, x)], xgH, xgH + 200, 30), 'terr', 1.8, '6 4');
        s += L(dm.liq(yH), yH, xgH, yH, 'terr', 1.2, '6 4') + L(dm.liq(yL), yL, xgL, yL, 'tf', 1.2, '6 4');
        const y2p = shY(xgH, yH, x1), x2 = x1 + 46, y2 = shY(xgH, yH, x2);
        s += A(x1, yL, x1, y2p + 4, 'gold', 2.4) + P('M ' + x1 + ' ' + yL + ' Q ' + (x1 + 30) + ' ' + ((yL + y2) / 2) + ' ' + x2 + ' ' + (y2 + 3), 'ink', 2.4);
        s += stateDot(x1, yL, 1, 12, 16) + stateDot(x1, y2p, "2′", -14, -6, 'gold') + stateDot(x2, y2, 2, 12, -6);
        s += T(xgL + 200, shY(xgL, yL, xgL + 200) + 18, 'P₁', { fs: 13, c: 'tf', serif: true }) + T(xgH + 190, shY(xgH, yH, xgH + 190) - 8, 'P₂', { fs: 13, c: 'terr', serif: true });
        s += N(x1 - 8, (yL + y2p) / 2, 'ideal (isentropic)', { fs: 10.5, c: 'gold', a: 'end' }) + N(x2 + 18, (yL + y2) / 2 - 6, 'actual: s₂ > s₁', { fs: 10.5 });
        s += T(590, 262, 'η_c = (h₂′ − h₁)/(h₂ − h₁)', { fs: 12.5, a: 'end' }) + N(590, 282, 'same exit pressure P₂; actual exit is hotter', { fs: 10.5, a: 'end' });
        return W(600, 322, s);
      };
      D.tf_rv_actual_ts = () => {
        const dm = dome(60, 300, 440, 240, { cxf: 0.42 });
        let s = axes(40, 310, 600, 260, 's', 'T') + domeDraw(dm, { c: 'mut', w: 1.4 });
        // faint ideal cycle
        const yL = 232, yH = 150, xi1 = dm.vap(yL), xi3 = dm.liq(yH), xgH = dm.vap(yH);
        s += P('M ' + xi1 + ' ' + yL + ' L ' + xi1 + ' ' + (yH - 46) + ' Q ' + (xgH + 20) + ' ' + (yH - 4) + ' ' + xgH + ' ' + yH + ' L ' + xi3 + ' ' + yH + ' L ' + (xi3 + 30) + ' ' + yL + ' Z', 'mut', 1.3, null, '3 4');
        // actual cycle points
        const p8 = [dm.vap(238), 238], p1 = [dm.vap(238) + 22, 234], p2 = [p1[0] + 62, 96], p3 = [p2[0] - 26, 112];
        const yc1 = 150, yc2 = 160, pc1 = [dm.vap(yc1), yc1], p4 = [dm.liq(yc2), yc2], p5 = [dm.liq(yc2) - 10, 176];
        const p6 = [p4[0] + 40, 226], p7 = [p6[0] + 24, 230];
        s += L(p8[0], p8[1], p1[0], p1[1], 'tf', 2.4) + P('M ' + p1[0] + ' ' + p1[1] + ' Q ' + (p1[0] + 20) + ' ' + 160 + ' ' + p2[0] + ' ' + p2[1], 'gold', 2.6);
        s += L(p2[0], p2[1], p3[0], p3[1], 'ink', 1.8) + P('M ' + p3[0] + ' ' + p3[1] + ' Q ' + (pc1[0] + 18) + ' ' + (yc1 - 4) + ' ' + pc1[0] + ' ' + pc1[1] + ' L ' + p4[0] + ' ' + p4[1], 'terr', 2.6);
        s += L(p4[0], p4[1], p5[0], p5[1], 'ink', 1.8) + P('M ' + p5[0] + ' ' + p5[1] + ' Q ' + (p5[0] + 6) + ' ' + 214 + ' ' + p6[0] + ' ' + p6[1], 'ink', 2, null, '6 4');
        s += L(p6[0], p6[1], p7[0], p7[1], 'ink', 1.8) + L(p7[0], p7[1], p8[0], p8[1], 'tf', 2.6);
        [[p1, 1, 14, 14], [p2, 2, 12, -6], [p3, 3, -10, -10], [p4, 4, 12, -6], [p5, 5, -12, 8], [p6, 6, -4, 18], [p7, 7, 6, 18], [p8, 8, -6, 18]].forEach(([p, n, dx, dy]) => { s += stateDot(p[0], p[1], n, dx, dy); });
        s += N(575, 170, 'actual cycle (solid)', { fs: 10.5 }) + N(575, 186, 'vs ideal (faint dotted)', { fs: 10.5 });
        s += N(575, 210, 'sloped 3–4, 7–8: pressure', { fs: 10.5 }) + N(575, 226, 'drops (friction)', { fs: 10.5 }) + N(575, 250, '8→1 superheat · 4→5 subcool', { fs: 10.5 }) + N(575, 274, '1→2 non-isentropic, s₂ > s₁', { fs: 10.5, c: 'gold' });
        return W(780, 322, s);
      };
      D.tf_rv_actual_loop = () => {
        const x0 = 150, y0 = 110, w = 360, h = 170, xL = x0, xR = x0 + w, yT = y0, yB = y0 + h;
        let s = loop(x0, y0, {});
        const pos = [[x0 + 268, yB, 8, 0, 20], [xR, yB - 44, 1, 14, 6], [xR, yT + 44, 2, 14, 6], [x0 + 268, yT, 3, 0, -10], [x0 + 92, yT, 4, 0, -10], [xL, yT + 44, 5, -14, 6], [xL, yB - 44, 6, -14, 6], [x0 + 92, yB, 7, 0, 20]];
        pos.forEach(([x, y, n, dx, dy]) => { s += stateDot(x, y, n, dx, dy); });
        s += N(330, 400, 'lines 2–3, 4–5, 6–7 and 8–1 add pressure drops and heat transfer', { a: 'middle', fs: 10.5 });
        return W(720, 412, s);
      };
      // PS4 Q4 cycle with non-ideal compressor
      D.tf_rv_ps4q4_ts = () => {
        const dm = dome(60, 290, 420, 230, { cxf: 0.42 }), yL = 236, yH = 136;
        const x1 = dm.vap(yL), xgH = dm.vap(yH), x3 = dm.liq(yH), x4 = x3 + 34;
        const y2p = shY(xgH, yH, x1), x2 = x1 + 34, y2 = shY(xgH, yH, x2);
        let s = axes(40, 300, 560, 250, 's', 'T') + domeDraw(dm, { c: 'mut', w: 1.4 });
        s += shPath(xgH, yH, x2 + 30) + L(xgH, yH, x3, yH, 'terr', 2.4) + L(x4, yL, x1, yL, 'tf', 2.4) + P('M ' + x3 + ' ' + yH + ' Q ' + (x3 + 8) + ' ' + (yL - 30) + ' ' + x4 + ' ' + yL, 'ink', 2, null, '6 4');
        s += L(x1, yL, x1, y2p, 'gold', 1.6, '4 4') + P('M ' + x1 + ' ' + yL + ' Q ' + (x1 + 22) + ' ' + ((yL + y2) / 2) + ' ' + x2 + ' ' + y2, 'gold', 2.6);
        s += stateDot(x1, yL, 1, 12, 16) + stateDot(x1, y2p, "2′", -16, -4, 'gold') + stateDot(x2, y2, 2, 12, -6) + stateDot(x3, yH, 3, -12, -8) + stateDot(x4, yL, 4, 4, 18);
        s += T(34, yH + 4, '57.9 °C', { a: 'end', fs: 11, c: 'terr' }) + T(34, yL + 4, '−5.4 °C', { a: 'end', fs: 11, c: 'tf' }) + L(40, yH, x3, yH, 'mut', 1, '4 4') + L(40, yL, x4, yL, 'mut', 1, '4 4');
        s += N(590, 70, '1600 kPa', { a: 'end', fs: 11, c: 'terr' }) + N(590, 228, '240 kPa', { a: 'end', fs: 11, c: 'tf' });
        s += N(590, 266, 'h₁ = 244 · h₂′ = 285 · h₂ = 292.2', { a: 'end', fs: 10.5 }) + N(590, 282, 'h₃ = h₄ = 134 kJ/kg', { a: 'end', fs: 10.5 });
        return W(620, 312, s);
      };
      // PS4 Q5 real vs ideal
      D.tf_rv_ps4q5_ts = () => {
        const dm = dome(60, 290, 420, 230, { cxf: 0.42 }), yL = 232, yH = 150;
        let s = axes(40, 300, 580, 250, 's', 'T') + domeDraw(dm, { c: 'mut', w: 1.4 });
        // ideal 200-800 kPa (dashed)
        const xi1 = dm.vap(yL), xgH = dm.vap(yH), xi3 = dm.liq(yH), yi2 = shY(xgH, yH, xi1);
        s += P('M ' + xi1 + ' ' + yL + ' L ' + xi1 + ' ' + yi2 + ' L ' + xgH + ' ' + yH + ' L ' + xi3 + ' ' + yH + ' L ' + (xi3 + 30) + ' ' + yL + ' Z', 'mut', 1.4, null, '4 4');
        // real
        const p1 = [xi1 + 14, yL - 6], x2 = xi1 + 70, p2 = [x2, shY(xgH, yH, x2)], yc = 158, p3 = [dm.liq(yc) - 8, yc + 14], p4 = [dm.liq(yc) + 36, yL];
        s += L(xi1, yL, p1[0], p1[1], 'tf', 2.4) + P('M ' + p1[0] + ' ' + p1[1] + ' Q ' + (p1[0] + 24) + ' ' + ((p1[1] + p2[1]) / 2) + ' ' + p2[0] + ' ' + p2[1], 'gold', 2.6);
        s += P('M ' + p2[0] + ' ' + p2[1] + ' Q ' + (dm.vap(yc) + 30) + ' ' + (yc - 10) + ' ' + dm.vap(yc) + ' ' + yc + ' L ' + dm.liq(yc) + ' ' + yc + ' L ' + p3[0] + ' ' + p3[1], 'terr', 2.6);
        s += P('M ' + p3[0] + ' ' + p3[1] + ' Q ' + (p3[0] + 10) + ' ' + (yL - 24) + ' ' + p4[0] + ' ' + p4[1], 'ink', 2, null, '6 4') + L(p4[0], p4[1], xi1, yL, 'tf', 2.4);
        s += stateDot(p1[0], p1[1], 1, 12, 14) + stateDot(p2[0], p2[1], 2, 12, -6) + stateDot(p3[0], p3[1], 3, -12, 8) + stateDot(p4[0], p4[1], 4, 2, 18);
        s += N(620, 236, 'real: 1 superheated 4 °C at 200 kPa', { a: 'end', fs: 10.5 }) + N(620, 252, '2: 800 kPa, 55 °C (η_c ≈ 0.67)', { a: 'end', fs: 10.5, c: 'gold' }) + N(620, 268, '3: 750 kPa, subcooled 3 °C', { a: 'end', fs: 10.5, c: 'terr' }) + N(620, 288, 'dashed: ideal cycle 200–800 kPa', { a: 'end', fs: 10.5 });
        return W(640, 312, s);
      };
    }
