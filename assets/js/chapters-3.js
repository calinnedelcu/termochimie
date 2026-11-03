/* =========================================================
   chapters-3.js — lecțiile 9–12 (doar materia din caiet)
   ========================================================= */
(function (g) {
  'use strict';
  var T = g.T, K = T.callout, W = T.W, MQ = T.mq;

  /* ---------------------------------------------------------
     9. Principiul I la reacții chimice: Q_V, Q_P, entalpia
     --------------------------------------------------------- */
  T.chapters.push({
    id: 'entalpie',
    title: 'Principiul I la reacții chimice și entalpia',
    short: 'La volum constant $Q_V = ΔU$; la presiune constantă $Q_P = ΔH$',
    lead: 'Principiul I aplicat reacțiilor chimice: două cazuri (volum constant și presiune constantă) și apariția entalpiei.',
    sections: [
      {
        id: 'de-la', h: 'Principiul I al termodinamicii aplicat la reacții chimice',
        html: function () {
          return '<p>Poate fi exprimat simplu printr-o relație care corelează <b>3 mărimi termodinamice</b>:</p>' +
            '<div class="formula">$Q = ΔU + L$ &nbsp;&nbsp;⟹&nbsp;&nbsp; $Q = ΔU + pΔV$</div>' +
            K('tip', 'Lucrul mecanic al reacției se scrie $L = pΔV$. Rezultă două cazuri, după ce rămâne constant: <b>volumul</b> ($V = ct.$) sau <b>presiunea</b> ($p = ct.$).') +
            K('why', 'Gazul împinge un piston de arie $A$ cu forța $F = p·A$ pe o distanță $d$, deci $L = F·d = p·A·d$. Dar $A·d$ este chiar variația de volum, $ΔV$, așa că $L = pΔV$ (la presiune constantă).', 'De ce L = pΔV?') +
            K('why', 'O reacție are loc fie într-un vas rigid, închis (volumul nu se poate schimba: $V = ct.$), fie într-un vas deschis, la presiunea aerului (presiunea rămâne aceeași: $p = ct.$). De aceea apar aceste două cazuri.', 'De ce două cazuri?');
        }
      },
      {
        id: 'v', h: 'Cazul I: volum constant',
        html: function () {
          return '<p>$V = ct.$ (reacția are loc la volum constant) ⟹ $pΔV = 0$.</p>' +
            '<div class="formula">$Q_V = ΔU$</div>' +
            K('key', 'La <b>volum constant</b>, căldura de reacție este egală cu variația energiei interne: $Q_V = ΔU$ (expresia principiului I la $V = ct.$).');
        }
      },
      {
        id: 'p', h: 'Cazul II: presiune constantă — apare entalpia',
        html: function () {
          return '<p>$p = ct.$ Cum $p$ este constantă, $pΔV = Δ(pV)$ (iese în fața variației). Atunci:</p>' +
            '<div class="formula">$Q = ΔU + Δ(pV)$ &nbsp;&nbsp;⟹&nbsp;&nbsp; $Q_P = Δ(U + pV)$ &nbsp;(<b>entalpie</b>)</div>' +
            '<div class="formula">$Q_P = ΔH$</div>' +
            K('key', 'La <b>presiune constantă</b>, căldura de reacție este egală cu variația de entalpie: $Q_P = ΔH$ (expresia principiului I la $p = ct.$).') +
            W('firstLaw', { mode: 'compare' });
        }
      },
      {
        id: 'ent', h: 'Entalpia',
        html: function () {
          return K('key', '<b>Entalpia</b> este suma dintre energia internă și lucrul mecanic efectuat de sistem pentru a-și ocupa volumul propriu: $H = U + pV$.', 'Definiție') +
            K('why', 'Un sistem aflat sub presiunea $p$ a mediului trebuie să împingă mediul ca să-și facă loc: pentru volumul $V$ pe care îl ocupă, efectuează lucrul mecanic $pV$. Entalpia adună acest lucru la energia internă.', 'Ce înseamnă „pV”?') +
            '<ul><li>Entalpia <b>nu poate fi măsurată experimental</b>, deoarece $U$ nu poate fi măsurată experimental: se pot măsura doar <b>schimburile</b> de energie (căldura, lucrul mecanic), adică <b>variații</b> ($ΔU$), nu energia totală a sistemului.</li>' +
            '<li>$ΔH$ <b>se poate determina</b> experimental, <b>indirect</b>, prin calcularea <b>căldurii de reacție</b>.</li></ul>' +
            '<div class="formula">$Q_P = ΔH$ &nbsp;·&nbsp; căldura de reacție = variația de entalpie</div>' +
            MQ('Care relație exprimă corect principiul I la presiune constantă?', ['$Q_P = ΔH$', '$Q_P = ΔU$', '$Q_P = pΔV$', '$Q_P = ΔH − ΔU$'], 0,
              '$Q_P = ΔU + pΔV = Δ(U + pV) = ΔH$. La volum constant ar fi $Q_V = ΔU$.');
        }
      }
    ]
  });

  /* ---------------------------------------------------------
     10. Diagrame de entalpie și teoria complexului activat
     --------------------------------------------------------- */
  T.chapters.push({
    id: 'diagrame',
    title: 'Diagrame de entalpie și teoria complexului activat',
    short: 'Cum se citește un grafic de entalpie; $E_a$ și complexul activat',
    lead: 'Graficul entalpiei în funcție de coordonata de reacție (de la reactanți la produși), pentru reacții endoterme și exoterme, cu energia de activare și complexul activat.',
    tone: 'endo',
    sections: [
      {
        id: 'citire', h: 'Cum se citește o diagramă de entalpie',
        html: function () {
          var endo = T.svgs.energy({ HR: 22, HP: 58, HCA: 80 }), exo = T.svgs.energy({ HR: 62, HP: 24, HCA: 86 });
          return '<p>Pe axa verticală este <b>entalpia $H$</b>, pe cea orizontală <b>coordonata de reacție</b> ($R → P$).</p>' +
            '<div class="grid-2">' + T.fig(endo, '<b class="tag-endo">Reacție endotermă</b>: $H_P > H_R$ ⟹ $ΔH > 0$') + T.fig(exo, '<b class="tag-exo">Reacție exotermă</b>: $H_P < H_R$ ⟹ $ΔH < 0$') + '</div>' +
            '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Element</th><th>Ce este</th></tr></thead><tbody>' +
            '<tr><td>$H_R$</td><td>entalpia reactanților</td></tr>' +
            '<tr><td>$H_P$</td><td>entalpia produșilor</td></tr>' +
            '<tr><td>$H_{CA}^*$</td><td>entalpia complexului activat ($CA^*$, vârful curbei)</td></tr>' +
            '<tr><td>$E_a$</td><td>energia de activare: de la $H_R$ până la vârf, $E_a = H_{CA}^* − H_R$</td></tr>' +
            '<tr><td>$ΔH$</td><td>$ΔH = H_P − H_R$</td></tr></tbody></table></div>' +
            '<div class="grid-2"><div class="callout endo"><div class="ct">endotermă</div><div class="cb">$H_P > H_R$ ⟹ $ΔH > 0$</div></div><div class="callout exo"><div class="ct">exotermă</div><div class="cb">$H_P < H_R$ ⟹ $ΔH < 0$</div></div></div>' +
            K('why', 'Entalpia $H$ măsoară „conținutul de energie” al sistemului la presiune constantă ($ΔH = Q_P$, lecția 9). Dacă produșii au entalpia mai mică decât reactanții, sistemul cedează diferența mediului, ca <b>căldură</b>: reacție exotermă. Dacă au entalpia mai mare, sistemul trebuie să primească diferența din mediu: reacție endotermă.', 'De ce e exotermă o reacție când produșii sunt mai jos?') +
            K('tip', '<b>Complexul activat (CA*)</b> este starea trecătoare, de energie maximă, prin care trece sistemul între reactanți și produși: legăturile vechi sunt slăbite, iar cele noi abia încep să se formeze. Este foarte instabil și se descompune imediat în produșii reacției. De aceea reacția are nevoie de energie de activare chiar și când este exotermă: întâi se slăbesc legăturile vechi (lecția 8), abia apoi se formează cele noi.', 'Ce este complexul activat?') +
            W('energyDiagram');
        }
      },
      {
        id: 'ciocniri', h: 'Teoria ciocnirilor (teoria complexului activat, $CA^*$)',
        html: function () {
          return K('key', '<b>Energia de activare</b> = minimul necesar pentru ca reacția să aibă loc (<b>prag</b>).') +
            '<p>Reacțiile chimice se produc în urma <b>ciocnirilor eficiente</b> ale moleculelor. O ciocnire este <b>eficientă</b> dacă duce la <b>ruperea de legături</b>, iar pentru aceasta trebuie îndeplinite <b>două condiții</b>:</p>' +
            '<div class="callout key"><div class="ct">1 · condiția energetică</div><div class="cb">Moleculele dau ciocniri eficiente dacă ciocnirea lor are o valoare cel puțin egală cu un minim numit <b>„energie de prag”</b> sau <b>„energie de activare”</b> ($E_a$).</div></div>' +
            '<div class="callout key"><div class="ct">2 · condiția geometrică</div><div class="cb">Moleculele trebuie să se ciocnească cu o <b>orientare favorabilă</b> (cu „partea potrivită” una spre alta). Altfel, chiar dacă energia ciocnirii este suficientă, legăturile nu se rup și moleculele se despart neschimbate.</div></div>' +
            K('note', 'În caiet este scrisă doar prima condiție, deși anunță două. A doua, cea geometrică, este completată aici. Numai ciocnirile care le îndeplinesc pe amândouă formează complexul activat.', 'Completare') +
            W('reactionPath') +
            MQ('Două molecule se ciocnesc cu o energie mai mică decât $E_a$. Condiția energetică este îndeplinită?', ['Da', 'Nu: energia trebuie să fie cel puțin egală cu $E_a$', 'Depinde de $ΔH$', 'Nu se poate stabili'], 1,
              'Ciocnirea este eficientă (energetic) dacă energia ei este cel puțin egală cu energia de prag (de activare), $E_a$.');
        }
      },
      {
        id: 'exersare', h: 'Exersează cu diagrame',
        html: function () {
          return W('diagramQuiz') +
            MQ('Într-o diagramă, nivelul produșilor este mai sus decât nivelul reactanților. Ce știm?', ['Reacția e endotermă, $ΔH > 0$', 'Reacția e exotermă, $ΔH < 0$', 'Reacția are $E_a = 0$', 'Reacția este instantanee'], 0,
              '$ΔH = H_P − H_R > 0$ ⟹ endotermă.');
        }
      }
    ]
  });

  /* ---------------------------------------------------------
     11. Căldura de formare și stabilitatea substanțelor
     --------------------------------------------------------- */
  T.chapters.push({
    id: 'formare',
    title: 'Căldura de formare și stabilitatea substanțelor',
    short: '$ΔH_f$, stabilitate, $ΔH_r = ΣΔH_f(P) − ΣΔH_f(R)$',
    lead: 'Căldura de formare, legătura ei cu stabilitatea substanței și formula prin care se calculează căldura unei reacții.',
    sections: [
      {
        id: 'def', h: 'Căldura de formare',
        html: function () {
          return K('key', '<b>Căldura de formare</b> ($ΔH_f$) reprezintă cantitatea de căldură schimbată cu exteriorul pentru o reacție de <b>formare a unui mol de substanță din elemente</b> aflate în <b>stare standard</b>.', 'Definiție') +
            '<div class="eqn">[[C(s) + O2(g) -> CO2(g)]] &nbsp; $ΔH_f^{298}$ &nbsp;(J/mol)</div>' +
            '<div class="eqn">[[H2(g) + S(s) + 2O2(g) -> H2SO4]] &nbsp; $ΔH_f$</div>' +
            K('note', 'În caiet, la a doua ecuație $O_2$ este scris fără coeficient; pentru $H_2SO_4$ (4 atomi de oxigen) ecuația echilibrată are $2O_2$.', 'Corectură') +
            K('why',
              '<ul>' +
              '<li><b>De ce nu apare „+ Q”?</b> $ΔH_f$ este chiar căldura reacției, scrisă ca variație de entalpie ($Q_P = ΔH$, lecția 9) în loc de termenul „+ Q”, iar semnul se inversează. La prima ecuație se degajă 393,5 kJ (lecția 7); reacția e exotermă, deci $ΔH < 0$:' +
              '<div class="eqn" style="margin:8px 0">[[C(s) + O2(g) -> CO2(g) +&nbsp;393,5&nbsp;kJ]]</div>' +
              '<div class="eqn" style="margin:8px 0">[[C(s) + O2(g) -> CO2(g)]] &nbsp; $ΔH_f = −393,5$ kJ/mol</div>' +
              'Se scrie $ΔH_f$ și nu „+ Q” pentru că e valoarea unei <b>substanțe</b>, raportată la <b>1 mol</b> de compus format (de aceea „J/mol”): o iei din tabel sau din enunț și o folosești la calculul lui $ΔH_r$ (mai jos, la 11.3).</li>' +
              '<li><b>Ce înseamnă „298” și de ce nu e scris peste tot?</b> Căldura unei reacții depinde (puțin) de temperatura la care are loc, deci o valoare are sens doar împreună cu temperatura ei. Prin convenție, tabelele dau valorile la $T = 298 K = 25 °C$ (și $p = 1 atm$: condițiile standard din marginea caietului, lecția 8); indicele 298 din $ΔH_f^{298}$ arată exact temperatura asta.<br><b>Fără indice, $ΔH_f$ este aceeași mărime:</b> dacă nu se precizează altă temperatură, se subînțelege 298 K. Caietul are forma completă la definiție și forma scurtă la a doua ecuație și în formula lui $ΔH_r$. (În manuale vei vedea și „°” = stare standard: $ΔH°_{f,298}$.)</li>' +
              '<li><b>Când se scrie $ΔH_f$?</b> Doar la o reacție de <b>formare</b>: în dreapta <b>un singur compus, cu coeficientul 1</b> (1 mol), iar în stânga <b>doar elementele lui în starea standard</b>, adică forma lor stabilă la 25 °C și 1 atm: [[C(s)]], [[H2(g)]], [[O2(g)]], [[S(s)]]. De aceea la $H_2SO_4$ apare $2O_2$: ca să iasă exact 1 mol. Reacția [[CaCO3 -> CaO + CO2]] din caiet pornește dintr-un compus, deci are $ΔH$, nu $ΔH_f$.</li>' +
              '</ul>', 'De ce așa?') +
            K('key', '<b>$ΔH_f$ al elementelor = 0</b> (exemplu din caiet: [[O2]]). De ce: un element în starea standard nu se „formează” din altceva, deci nu schimbă nicio căldură; prin convenție, valoarea lui este 0.');
        }
      },
      {
        id: 'stab', h: 'Stabilitatea substanțelor',
        html: function () {
          return K('key', 'Cu cât căldura de formare este <b>mai mică</b> (sau mai negativă), cu atât substanța este <b>mai stabilă</b>.', 'Regulă') +
            '<p>Caietul adaugă: $ΔH < 0$ ⟹ reacție exotermă.</p>' +
            K('why', 'Cu cât $ΔH_f$ e mai negativă, cu atât mai multă energie s-a degajat la formarea substanței. Ca s-o descompui înapoi în elemente trebuie să-i dai exact aceeași energie (procese inverse, lecția 4): cu cât a degajat mai mult la formare, cu atât e mai greu de descompus, deci mai stabilă.', 'De ce e mai stabilă?') +
            MQ('Substanța A are $ΔH_f = −300$ kJ/mol, iar substanța B are $ΔH_f = −100$ kJ/mol. Care este mai stabilă?', ['A', 'B', 'Sunt la fel de stabile', 'Nu se poate stabili'], 0,
              'Cu cât $ΔH_f$ este mai mică (mai negativă), cu atât substanța e mai stabilă: −300 < −100 ⟹ A.');
        }
      },
      {
        id: 'calc', h: 'Căldura de reacție din căldurile de formare',
        html: function () {
          return '<p>Pentru o reacție $aA + bB → cC + dD$:</p>' +
            '<div class="formula">$ΔH_r = Σ ν_P·ΔH_f(produși) − Σ ν_R·ΔH_f(reactanți)$</div>' +
            '<p>Suma pentru <b>produși</b> ($C$, $D$) minus suma pentru <b>reactanți</b> ($A$, $B$), fiecare termen înmulțit cu <b>coeficientul</b> ($ν_P$, $ν_R$) substanței.</p>' +
            K('why', 'Ca să ajungi de la reactanți la produși poți merge prin elemente: întâi „desfaci” reactanții în elementele lor (inversul formării, deci cu semn schimbat: $−ΔH_f$), apoi formezi produșii din elemente ($+ΔH_f$). Căldura nu depinde de drum (legea lui Hess, lecția 12), de aceea se adună $ΔH_f$ ale produșilor și se scad cele ale reactanților. Elementele au $ΔH_f = 0$, deci nu schimbă nimic în sume.', 'De ce produși minus reactanți?') +
            K('ex', '<b>Problema 8 (ultima pagină din caiet) — arderea a 5 mol de metan:</b> [[CH4(g) + 2O2(g) -> CO2(g) + 2H2O(g)]]<div class="formula">$ΔH = [ΔH_f(CO_2) + 2·ΔH_f(H_2O)] − ΔH_f(CH_4)$</div>($ΔH_f(O_2) = 0$, element.) Apoi $|Q| = 5 · |ΔH|$ (în caiet scrie $|Q| = 5·ΔH$; $|Q|$ este modulul căldurii: $ΔH$ e negativ, dar căldura degajată se dă ca număr pozitiv).<br>Exemplu numeric (valorile $ΔH_f$ se dau în enunț): $ΔH_f(CO_2) = −393,5$; $ΔH_f(H_2O, g) = −241,8$; $ΔH_f(CH_4) = −74,8$ kJ/mol ⟹ $ΔH = [−393,5 + 2·(−241,8)] − (−74,8) = −802,3$ kJ; pentru 5 mol: $|Q| = 4011,5$ kJ.') +
            W('formationCalc') +
            K('warn', 'Atenție: (1) înmulțește fiecare $ΔH_f$ cu <b>coeficientul</b> din ecuație; (2) <b>produși − reactanți</b> (nu invers); (3) elementele au $ΔH_f = 0$.') +
            K('note', 'Alcanii au formula generală $C_nH_{2n+2}$: [[CH4]] ($n = 1$), [[C2H6]] ($n = 2$), [[C3H8]] ($n = 3$), [[C4H10]] ($n = 4$). Masa molară: $M = 12n + (2n + 2) = 14n + 2$ g/mol.' +
              '<div class="formula">$C_nH_{2n+2} + (3n+1)//(2) O_2 → n CO_2 + (n+1) H_2O$</div>' +
              'Pentru $n = 1$ obții chiar arderea metanului de mai sus. Fiindcă $ΔH_f(O_2) = 0$, coeficientul oxigenului nu intră în calcul: $ΔH = n·ΔH_f(CO_2) + (n+1)·ΔH_f(H_2O) − ΔH_f(alcan)$.' +
              '<br><b>Cum afli alcanul când nu-i cunoști formula:</b> din căldura degajată și cantitatea arsă obții $ΔH$ pentru 1 mol, îl pui în formula de mai sus și rezolvi ecuația în $n$ (trebuie să iasă număr întreg). Exemplu: $ΔH_f(alcan) = −84,7$ kJ/mol și $ΔH = −1427,7$ kJ/mol, apa rezultând ca vapori ⟹ $−1427,7 = n·(−393,5) + (n+1)·(−241,8) + 84,7$ ⟹ $635,3·n = 1270,6$ ⟹ $n = 2$, adică [[C2H6]] (etanul).', 'Completare — nu e în caiet: alcanii și arderea lor');
        }
      }
    ]
  });

  /* ---------------------------------------------------------
     12. Legea lui Hess
     --------------------------------------------------------- */
  T.chapters.push({
    id: 'hess',
    title: 'Legea lui Hess',
    short: 'Căldura de reacție nu depinde de drum; combinarea ecuațiilor',
    lead: 'Dacă nu poți afla direct căldura unei reacții, o calculezi din alte reacții ale căror călduri le cunoști.',
    sections: [
      {
        id: 'enunt', h: 'Enunțul legii',
        html: function () {
          return K('key', 'Căldura de reacție <b>nu depinde de stările intermediare</b> ale procesului, ci <b>doar de starea finală și de cea inițială</b>, dar poate fi calculată ținând cont de etapele intermediare ale procesului.', 'Legea lui Hess') +
            '<div class="formula">$ΔH = ΔH_1 + ΔH_2 + ΔH_3$</div>' +
            W('hessCycle') +
            K('tip', 'Gândește-te la <b>altitudine</b>: diferența dintre baza și vârful unui munte este aceeași, indiferent pe ce potecă urci. Contează doar de unde pleci și unde ajungi.') +
            K('why', 'Entalpia $H$ depinde doar de <b>starea</b> sistemului (ca altitudinea unui punct), nu de drumul pe care a ajuns acolo. Atunci $ΔH = H_{final} − H_{inițial}$ are aceeași valoare pe orice drum, oricâte etape intermediare ar fi.', 'De ce nu depinde de drum?') +
            K('imp', 'În marginea paginii, în caiet: „sinteză organică, reacții mai mici, etape posibil de măsurat experimental”. Adică legea e utilă când o reacție nu se poate măsura direct (de exemplu într-o sinteză organică): o împarți în reacții mai mici, ale căror $ΔH$ se pot măsura experimental, și le aduni.', 'Marcat în caiet');
        }
      },
      {
        id: 'reguli', h: 'Cum combini ecuațiile (ca în exercițiul din caiet)',
        html: function () {
          return '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Operația</th><th>Ce se întâmplă cu ecuația</th><th>Ce se întâmplă cu $ΔH$</th></tr></thead><tbody>' +
            '<tr><td><b>Inversare</b> (înmulțire cu −1)</td><td>reactanții și produșii își schimbă locul</td><td>își schimbă <b>semnul</b></td></tr>' +
            '<tr><td><b>Înmulțire cu $k$</b></td><td>toți coeficienții se înmulțesc cu $k$</td><td>se înmulțește cu $k$</td></tr>' +
            '<tr><td><b>Adunare</b></td><td>se adună ecuațiile; ce apare de ambele părți se simplifică</td><td>se <b>adună</b></td></tr></tbody></table></div>' +
            K('why', '<ul><li><b>Inversare:</b> procesul invers absoarbe exact căldura pe care o degaja cel direct (lecția 4), deci $ΔH$ își schimbă semnul.</li><li><b>Înmulțire cu $k$:</b> $ΔH$ se referă la cantitățile din ecuație (lecția 7), deci de $k$ ori mai multă substanță înseamnă de $k$ ori mai multă căldură.</li><li><b>Adunare:</b> legea lui Hess — $ΔH$ al drumului întreg este suma $ΔH$-urilor etapelor.</li></ul>', 'De ce se întâmplă așa cu ΔH?') +
            '<h3>Pașii (deduși din exercițiul din caiet)</h3><ol>' +
            '<li>Pentru fiecare substanță din reacția cerută, alege o ecuație dată în care apare.</li>' +
            '<li>Dacă e în <b>partea opusă</b> față de reacția cerută, <b>inversezi</b> ecuația.</li>' +
            '<li>Potrivești <b>coeficientul</b> înmulțind ecuația.</li>' +
            '<li>Aduni ecuațiile și simplifici; <b>rescrii reacția</b> la care ai ajuns și verifici că e cea cerută.</li>' +
            '<li>Faci aceleași operații cu valorile $ΔH$: de ex. $ΔH = ΔH_1 + 2ΔH_3 − ΔH_2$.</li>' +
            '<li>Semnul rezultatului: $ΔH > 0$ ⟹ endotermă; $ΔH < 0$ ⟹ exotermă.</li></ol>' +
            MQ('Pentru $A → B$ avem $ΔH = +80$ kJ. Cât este $ΔH$ pentru $B → A$?', ['−80 kJ', '+80 kJ', '0 kJ', '+160 kJ'], 0, 'Inversarea ecuației schimbă semnul lui $ΔH$: $ΔH(B → A) = −80$ kJ.');
        }
      },
      {
        id: 'exercitiu', h: 'Exercițiul din caiet (important)',
        html: function () {
          return K('imp', 'Exercițiul marcat „important” în caiet.', 'Marcat în caiet · ‼ important') +
            '<div class="prob-card" style="box-shadow:none;margin:12px 0">' +
            '<p>Se dau ecuațiile:</p>' +
            '<p>(1) [[CO(g) + 1/2 O2(g) -> CO2(g)]] &nbsp; $ΔH_1 = −283 kJ$</p>' +
            '<p>(2) [[CH3OH(l) + 3/2 O2(g) -> CO2(g) + 2H2O(l)]] &nbsp; $ΔH_2 = −726,5 kJ$</p>' +
            '<p>(3) [[H2(g) + 1/2 O2(g) -> H2O(l)]] &nbsp; $ΔH_3 = −285,8 kJ$</p>' +
            '<p><b>a)</b> Calculează $ΔH$ pentru reacția [[CO(g) + 2H2(g) -> CH3OH(l)]].</p><p><b>b)</b> Ce masă de metanol ($M = 32$ g/mol) se obține, în această reacție, când se degajă 1281 kJ?</p></div>' +
            T.details('Rezolvare pas cu pas',
              '<div class="step"><span class="sn">1</span><div class="sb-t"><b>CO</b> este în țintă la reactanți și în (1) tot la reactanți ⟹ (1) rămâne <b>așa cum e</b> (×1).</div></div>' +
              '<div class="step"><span class="sn">2</span><div class="sb-t"><b>CH₃OH</b> este în țintă la produși, dar în (2) la reactanți ⟹ <b>inversăm (2)</b>: înmulțim cu (−1).</div></div>' +
              '<div class="step"><span class="sn">3</span><div class="sb-t"><b>H₂</b>: în țintă sunt 2 mol la reactanți, în (3) este 1 mol la reactanți ⟹ <b>înmulțim (3) cu 2</b>.</div></div>' +
              '<div class="step"><span class="sn">4</span><div class="sb-t">Adunăm: $(1) + 2·(3) + (−1)·(2)$:<div class="eqn" style="text-align:left">[[CO + 1/2 O2 + 2H2 + O2 + CO2 + 2H2O -> CO2 + 2H2O + CH3OH + 3/2 O2]]</div>Simplificăm: $CO_2$, $2H_2O$ și $3/2 O_2$ apar pe ambele părți ⟹ rămâne <b>CO + 2H₂ → CH₃OH</b> ✓ (exact ținta).</div></div>' +
              '<div class="step"><span class="sn">5</span><div class="sb-t">$ΔH = ΔH_1 + 2ΔH_3 − ΔH_2 = −283 + 2·(−285,8) − (−726,5) = −283 − 571,6 + 726,5 = <b>−128,1 kJ</b>$. Fiind negativ, reacția este <b>exotermă</b>.</div></div>' +
              '<div class="step final"><span class="sn">6</span><div class="sb-t"><b>b)</b> Pentru 1 mol CH₃OH (32 g) se degajă 128,1 kJ. Pentru $x$ g se degajă 1281 kJ: $x = (32 · 1281)//(128,1) = <b>320 g</b>$.</div></div>', false) +
            W('hessCombiner');
        }
      }
    ]
  });
})(window);
