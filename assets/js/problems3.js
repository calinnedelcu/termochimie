/* =========================================================
   problems3.js — tipurile 14–15 (din testul de la F):
   14. Calorimetrul: căldura de ardere încălzește apa și calorimetrul
   15. Căldura de dizolvare: variația temperaturii soluției
   Fiecare tip are: originalul din caiet, 3 niveluri de variații și nivelul 4 („Foarte greu”).
   Instanțele au `check()` — verificare independentă rulată de tools/verifica-probleme.js.
   ========================================================= */
(function (g) {
  'use strict';
  var T = g.T;
  var N = function (x, d) { return T.fmt(x, d == null ? 2 : d); };
  var C = function (f) { return '[[' + f + ']]'; };
  var TAG = 'la test la F';
  function reg(def) { T.problems[def.id] = def; T.problemOrder.push(def.id); }
  function qp(id, txt) { return '<p><b>' + id + ')</b> ' + txt + '</p>'; }
  function nr(a, b, t) { return Math.abs(a - b) <= (t || 1e-6) * Math.max(1, Math.abs(b)); }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function mchip(f) { return 'M(' + C(f) + ') = ' + N(T.massOf(f), 1) + ' g/mol'; }
  /** tipul cu mai multe niveluri: 1–3 un generator fiecare, 4 = unul dintre generatoarele „foarte greu” */
  function makeLevels(l1, l2, l3, hard) {
    return function (seed, level) {
      var R = T.rng(seed);
      if (level === 1) return l1(R);
      if (level === 2) return l2(R);
      if (level === 3) return l3(R);
      var fn = R.pick(hard), inst = fn(R); inst.tpl = hard.indexOf(fn); return inst;
    };
  }

  /* =====================================================
     14. Calorimetrul: căldura de ardere încălzește apa + calorimetrul
     ===================================================== */
  var FU = [
    { f: 'C6H12O6', H: 2808.9 }, { f: 'C2H5OH', H: 1366.8 }, { f: 'CH3OH', H: 726.1 }, { f: 'C6H6', H: 3267.6 }
  ];
  FU.forEach(function (x) { x.M = T.massOf(x.f); x.n = T.cname(x.f); x.g = T.cgen(x.f); x.h = x.H / x.M; });
  function fuelPair(R) { var a = R.pick(FU), b; do { b = R.pick(FU); } while (b === a); return [a, b]; }
  function capTxt(Ccal, asJ) { return asJ ? '$C = ' + N(Ccal * 1000, 0) + ' J/°C$' : '$C = ' + N(Ccal, 2) + ' kJ/°C$'; }
  function cwTxt(cw) { return '$c_{apă} = ' + N(cw, 3) + ' J/(g·°C)$'; }
  function waterSteps(mw, cw, Ccal, asJ) {
    var Cw = mw * cw / 1000;
    return { Cw: Cw, steps: [
      'Apa: $m·c = ' + N(mw, 0) + ' · ' + N(cw, 3) + ' = ' + N(mw * cw, 1) + ' J/°C = ' + N(Cw, 3) + ' kJ/°C$' + (asJ ? ' (transform și capacitatea calorică a calorimetrului: $' + N(Ccal * 1000, 0) + ' J/°C = ' + N(Ccal, 2) + ' kJ/°C$)' : '') + '.',
      'Calorimetru + apă primesc împreună căldura: $C_{total} = C + m·c = ' + N(Ccal, 2) + ' + ' + N(Cw, 3) + ' = <b>' + N(Ccal + Cw, 3) + ' kJ/°C</b>$.'
    ] };
  }

  /* enunțul-bază: calorimetru + apă; se arde o cantitate de combustibil (cunoscută sau nu) */
  function calHead(p, burn) {
    return '<p>Într-un calorimetru cu capacitatea calorică ' + capTxt(p.Ccal, p.asJ) + ' se găsesc <b>' + N(p.mw, 0) + ' g</b> de apă la <b>' + N(p.t0, 1) + ' °C</b>. ' + burn + ' Căldura specifică a apei este ' + cwTxt(p.cw) + '.</p>';
  }
  function calData(fuels) { return fuels.map(function (x) { return mchip(x.f); }).concat(['$1 kJ = 1000 J$', '$Q = ν·|ΔH_c|$']); }
  var CAL_METHOD = 'Toată căldura degajată la ardere o primesc și <b>calorimetrul</b>, și <b>apa</b>. $Q = ν·|ΔH_c|$ (căldura de ardere e dată pe mol); $C_{total} = C + m·c$; $ΔT = (Q)//(C_{total})$. Atenție la unități: $c$ a apei e în J, $C$ a calorimetrului în kJ.';

  /* înainte: se dă combustibilul ars → temperatura finală */
  function calFwd(p) {
    var fu = p.fu, m = T.round(p.n * fu.M, 3), nu = m / fu.M, Q = nu * fu.H, W = waterSteps(p.mw, p.cw, p.Ccal, p.asJ), Cs = p.Ccal + W.Cw, dT = Q / Cs, tf = p.t0 + dT;
    return {
      tag: TAG,
      statement: calHead(p, 'Pentru încălzirea ei se folosește căldura obținută prin arderea a <b>' + N(m, 2) + ' g</b> de ' + fu.n + '. Căldura de ardere a ' + fu.g + ' este de <b>' + N(fu.H, 1) + ' kJ/mol</b>.') +
        qp('a', 'Calculați cantitatea de ' + fu.n + ' arsă (în moli).') + qp('b', 'Calculați căldura degajată la ardere (în kJ).') + qp('c', 'Calculați capacitatea calorică a ansamblului calorimetru + apă (în kJ/°C).') +
        qp('d', 'Calculați creșterea de temperatură a apei.') + qp('e', 'Calculați temperatura la care ajunge apa în calorimetru.'),
      data: calData([fu]), method: CAL_METHOD,
      check: function () { return nr(Cs * dT, Q) && nr(tf - p.t0, dT) && tf < 100; },
      parts: [
        { id: 'a', ask: 'Cantitatea de ' + fu.n, a: nu, unit: 'mol', dec: 3, tol: 0.012, steps: ['$ν = (m)//(M) = (' + N(m, 2) + ')//(' + N(fu.M, 0) + ') = <b>' + N(nu, 3) + ' mol</b>$.'] },
        { id: 'b', ask: 'Căldura degajată', a: Q, unit: 'kJ', dec: 3, tol: 0.012, steps: ['$Q = ν · |ΔH_c| = ' + N(nu, 3) + ' · ' + N(fu.H, 1) + ' = <b>' + N(Q, 3) + ' kJ</b>$ (o primesc calorimetrul și apa).'] },
        { id: 'c', ask: 'Capacitatea calorică calorimetru + apă', a: Cs, unit: 'kJ/°C', dec: 3, tol: 0.012, steps: W.steps },
        { id: 'd', ask: 'Creșterea de temperatură ΔT', a: dT, unit: '°C', dec: 2, tol: 0.012, steps: ['$Q = C_{total}·ΔT$ ⟹ $ΔT = (' + N(Q, 3) + ')//(' + N(Cs, 3) + ') = <b>' + N(dT, 2) + ' °C</b>$.'] },
        { id: 'e', ask: 'Temperatura finală a apei', a: tf, unit: '°C', dec: 1, tol: 0.004, steps: ['$t_f = t_i + ΔT = ' + N(p.t0, 1) + ' + ' + N(dT, 2) + ' = <b>' + N(tf, 1) + ' °C</b>$.'] }
      ]
    };
  }
  function calOriginal() { return calFwd({ fu: FU[0], n: 0.02, Ccal: 2.5, mw: 1000, t0: 20, cw: 4.186, asJ: false }); }

  function calL1(R) {
    var p, dT;
    do {
      p = { fu: R.pick(FU), n: R.pick([0.01, 0.015, 0.02, 0.025, 0.03, 0.04, 0.05, 0.06]), Ccal: R.pick([1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5]), mw: R.pick([500, 800, 1000, 1200, 1500, 2000]), t0: R.pick([15, 18, 20, 22, 25]), cw: R.pick([4.186, 4.18, 4.184]), asJ: R.chance(0.3) };
      dT = p.n * p.fu.H / (p.Ccal + p.mw * p.cw / 1000);
    } while (dT < 3 || dT > 30 || p.t0 + dT > 60);
    return calFwd(p);
  }

  /* invers: se dă temperatura finală → masa de combustibil */
  function calL2(R) {
    var fu = R.pick(FU), Ccal = R.pick([1.5, 2, 2.5, 3, 3.5, 4]), mw = R.pick([500, 800, 1000, 1200, 1500]), t0 = R.pick([15, 18, 20, 22, 25]), cw = R.pick([4.186, 4.18]), dT = R.pick([4, 5, 6, 8, 10, 12, 15, 20]), asJ = R.chance(0.3);
    var W = waterSteps(mw, cw, Ccal, asJ), Cs = Ccal + W.Cw, Q = Cs * dT, nu = Q / fu.H, m = nu * fu.M, t2 = t0 + dT, p = { Ccal: Ccal, asJ: asJ, mw: mw, t0: t0, cw: cw };
    return {
      tag: TAG,
      statement: calHead(p, 'Prin arderea unei cantități de ' + fu.n + ', apa din calorimetru se încălzește până la <b>' + N(t2, 1) + ' °C</b>. Căldura de ardere a ' + fu.g + ' este de <b>' + N(fu.H, 1) + ' kJ/mol</b>.') +
        qp('a', 'Calculați creșterea de temperatură a apei.') + qp('b', 'Calculați capacitatea calorică a ansamblului calorimetru + apă (în kJ/°C).') + qp('c', 'Calculați căldura primită de calorimetru și de apă (în kJ).') +
        qp('d', 'Calculați cantitatea de ' + fu.n + ' arsă (în moli).') + qp('e', 'Calculați masa de ' + fu.n + ' arsă (în g).'),
      data: calData([fu]), method: CAL_METHOD + ' Aici mergi invers: din $ΔT$ afli $Q$, apoi $ν = (Q)//(|ΔH_c|)$ și $m = ν·M$.',
      check: function () { return nr(m / fu.M * fu.H, Cs * dT) && nr(t2 - t0, dT); },
      parts: [
        { id: 'a', ask: 'Creșterea de temperatură ΔT', a: dT, unit: '°C', dec: 1, tol: 0.003, steps: ['$ΔT = t_f − t_i = ' + N(t2, 1) + ' − ' + N(t0, 1) + ' = <b>' + N(dT, 1) + ' °C</b>$.'] },
        { id: 'b', ask: 'Capacitatea calorică calorimetru + apă', a: Cs, unit: 'kJ/°C', dec: 3, tol: 0.012, steps: W.steps },
        { id: 'c', ask: 'Căldura primită', a: Q, unit: 'kJ', dec: 3, tol: 0.012, steps: ['$Q = C_{total}·ΔT = ' + N(Cs, 3) + ' · ' + N(dT, 1) + ' = <b>' + N(Q, 3) + ' kJ</b>$.'] },
        { id: 'd', ask: 'Cantitatea de ' + fu.n + ' arsă', a: nu, unit: 'mol', dec: 4, tol: 0.012, steps: ['Căldura degajată de ardere este cea primită: $ν = (Q)//(|ΔH_c|) = (' + N(Q, 3) + ')//(' + N(fu.H, 1) + ') = <b>' + N(nu, 4) + ' mol</b>$.'] },
        { id: 'e', ask: 'Masa de ' + fu.n + ' arsă', a: m, unit: 'g', dec: 3, tol: 0.015, steps: ['$m = ν · M = ' + N(nu, 4) + ' · ' + N(fu.M, 0) + ' = <b>' + N(m, 3) + ' g</b>$.'] }
      ]
    };
  }

  /* dificil: calibrarea calorimetrului cu o substanță cunoscută, apoi ΔH de ardere al unei substanțe necunoscute */
  function calL3(R) {
    var pr = fuelPair(R), A = pr[0], X = pr[1], Cc, mw, t0, cw, nA, nX, dT1, dT2, mA, mX, Cs1, CcR, CsX, ok;
    do {
      Cc = R.pick([1.8, 2.2, 2.5, 3, 3.5, 4.2]); mw = R.pick([800, 1000, 1200, 1500]); t0 = R.pick([18, 20, 22]); cw = R.pick([4.186, 4.18]);
      nA = R.pick([0.02, 0.03, 0.04, 0.05]); nX = R.pick([0.02, 0.03, 0.04, 0.05]);
      Cs1 = Cc + mw * cw / 1000; dT1 = T.round(nA * A.H / Cs1, 1); dT2 = T.round(nX * X.H / Cs1, 1);
      ok = dT1 >= 3 && dT1 <= 30 && dT2 >= 3 && dT2 <= 30 && t0 + Math.max(dT1, dT2) < 70;
    } while (!ok);
    mA = T.round(nA * A.M, 3); mX = T.round(nX * X.M, 3);
    var nuA = mA / A.M, QA = nuA * A.H, CsA = QA / dT1, Cw = mw * cw / 1000, CcA = CsA - Cw, nuX = mX / X.M, QX = CsA * dT2, HX = -QX / nuX;
    return {
      tag: TAG,
      statement: '<p>Pentru a determina capacitatea calorică a unui calorimetru, în acesta se pun <b>' + N(mw, 0) + ' g</b> de apă la <b>' + N(t0, 1) + ' °C</b> și se arde o probă de <b>' + N(mA, 2) + ' g</b> de ' + A.n + ' (căldura de ardere a ' + A.g + ' este <b>' + N(A.H, 1) + ' kJ/mol</b>); temperatura apei crește până la <b>' + N(t0 + dT1, 1) + ' °C</b>. Căldura specifică a apei este ' + cwTxt(cw) + '.</p>' +
        '<p>În același calorimetru, cu aceeași cantitate de apă la aceeași temperatură inițială, se arde apoi o probă de <b>' + N(mX, 2) + ' g</b> de ' + X.n + '; temperatura apei crește până la <b>' + N(t0 + dT2, 1) + ' °C</b>.</p>' +
        qp('a', 'Calculați cantitatea de ' + A.n + ' arsă în prima probă (în moli).') + qp('b', 'Calculați căldura degajată în prima probă (în kJ).') + qp('c', 'Calculați capacitatea calorică a ansamblului calorimetru + apă (în kJ/°C).') +
        qp('d', 'Calculați capacitatea calorică a calorimetrului (în kJ/°C).') + qp('e', 'Determinați variația de entalpie la arderea unui mol de ' + X.n + ' (în kJ/mol).'),
      data: [mchip(A.f), mchip(X.f), '$1 kJ = 1000 J$'],
      method: 'Prima probă ($ν$ și $|ΔH_c|$ cunoscute) dă $Q$, apoi $C_{total} = (Q)//(ΔT)$ și $C = C_{total} − m·c$. Calorimetrul fiind același, în a doua probă $Q = C_{total}·ΔT$, iar $ΔH = −(Q)//(ν)$.',
      check: function () { return nr(CsA * dT1, QA) && nr(CcA + Cw, CsA) && nr(-HX * nuX, CsA * dT2) && HX < 0; },
      parts: [
        { id: 'a', ask: 'Cantitatea de ' + A.n + ' arsă', a: nuA, unit: 'mol', dec: 3, tol: 0.012, steps: ['$ν = (m)//(M) = (' + N(mA, 2) + ')//(' + N(A.M, 0) + ') = <b>' + N(nuA, 3) + ' mol</b>$.'] },
        { id: 'b', ask: 'Căldura degajată în prima probă', a: QA, unit: 'kJ', dec: 3, tol: 0.012, steps: ['$Q = ν·|ΔH_c| = ' + N(nuA, 3) + ' · ' + N(A.H, 1) + ' = <b>' + N(QA, 3) + ' kJ</b>$.'] },
        { id: 'c', ask: 'Capacitatea calorică calorimetru + apă', a: CsA, unit: 'kJ/°C', dec: 3, tol: 0.015, steps: ['$ΔT = ' + N(t0 + dT1, 1) + ' − ' + N(t0, 1) + ' = ' + N(dT1, 1) + ' °C$.', '$C_{total} = (Q)//(ΔT) = (' + N(QA, 3) + ')//(' + N(dT1, 1) + ') = <b>' + N(CsA, 3) + ' kJ/°C</b>$.'] },
        { id: 'd', ask: 'Capacitatea calorică a calorimetrului', a: CcA, unit: 'kJ/°C', dec: 3, tol: 0.02, abs: 0.03, steps: ['Apa: $m·c = ' + N(mw, 0) + ' · ' + N(cw, 3) + ' = ' + N(mw * cw, 1) + ' J/°C = ' + N(Cw, 3) + ' kJ/°C$.', '$C = C_{total} − m·c = ' + N(CsA, 3) + ' − ' + N(Cw, 3) + ' = <b>' + N(CcA, 3) + ' kJ/°C</b>$.'] },
        { id: 'e', ask: 'ΔH de ardere a unui mol de ' + X.n, a: HX, unit: 'kJ/mol', dec: 1, tol: 0.02, steps: ['Același calorimetru și aceeași apă ⟹ același $C_{total} = ' + N(CsA, 3) + ' kJ/°C$. $ΔT = ' + N(dT2, 1) + ' °C$.', '$Q = C_{total}·ΔT = ' + N(CsA, 3) + ' · ' + N(dT2, 1) + ' = ' + N(QX, 3) + ' kJ$, iar $ν = (' + N(mX, 2) + ')//(' + N(X.M, 0) + ') = ' + N(nuX, 3) + ' mol$.', 'Reacția degajă căldură ($ΔH < 0$): $ΔH = −(Q)//(ν) = −(' + N(QX, 3) + ')//(' + N(nuX, 3) + ') = <b>' + N(HX, 1) + ' kJ/mol</b>$.'] }
      ]
    };
  }

  /* foarte greu (a): o parte din căldură se pierde în mediu */
  function calH1(R) {
    var p, dT, eta, pl, dTt, QL, W;
    do {
      p = { fu: R.pick(FU), n: R.pick([0.02, 0.03, 0.04, 0.05, 0.06, 0.08]), Ccal: R.pick([1.5, 2, 2.5, 3, 3.5, 4]), mw: R.pick([800, 1000, 1200, 1500]), t0: R.pick([15, 18, 20, 22]), cw: R.pick([4.186, 4.18]), asJ: false };
      pl = R.pick([10, 15, 20, 25, 30]); eta = 1 - pl / 100; dTt = R.pick([10, 15, 20, 25, 30]);
      dT = eta * p.n * p.fu.H / (p.Ccal + p.mw * p.cw / 1000);
    } while (dT < 3 || dT > 35 || p.t0 + dT > 80 || p.t0 + dTt > 90);
    var fu = p.fu, m = T.round(p.n * fu.M, 3), nu = m / fu.M, Q = nu * fu.H, Qu = eta * Q; W = waterSteps(p.mw, p.cw, p.Ccal, false);
    var Cs = p.Ccal + W.Cw, dTr = Qu / Cs, tf = p.t0 + dTr, tT = p.t0 + dTt, Qn = Cs * dTt, Qtot = Qn / eta, mN = Qtot / fu.H * fu.M;
    return {
      tag: TAG,
      statement: calHead(p, 'Se arde <b>' + N(m, 2) + ' g</b> de ' + fu.n + ' (căldura de ardere a ' + fu.g + ': <b>' + N(fu.H, 1) + ' kJ/mol</b>), dar <b>' + pl + '%</b> din căldura degajată se pierde în mediul înconjurător.') +
        qp('a', 'Calculați căldura degajată la arderea probei (în kJ).') + qp('b', 'Calculați căldura primită de calorimetru și de apă (în kJ).') + qp('c', 'Calculați creșterea de temperatură a apei.') +
        qp('d', 'Calculați temperatura finală a apei.') + qp('e', 'Calculați masa de ' + fu.n + ' care ar trebui arsă (în aceleași condiții de pierdere) pentru ca apa să ajungă la <b>' + N(tT, 1) + ' °C</b>.'),
      data: calData([fu]).concat(['la apă și calorimetru ajunge ' + (100 - pl) + '% din căldura degajată']),
      method: CAL_METHOD + ' Căldura primită de sistem este doar ' + (100 - pl) + '% din cea degajată: $Q_{primită} = ' + N(eta, 2) + ' · Q_{degajată}$. La e) mergi invers: din $ΔT$ dorit afli $Q_{primită}$, apoi $Q_{degajată}$.',
      check: function () { return nr(Cs * dTr, eta * Q) && nr(mN / fu.M * fu.H * eta, Cs * dTt) && tf < 100; },
      parts: [
        { id: 'a', ask: 'Căldura degajată la ardere', a: Q, unit: 'kJ', dec: 3, tol: 0.012, steps: ['$ν = (' + N(m, 2) + ')//(' + N(fu.M, 0) + ') = ' + N(nu, 3) + ' mol$.', '$Q = ν · |ΔH_c| = ' + N(nu, 3) + ' · ' + N(fu.H, 1) + ' = <b>' + N(Q, 3) + ' kJ</b>$.'] },
        { id: 'b', ask: 'Căldura primită de calorimetru + apă', a: Qu, unit: 'kJ', dec: 3, tol: 0.012, steps: ['Se pierde ' + pl + '% ⟹ ajunge ' + (100 - pl) + '%: $Q_{primită} = ' + N(eta, 2) + ' · ' + N(Q, 3) + ' = <b>' + N(Qu, 3) + ' kJ</b>$.'] },
        { id: 'c', ask: 'Creșterea de temperatură ΔT', a: dTr, unit: '°C', dec: 2, tol: 0.012, steps: W.steps.concat(['$ΔT = (Q_{primită})//(C_{total}) = (' + N(Qu, 3) + ')//(' + N(Cs, 3) + ') = <b>' + N(dTr, 2) + ' °C</b>$.']) },
        { id: 'd', ask: 'Temperatura finală a apei', a: tf, unit: '°C', dec: 1, tol: 0.004, steps: ['$t_f = ' + N(p.t0, 1) + ' + ' + N(dTr, 2) + ' = <b>' + N(tf, 1) + ' °C</b>$.'] },
        { id: 'e', ask: 'Masa de ' + fu.n + ' necesară', a: mN, unit: 'g', dec: 3, tol: 0.015, steps: ['$ΔT = ' + N(tT, 1) + ' − ' + N(p.t0, 1) + ' = ' + N(dTt, 1) + ' °C$ ⟹ căldura primită necesară: $Q_{primită} = C_{total}·ΔT = ' + N(Cs, 3) + ' · ' + N(dTt, 1) + ' = ' + N(Qn, 3) + ' kJ$.', 'Căldura de degajat: $Q = (' + N(Qn, 3) + ')//(' + N(eta, 2) + ') = ' + N(Qtot, 3) + ' kJ$.', '$ν = (Q)//(|ΔH_c|) = (' + N(Qtot, 3) + ')//(' + N(fu.H, 1) + ') = ' + N(Qtot / fu.H, 4) + ' mol$ ⟹ $m = ν·M = <b>' + N(mN, 3) + ' g</b>$.'] }
      ]
    };
  }

  /* foarte greu (b): amestec de două combustibile arse în calorimetru — sistem cu două necunoscute */
  function calH2(R) {
    var pr = fuelPair(R), A = pr[0], B = pr[1], p, nA, nB, mA, mB, mt, Q, dT, Cs, Qs, x, y, ok, W;
    do {
      p = { Ccal: R.pick([1.5, 2, 2.5, 3, 3.5, 4]), mw: R.pick([800, 1000, 1200, 1500]), t0: R.pick([15, 18, 20, 22]), cw: R.pick([4.186, 4.18]), asJ: false };
      nA = R.pick([0.01, 0.015, 0.02, 0.025, 0.03, 0.04]); nB = R.pick([0.01, 0.015, 0.02, 0.025, 0.03, 0.04]);
      mA = T.round(nA * A.M, 3); mB = T.round(nB * B.M, 3); mt = T.round(mA + mB, 3);
      Cs = p.Ccal + p.mw * p.cw / 1000; Q = nA * A.H + nB * B.H; dT = T.round(Q / Cs, 2); Qs = Cs * dT;
      x = (Qs - B.h * mt) / (A.h - B.h); y = mt - x;
      ok = dT >= 3 && dT <= 35 && p.t0 + dT < 70 && x > 0.05 && y > 0.05;
    } while (!ok);
    W = waterSteps(p.mw, p.cw, p.Ccal, false);
    var QA = x * A.h, pct = QA / Qs * 100;
    return {
      tag: TAG,
      statement: calHead(p, 'Un amestec de ' + A.n + ' și ' + B.n + ', cu masa totală de <b>' + N(mt, 2) + ' g</b>, este ars complet în calorimetru, iar temperatura apei crește până la <b>' + N(p.t0 + dT, 2) + ' °C</b>. Căldurile de ardere sunt: pentru ' + A.n + ' <b>' + N(A.H, 1) + ' kJ/mol</b>, pentru ' + B.n + ' <b>' + N(B.H, 1) + ' kJ/mol</b>.') +
        qp('a', 'Calculați căldura degajată la arderea amestecului (în kJ).') + qp('b', 'Calculați masa de ' + A.n + ' din amestec (în g).') + qp('c', 'Calculați masa de ' + B.n + ' din amestec (în g).') +
        qp('d', 'Calculați ce procent din căldura totală provine din arderea ' + A.g + '.'),
      data: calData([A, B]),
      method: CAL_METHOD + ' Din $Q$ și din căldura pe <b>gram</b> a fiecărei substanțe ($|ΔH_c|//M$) scrii două ecuații cu necunoscutele $x$ și $y$ (masele): una pentru masă, una pentru căldură.',
      check: function () { return nr(A.h * x + B.h * y, Qs) && nr(x + y, mt) && x > 0 && y > 0 && pct > 0 && pct < 100; },
      parts: [
        { id: 'a', ask: 'Căldura degajată', a: Qs, unit: 'kJ', dec: 3, tol: 0.012, steps: W.steps.concat(['$ΔT = ' + N(p.t0 + dT, 2) + ' − ' + N(p.t0, 1) + ' = ' + N(dT, 2) + ' °C$ ⟹ $Q = C_{total}·ΔT = ' + N(Cs, 3) + ' · ' + N(dT, 2) + ' = <b>' + N(Qs, 3) + ' kJ</b>$.']) },
        { id: 'b', ask: 'Masa de ' + A.n, a: x, unit: 'g', dec: 3, tol: 0.03, steps: ['Căldura pe gram: ' + A.n + ' $(' + N(A.H, 1) + ')//(' + N(A.M, 0) + ') = ' + N(A.h, 4) + ' kJ/g$; ' + B.n + ' $(' + N(B.H, 1) + ')//(' + N(B.M, 0) + ') = ' + N(B.h, 4) + ' kJ/g$.', 'Necunoscute: $x$ (g ' + A.n + ') și $y$ (g ' + B.n + '): $x + y = ' + N(mt, 2) + '$ și $' + N(A.h, 4) + '·x + ' + N(B.h, 4) + '·y = ' + N(Qs, 3) + '$.', 'Înlocuiesc $y = ' + N(mt, 2) + ' − x$: $x·(' + N(A.h, 4) + ' − ' + N(B.h, 4) + ') = ' + N(Qs, 3) + ' − ' + N(B.h, 4) + ' · ' + N(mt, 2) + '$ ⟹ $x = <b>' + N(x, 3) + ' g</b>$.'] },
        { id: 'c', ask: 'Masa de ' + B.n, a: y, unit: 'g', dec: 3, tol: 0.03, steps: ['$y = ' + N(mt, 2) + ' − ' + N(x, 3) + ' = <b>' + N(y, 3) + ' g</b>$.', 'Verificare: $' + N(A.h, 4) + ' · ' + N(x, 3) + ' + ' + N(B.h, 4) + ' · ' + N(y, 3) + ' = ' + N(A.h * x + B.h * y, 2) + ' kJ$ ✓'] },
        { id: 'd', ask: 'Procentul din căldură provenit din ' + A.n, a: pct, unit: '%', dec: 1, tol: 0.03, steps: ['$Q_{' + A.n + '} = ' + N(x, 3) + ' · ' + N(A.h, 4) + ' = ' + N(QA, 3) + ' kJ$.', '$p = (' + N(QA, 3) + ')//(' + N(Qs, 3) + ') · 100 = <b>' + N(pct, 1) + '%</b>$.'] }
      ]
    };
  }

  reg({
    badge: TAG, id: 'calorimetru', short: 'Calorimetru: ardere → apă', title: 'Calorimetrul: căldura de ardere încălzește apa',
    blurb: 'O substanță arde sub apă într-un calorimetru: căldura de ardere (pe mol) încălzește și apa, și calorimetrul. Temperatura finală, masa arsă, calibrarea calorimetrului.',
    skill: '$Q = ν·|ΔH_c|$ · $C_{total} = C + m·c$ · $Q = C_{total}·ΔT$', originalLabel: 'Din test (cu pași)',
    intro: T.callout('key', '<b>Ține minte:</b> căldura degajată la ardere nu încălzește doar apa — o primește <b>și calorimetrul</b>. De aceea $C_{total} = C_{calorimetru} + m_{apă}·c_{apă}$, iar $Q = C_{total}·ΔT$. <b>Unități:</b> căldura specifică a apei este în <b>J</b>/(g·°C), iar căldura de ardere și capacitatea calorimetrului în <b>kJ</b> — transformă înainte de a aduna.'),
    original: calOriginal, make: makeLevels(calL1, calL2, calL3, [calH1, calH2]), maxLevel: 4
  });

  /* =====================================================
     15. Căldura de dizolvare: variația temperaturii soluției
     ===================================================== */
  var SOL = [
    { f: 'NaOH', H: -44.5 }, { f: 'KOH', H: -57.6 }, { f: 'CaCl2', H: -82.8 },
    { f: 'NH4NO3', H: 25.7 }, { f: 'KNO3', H: 34.9 }, { f: 'NH4Cl', H: 14.8 }
  ];
  SOL.forEach(function (x) { x.M = T.massOf(x.f); });
  var MSA = 98;   // M(H2SO4)
  function hTxt(H) { return '$ΔH_d = ' + (H > 0 ? '+' : '−') + N(Math.abs(H), 2) + ' kJ/mol$'; }
  function cTxt(c) { return '$c = ' + N(c, 2) + ' J/(g·K)$'; }
  var DIZ_METHOD = 'Căldura de dizolvare se dă <b>pe mol</b>: $Q = ν·|ΔH_d|$. Ea încălzește (dacă $ΔH_d < 0$) sau răcește (dacă $ΔH_d > 0$) <b>întreaga soluție</b>: $Q = m_{soluție}·c·|ΔT|$. Masa soluției finale se află din concentrația procentuală: $m_s = (m_d · 100)//(conc.)$, <b>nu</b> doar masa apei adăugate.';

  /* soluție concentrată de H2SO4 diluată: aceeași structură ca în test */
  function dizAcid(p) {
    var md = p.m0 * p.pur / 100, nu = md / MSA, ms = T.round(md / (p.cf / 100), 6), Q = nu * Math.abs(p.H), dT = Q * 1000 / (ms * p.c);
    return {
      tag: TAG,
      statement: '<p><b>' + N(p.m0, 0) + ' g</b> dintr-o soluție de ' + C('H2SO4') + ' de concentrație <b>' + N(p.pur, 0) + '%</b> se dizolvă în apă și formează o soluție de concentrație <b>' + N(p.cf, 2) + '%</b>. Căldura specifică a soluției rezultate este ' + cTxt(p.c) + ', iar căldura de dizolvare este ' + hTxt(p.H) + '.</p>' +
        qp('a', 'Calculați masa de ' + C('H2SO4') + ' dizolvată (în g).') + qp('b', 'Calculați cantitatea de ' + C('H2SO4') + ' dizolvată (în moli).') + qp('c', 'Calculați masa soluției finale (în g).') +
        qp('d', 'Calculați cantitatea de căldură degajată la dizolvare (în kJ).') + qp('e', 'Determinați variația temperaturii soluției.'),
      data: [mchip('H2SO4'), '$1 kJ = 1000 J$'], method: DIZ_METHOD,
      check: function () { return nr(ms * p.c * dT / 1000, Q) && nr(ms * p.cf / 100, md) && ms >= p.m0; },
      parts: [
        { id: 'a', ask: 'Masa de H₂SO₄ dizolvată', a: md, unit: 'g', dec: 2, tol: 0.012, steps: ['Soluția inițială are ' + N(p.pur, 0) + '% substanță dizolvată: $m_d = (' + N(p.pur, 0) + ' · ' + N(p.m0, 0) + ')//(100) = <b>' + N(md, 2) + ' g</b>$.'] },
        { id: 'b', ask: 'Cantitatea de H₂SO₄', a: nu, unit: 'mol', dec: 3, tol: 0.012, steps: ['$ν = (m_d)//(M) = (' + N(md, 2) + ')//(' + MSA + ') = <b>' + N(nu, 3) + ' mol</b>$.'] },
        { id: 'c', ask: 'Masa soluției finale', a: ms, unit: 'g', dec: 1, tol: 0.012, steps: ['În soluția finală substanța dizolvată rămâne aceeași, $' + N(md, 2) + ' g$, dar reprezintă ' + N(p.cf, 2) + '%: $' + N(p.cf, 2) + ' = (' + N(md, 2) + ')//(m_s) · 100$.', '$m_s = (' + N(md, 2) + ' · 100)//(' + N(p.cf, 2) + ') = <b>' + N(ms, 1) + ' g</b>$ (din care apă adăugată: $' + N(ms - p.m0, 1) + ' g$).'] },
        { id: 'd', ask: 'Căldura degajată', a: Q, unit: 'kJ', dec: 3, tol: 0.012, steps: ['$Q = ν · |ΔH_d| = ' + N(nu, 3) + ' · ' + N(Math.abs(p.H), 2) + ' = <b>' + N(Q, 3) + ' kJ</b>$.'] },
        { id: 'e', ask: 'Variația temperaturii soluției', a: dT, unit: 'K', dec: 2, tol: 0.012, steps: ['$Q = m_s·c·ΔT$ ⟹ $ΔT = (Q)//(m_s·c)$, cu $Q = ' + N(Q, 3) + ' kJ = ' + N(Q * 1000, 0) + ' J$.', '$ΔT = (' + N(Q * 1000, 0) + ')//(' + N(ms, 1) + ' · ' + N(p.c, 2) + ') = <b>' + N(dT, 2) + ' K</b>$ (soluția se încălzește: $ΔH_d < 0$, deci o variație de $1 K$ este egală cu una de $1 °C$).'] }
      ]
    };
  }
  function dizOriginal() { return dizAcid({ m0: 10, pur: 98, cf: 4.9, c: 4.18, H: -76.58 }); }
  function dizL1(R) {
    var p;
    do {
      p = { m0: R.pick([10, 20, 25, 40, 50]), pur: 98, cf: R.pick([4.9, 9.8, 14.7, 19.6]), c: R.pick([4.18, 4.15, 4.1, 4.0]), H: R.pick([-76.58, -74.58, -78.2, -72.4]) };
      var ms = p.m0 * 0.98 / (p.cf / 100), dT = p.m0 * 0.98 / MSA * Math.abs(p.H) * 1000 / (ms * p.c);
    } while (ms > 1500 || ms < 2 * p.m0 || dT > 45 || Math.abs(ms * 10 - Math.round(ms * 10)) > 1e-6);
    return dizAcid(p);
  }

  /* alte substanțe (solide), cu concentrația finală dată; poate fi și endotermă */
  function dizL2(R) {
    var s, n, cf, c, md, ms, Q, dT;
    do {
      s = R.pick(SOL); n = R.pick([0.1, 0.2, 0.25, 0.4, 0.5, 1]); cf = R.pick([5, 8, 10, 12, 15, 20, 25]); c = R.pick([4.18, 4.15, 4.1, 4.0]);
      md = n * s.M; ms = md * 100 / cf; Q = n * Math.abs(s.H); dT = Q * 1000 / (ms * c);
    } while (ms < 60 || ms > 900 || Math.abs(ms * 100 - Math.round(ms * 100)) > 1e-6 || dT < 2 || dT > 35);
    md = T.round(md, 3);
    var exo = s.H < 0, sdT = exo ? dT : -dT, nu = md / s.M, verb = exo ? 'degajată' : 'absorbită';
    return {
      tag: TAG,
      statement: '<p>Se dizolvă <b>' + N(md, 2) + ' g</b> de ' + C(s.f) + ' în apă și se obține o soluție de concentrație <b>' + N(cf, 0) + '%</b>. Căldura specifică a soluției este ' + cTxt(c) + ', iar căldura de dizolvare este ' + hTxt(s.H) + '.</p>' +
        qp('a', 'Calculați cantitatea de ' + C(s.f) + ' dizolvată (în moli).') + qp('b', 'Calculați masa soluției obținute (în g).') + qp('c', 'Calculați cantitatea de căldură ' + verb + ' la dizolvare (în kJ).') +
        qp('d', 'Determinați variația temperaturii soluției (cu semn).') + qp('e', 'Precizați cum se modifică temperatura soluției.'),
      data: [mchip(s.f), '$1 kJ = 1000 J$'], method: DIZ_METHOD + ' Semnul: $ΔH_d < 0$ ⟹ temperatura crește; $ΔH_d > 0$ ⟹ temperatura scade.',
      check: function () { return nr(ms, md * 100 / cf) && nr(ms * c * dT / 1000, Q) && (exo ? sdT > 0 : sdT < 0); },
      parts: [
        { id: 'a', ask: 'Cantitatea de substanță dizolvată', a: nu, unit: 'mol', dec: 3, tol: 0.012, steps: ['$ν = (m)//(M) = (' + N(md, 2) + ')//(' + N(s.M, 0) + ') = <b>' + N(nu, 3) + ' mol</b>$.'] },
        { id: 'b', ask: 'Masa soluției', a: ms, unit: 'g', dec: 2, tol: 0.012, steps: ['$m_s = (m_d · 100)//(conc.) = (' + N(md, 2) + ' · 100)//(' + N(cf, 0) + ') = <b>' + N(ms, 2) + ' g</b>$.'] },
        { id: 'c', ask: 'Căldura ' + verb, a: Q, unit: 'kJ', dec: 3, tol: 0.012, steps: ['$Q = ν·|ΔH_d| = ' + N(nu, 3) + ' · ' + N(Math.abs(s.H), 2) + ' = <b>' + N(Q, 3) + ' kJ</b>$ (' + (exo ? 'se degajă, $ΔH_d < 0$' : 'se absoarbe, $ΔH_d > 0$') + ').'] },
        { id: 'd', ask: 'Variația temperaturii ΔT', a: sdT, unit: 'K', dec: 2, tol: 0.012, steps: ['$|ΔT| = (Q)//(m_s·c) = (' + N(Q * 1000, 0) + ')//(' + N(ms, 2) + ' · ' + N(c, 2) + ') = ' + N(dT, 2) + ' K$.', exo ? 'Căldura se degajă ⟹ temperatura crește: $ΔT = <b>+' + N(dT, 2) + ' K</b>$.' : 'Căldura se absoarbe din soluție ⟹ temperatura scade: $ΔT = <b>−' + N(dT, 2) + ' K</b>$.'] },
        { id: 'e', type: 'mc', ask: 'Temperatura soluției:', opts: ['crește', 'scade', 'rămâne constantă', 'nu se poate stabili'], correct: exo ? 0 : 1, noShuffle: true, steps: ['$ΔH_d ' + (exo ? '< 0' : '> 0') + '$ ⟹ dizolvarea este ' + (exo ? '<b>exotermă</b>: temperatura crește' : '<b>endotermă</b>: temperatura scade') + '.'] }
      ]
    };
  }

  /* dificil: se dau masa de substanță și volumul de apă (ρ = 1 g/mL); concentrația se calculează */
  function dizL3(R) {
    var s, md, mw, t0, c, nu, ms, cf, Q, dT, tf;
    do {
      s = R.pick(SOL); md = R.pick([10, 20, 25, 40, 50]); mw = R.pick([100, 150, 200, 250, 400]); t0 = R.pick([18, 20, 22, 25]); c = R.pick([4.18, 4.1, 4.0, 3.9]);
      nu = md / s.M; ms = md + mw; Q = nu * Math.abs(s.H); dT = Q * 1000 / (ms * c); tf = t0 + (s.H < 0 ? dT : -dT);
    } while (dT < 2 || dT > 40 || tf < 3 || tf > 80);
    cf = md / ms * 100;
    var exo = s.H < 0, sdT = exo ? dT : -dT;
    return {
      tag: TAG,
      statement: '<p>Se dizolvă <b>' + N(md, 0) + ' g</b> de ' + C(s.f) + ' în <b>' + N(mw, 0) + ' mL</b> de apă ($ρ = 1 g/mL$) aflată la <b>' + N(t0, 0) + ' °C</b>. Căldura de dizolvare este ' + hTxt(s.H) + ', iar căldura specifică a soluției rezultate este ' + cTxt(c) + '. Se neglijează schimbul de căldură cu mediul.</p>' +
        qp('a', 'Calculați masa soluției obținute (în g).') + qp('b', 'Calculați concentrația procentuală a soluției.') + qp('c', 'Calculați cantitatea de ' + C(s.f) + ' dizolvată (în moli).') +
        qp('d', 'Determinați variația temperaturii soluției (cu semn).') + qp('e', 'Calculați temperatura finală a soluției.'),
      data: [mchip(s.f), '$ρ_{apă} = 1 g/mL$'], method: DIZ_METHOD + ' Aici soluția are masa $m_{apă} + m_d$ (apa de $' + N(mw, 0) + ' mL$ are $' + N(mw, 0) + ' g$).',
      check: function () { return nr(ms * c * dT / 1000, Q) && nr(cf * ms / 100, md) && tf > 0 && tf < 100; },
      parts: [
        { id: 'a', ask: 'Masa soluției', a: ms, unit: 'g', dec: 1, tol: 0.003, steps: ['$m_{apă} = V·ρ = ' + N(mw, 0) + ' · 1 = ' + N(mw, 0) + ' g$.', '$m_s = m_{apă} + m_d = ' + N(mw, 0) + ' + ' + N(md, 0) + ' = <b>' + N(ms, 1) + ' g</b>$.'] },
        { id: 'b', ask: 'Concentrația procentuală', a: cf, unit: '%', dec: 2, tol: 0.012, steps: ['$conc. = (m_d)//(m_s) · 100 = (' + N(md, 0) + ')//(' + N(ms, 0) + ') · 100 = <b>' + N(cf, 2) + '%</b>$.'] },
        { id: 'c', ask: 'Cantitatea de substanță dizolvată', a: nu, unit: 'mol', dec: 3, tol: 0.012, steps: ['$ν = (m)//(M) = (' + N(md, 0) + ')//(' + N(s.M, 0) + ') = <b>' + N(nu, 3) + ' mol</b>$.'] },
        { id: 'd', ask: 'Variația temperaturii ΔT', a: sdT, unit: 'K', dec: 2, tol: 0.012, steps: ['$Q = ν·|ΔH_d| = ' + N(nu, 3) + ' · ' + N(Math.abs(s.H), 2) + ' = ' + N(Q, 3) + ' kJ = ' + N(Q * 1000, 0) + ' J$.', '$|ΔT| = (Q)//(m_s·c) = (' + N(Q * 1000, 0) + ')//(' + N(ms, 0) + ' · ' + N(c, 2) + ') = ' + N(dT, 2) + ' K$ ⟹ ' + (exo ? 'dizolvare exotermă: $ΔT = <b>+' + N(dT, 2) + ' K</b>$.' : 'dizolvare endotermă: $ΔT = <b>−' + N(dT, 2) + ' K</b>$.')] },
        { id: 'e', ask: 'Temperatura finală a soluției', a: tf, unit: '°C', dec: 1, tol: 0.004, steps: ['$t_f = t_i + ΔT = ' + N(t0, 0) + (exo ? ' + ' : ' − ') + N(dT, 2) + ' = <b>' + N(tf, 1) + ' °C</b>$.'] }
      ]
    };
  }

  /* foarte greu (a): din variația de temperatură măsurată se află ΔH_d; apoi cantitate dublă de substanță */
  function dizH1(R) {
    var s, md, mw, t1, c, nu, ms, dTt, dT, Q, H, ms2, dT2, exo;
    do {
      s = R.pick(SOL); md = R.pick([10, 20, 25, 40, 50]); mw = R.pick([100, 150, 200, 250, 400]); t1 = R.pick([18, 20, 22, 25]); c = R.pick([4.18, 4.1, 4.0]);
      nu = md / s.M; ms = md + mw; dTt = nu * Math.abs(s.H) * 1000 / (ms * c); dT = T.round(dTt, 1);
      ms2 = 2 * md + mw;
    } while (dT < 2 || dT > 35 || t1 - (s.H < 0 ? 0 : dT) < 3);
    exo = s.H < 0; var t2 = T.round(exo ? t1 + dT : t1 - dT, 1), sdT = exo ? dT : -dT;
    Q = ms * c * dT / 1000; H = (exo ? -1 : 1) * Q / nu; dT2 = 2 * nu * Math.abs(H) * 1000 / (ms2 * c); var sdT2 = exo ? dT2 : -dT2;
    return {
      tag: TAG,
      statement: '<p>Într-un vas izolat se dizolvă <b>' + N(md, 0) + ' g</b> de ' + C(s.f) + ' în <b>' + N(mw, 0) + ' mL</b> de apă ($ρ = 1 g/mL$). Temperatura ' + (exo ? 'crește' : 'scade') + ' de la <b>' + N(t1, 1) + ' °C</b> la <b>' + N(t2, 1) + ' °C</b>. Căldura specifică a soluției este ' + cTxt(c) + '. Se neglijează schimbul de căldură cu mediul.</p>' +
        qp('a', 'Calculați masa soluției obținute (în g).') + qp('b', 'Calculați cantitatea de căldură ' + (exo ? 'degajată' : 'absorbită') + ' la dizolvare (în kJ).') + qp('c', 'Calculați cantitatea de ' + C(s.f) + ' dizolvată (în moli).') +
        qp('d', 'Determinați căldura de dizolvare $ΔH_d$ (în kJ/mol).') + qp('e', 'Se repetă experimentul cu <b>' + N(2 * md, 0) + ' g</b> de ' + C(s.f) + ' în aceeași cantitate de apă, la aceeași temperatură inițială. Determinați variația temperaturii soluției (cu semn).'),
      data: [mchip(s.f), '$ρ_{apă} = 1 g/mL$', '$ΔH_d$ nu depinde de cantitate (se dă pe mol)'],
      method: 'Mergi invers: $Q = m_s·c·|ΔT|$ ⟹ $ΔH_d = ±(Q)//(ν)$ (negativ dacă temperatura crește, pozitiv dacă scade). La e) $ΔH_d$ rămâne <b>aceeași</b> (e pe mol), dar $ν$ se dublează <b>și</b> masa soluției crește (apa e aceeași, substanța e dublă): $ΔT$ <b>nu</b> se dublează.',
      check: function () { return nr(ms * c * dT / 1000, nu * Math.abs(H)) && (exo ? H < 0 : H > 0) && nr(ms2 * c * dT2 / 1000, 2 * nu * Math.abs(H)); },
      parts: [
        { id: 'a', ask: 'Masa soluției', a: ms, unit: 'g', dec: 1, tol: 0.003, steps: ['$m_s = m_{apă} + m_d = ' + N(mw, 0) + ' + ' + N(md, 0) + ' = <b>' + N(ms, 1) + ' g</b>$.'] },
        { id: 'b', ask: 'Căldura ' + (exo ? 'degajată' : 'absorbită'), a: Q, unit: 'kJ', dec: 3, tol: 0.012, steps: ['$|ΔT| = |' + N(t2, 1) + ' − ' + N(t1, 1) + '| = ' + N(dT, 1) + ' K$.', '$Q = m_s·c·|ΔT| = ' + N(ms, 0) + ' · ' + N(c, 2) + ' · ' + N(dT, 1) + ' = ' + N(ms * c * dT, 1) + ' J = <b>' + N(Q, 3) + ' kJ</b>$.'] },
        { id: 'c', ask: 'Cantitatea de substanță dizolvată', a: nu, unit: 'mol', dec: 3, tol: 0.012, steps: ['$ν = (' + N(md, 0) + ')//(' + N(s.M, 0) + ') = <b>' + N(nu, 3) + ' mol</b>$.'] },
        { id: 'd', ask: 'Căldura de dizolvare ΔH_d', a: H, unit: 'kJ/mol', dec: 2, tol: 0.015, steps: ['Pe mol: $|ΔH_d| = (Q)//(ν) = (' + N(Q, 3) + ')//(' + N(nu, 3) + ') = ' + N(Math.abs(H), 2) + ' kJ/mol$.', exo ? 'Temperatura a crescut ⟹ căldură degajată ⟹ $ΔH_d = <b>−' + N(Math.abs(H), 2) + ' kJ/mol</b>$.' : 'Temperatura a scăzut ⟹ căldură absorbită ⟹ $ΔH_d = <b>+' + N(Math.abs(H), 2) + ' kJ/mol</b>$.'] },
        { id: 'e', ask: 'Variația temperaturii cu ' + N(2 * md, 0) + ' g de substanță', a: sdT2, unit: 'K', dec: 2, tol: 0.015, steps: ['$ν_2 = 2 · ' + N(nu, 3) + ' = ' + N(2 * nu, 3) + ' mol$ ⟹ $Q_2 = ν_2·|ΔH_d| = ' + N(2 * nu, 3) + ' · ' + N(Math.abs(H), 2) + ' = ' + N(2 * nu * Math.abs(H), 3) + ' kJ$.', 'Soluția are acum $m_{s,2} = ' + N(mw, 0) + ' + ' + N(2 * md, 0) + ' = ' + N(ms2, 0) + ' g$.', '$|ΔT_2| = (Q_2)//(m_{s,2}·c) = (' + N(2 * nu * Math.abs(H) * 1000, 0) + ')//(' + N(ms2, 0) + ' · ' + N(c, 2) + ') = ' + N(dT2, 2) + ' K$ ⟹ $ΔT_2 = <b>' + (exo ? '+' : '−') + N(dT2, 2) + ' K</b>$ (nu e dublul lui ' + N(dT, 1) + ' K, pentru că a crescut și masa soluției).'] }
      ]
    };
  }

  /* foarte greu (b): dizolvarea acidului concentrat într-un calorimetru cu capacitate calorică proprie */
  function dizH2(R) {
    var p, ms, Cs, Q, dT, md, nu;
    do {
      p = { m0: R.pick([10, 20, 25, 40, 50]), pur: 98, cf: R.pick([4.9, 9.8, 14.7, 19.6]), c: R.pick([4.18, 4.1, 4.0]), H: R.pick([-76.58, -74.58, -78.2]), Ccal: R.pick([0.5, 0.8, 1, 1.5, 2, 2.5]), t0: R.pick([18, 20, 22, 25]) };
      md = p.m0 * p.pur / 100; nu = md / MSA; ms = md / (p.cf / 100); Cs = ms * p.c / 1000 + p.Ccal; Q = nu * Math.abs(p.H); dT = Q / Cs;
    } while (ms > 1500 || ms < 2 * p.m0 || dT < 2 || dT > 40 || Math.abs(ms * 10 - Math.round(ms * 10)) > 1e-6);
    var Csol = ms * p.c / 1000, tf = p.t0 + dT;
    return {
      tag: TAG,
      statement: '<p>Într-un calorimetru cu capacitatea calorică $C = ' + N(p.Ccal, 2) + ' kJ/K$, aflat la <b>' + N(p.t0, 0) + ' °C</b>, se dizolvă <b>' + N(p.m0, 0) + ' g</b> dintr-o soluție de ' + C('H2SO4') + ' de concentrație <b>' + N(p.pur, 0) + '%</b> în apă, obținându-se o soluție de concentrație <b>' + N(p.cf, 2) + '%</b>. Căldura de dizolvare este ' + hTxt(p.H) + ', iar căldura specifică a soluției rezultate este ' + cTxt(p.c) + '. Căldura degajată o primesc soluția <b>și</b> calorimetrul.</p>' +
        qp('a', 'Calculați cantitatea de ' + C('H2SO4') + ' dizolvată (în moli).') + qp('b', 'Calculați cantitatea de căldură degajată la dizolvare (în kJ).') + qp('c', 'Calculați capacitatea calorică a soluției (în kJ/K).') +
        qp('d', 'Calculați capacitatea calorică a ansamblului calorimetru + soluție (în kJ/K).') + qp('e', 'Calculați temperatura finală a soluției.'),
      data: [mchip('H2SO4'), '$1 kJ = 1000 J$'],
      method: DIZ_METHOD + ' Aici căldura încălzește <b>soluția și calorimetrul</b>: $Q = (m_s·c + C)·ΔT$ (cu $m_s·c$ în kJ/K).',
      check: function () { return nr(Cs * dT, Q) && nr(Csol + p.Ccal, Cs) && nr(md * 100 / p.cf, ms) && tf < 100; },
      parts: [
        { id: 'a', ask: 'Cantitatea de H₂SO₄ dizolvată', a: nu, unit: 'mol', dec: 3, tol: 0.012, steps: ['$m_d = (' + N(p.pur, 0) + ' · ' + N(p.m0, 0) + ')//(100) = ' + N(md, 2) + ' g$ ⟹ $ν = (' + N(md, 2) + ')//(' + MSA + ') = <b>' + N(nu, 3) + ' mol</b>$.'] },
        { id: 'b', ask: 'Căldura degajată', a: Q, unit: 'kJ', dec: 3, tol: 0.012, steps: ['$Q = ν·|ΔH_d| = ' + N(nu, 3) + ' · ' + N(Math.abs(p.H), 2) + ' = <b>' + N(Q, 3) + ' kJ</b>$.'] },
        { id: 'c', ask: 'Capacitatea calorică a soluției', a: Csol, unit: 'kJ/K', dec: 3, tol: 0.012, steps: ['$m_s = (' + N(md, 2) + ' · 100)//(' + N(p.cf, 2) + ') = ' + N(ms, 1) + ' g$.', '$m_s·c = ' + N(ms, 1) + ' · ' + N(p.c, 2) + ' = ' + N(ms * p.c, 1) + ' J/K = <b>' + N(Csol, 3) + ' kJ/K</b>$.'] },
        { id: 'd', ask: 'Capacitatea calorică calorimetru + soluție', a: Cs, unit: 'kJ/K', dec: 3, tol: 0.012, steps: ['$C_{total} = C + m_s·c = ' + N(p.Ccal, 2) + ' + ' + N(Csol, 3) + ' = <b>' + N(Cs, 3) + ' kJ/K</b>$.'] },
        { id: 'e', ask: 'Temperatura finală a soluției', a: tf, unit: '°C', dec: 1, tol: 0.004, steps: ['$ΔT = (Q)//(C_{total}) = (' + N(Q, 3) + ')//(' + N(Cs, 3) + ') = ' + N(dT, 2) + ' K$.', '$t_f = ' + N(p.t0, 0) + ' + ' + N(dT, 2) + ' = <b>' + N(tf, 1) + ' °C</b>$.'] }
      ]
    };
  }

  reg({
    badge: TAG, id: 'dizolvare', short: 'Dizolvare: ΔH_d și temperatura', title: 'Căldura de dizolvare: variația temperaturii soluției',
    blurb: 'Substanța dizolvată degajă (sau absoarbe) căldură pe mol; căldura încălzește (sau răcește) întreaga soluție. Masa soluției din concentrație, ΔT, temperatura finală, ΔH_d din temperatura măsurată.',
    skill: '$Q = ν·|ΔH_d|$ · $m_s = (m_d·100)//(conc.)$ · $Q = m_s·c·|ΔT|$', originalLabel: 'Din test (cu pași)',
    intro: T.callout('key', '<b>Ține minte:</b> $ΔH_d$ se dă pe <b>mol</b> de substanță dizolvată, iar căldura $Q = ν·|ΔH_d|$ schimbă temperatura <b>întregii soluții</b>: $Q = m_s·c·|ΔT|$. Masa soluției finale se află din concentrație ($m_s = (m_d·100)//(conc.)$) — nu e doar masa apei. Dacă $ΔH_d < 0$, soluția se încălzește; dacă $ΔH_d > 0$, se răcește.'),
    original: dizOriginal, make: makeLevels(dizL1, dizL2, dizL3, [dizH1, dizH2]), maxLevel: 4
  });
})(typeof window !== 'undefined' ? window : globalThis);
