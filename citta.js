'use strict';
// «La città». Solo sui telefoni in verticale.
// La mappa è una mappa: una città di notte vista dall'alto, con sei quartieri (gli argomenti) e una strada
// maestra che li attraversa tutti. Lungo la strada, da una parte e dall'altra, ci sono i 31 luoghi (le voci),
// ognuno con il suo nome scritto e con la forma del suo stato. In cima c'è la città in piccolo: sei nomi che
// portano al quartiere. La mappa è più alta dello schermo e scorre con la pagina.
// Un gesto solo: tocchi un luogo. Il segnaposto con gli occhiali ci va lungo la strada, che si accende di
// giallo, e dal basso sale un foglio con il telefono che recita la scena. Sopra il foglio resta visibile
// la mappa con il segnaposto: «Mappa», il tasto Esc o un tocco lì sopra riportano dov'eri.
{
  const sezione = document.querySelector('.mappa'), rete = sezione.querySelector('.rete');
  const scene = globalThis.sceneMappa, argomenti = globalThis.argomentiMappa;
  const piccolo = matchMedia('(max-width: 639px) and (min-height: 481px)'), fermo = matchMedia('(prefers-reduced-motion: reduce)');
  const fa = (tag, classe = '', dentro = '') => { const e = document.createElement(tag); e.className = classe; e.innerHTML = dentro; if (tag === 'button') e.type = 'button'; return e; };
  const muto = e => { e.setAttribute('aria-hidden', 'true'); return e; };
  const STATI = { solo: 'Lavora da solo', accendi: 'Lo accendi tu', usi: 'Lo usi quando serve', domani: 'In arrivo' };
  const freccia = verso => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${verso < 0 ? 'M15 4l-8 8 8 8' : 'M9 4l8 8-8 8'}" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const N = argomenti.length, corpo = v => v.testo.replace(/\s*<b>[^<]*<\/b>\s*$/, '');
  const r1 = v => Math.round(v * 10) / 10;
  // I luoghi in fila, come si incontrano lungo la strada.
  const luoghi = argomenti.flatMap((a, i) => a.voci.map((v, k) => ({ i, k, v })));
  const T = luoghi.length;
  // Il monumento di ogni quartiere, disegnato a tratto in un quadrato di 24.
  const SEGNI = [
    '<path d="M6.5 3.5l3 .1 1.6 4-2 1.7a11 11 0 0 0 5.6 5.6l1.7-2 4 1.6.1 3c0 1.6-1.3 2.9-2.9 2.8C10.300 19.800 4.200 13.700 3.700 6.400 3.600 4.800 4.900 3.500 6.500 3.500z"/>',
    '<path d="M4 5h16v11h-9l-5 4v-4H4zM8 9h8M8 12h5"/>',
    '<path d="M17.5 6.500a7 7 0 1 0 0 11M4.500 10.500h8M4.500 13.500h8"/>',
    '<rect x="7" y="3" width="10" height="18" rx="2.2"/><path d="M10.500 17.800h3"/>',
    '<path d="M8.500 9.200a3.500 3.500 0 1 1 5.300 3c-1.100.7-1.800 1.300-1.800 2.600M12 18.300v.2"/>',
    '<path d="M4 7h16M4 12h16M4 17h16"/><circle cx="15" cy="7" r="2" fill="currentColor"/><circle cx="9" cy="12" r="2" fill="currentColor"/><circle cx="14" cy="17" r="2" fill="currentColor"/>',
  ];

  // ——— la mappa ———
  const mappa = fa('div', 'm4 m4-dorme');
  mappa.setAttribute('role', 'group'); mappa.setAttribute('aria-label', `La mappa delle funzioni: ${N} quartieri, ${T} luoghi`);
  const terra = muto(fa('div', 'm4-terra'));
  const mini = fa('div', 'm4-mini', '<svg class="m4-minivia" aria-hidden="true"></svg>');
  mini.setAttribute('role', 'navigation'); mini.setAttribute('aria-label', 'Tutta la mappa in piccolo: tocca un quartiere per andarci');
  const vai6 = argomenti.map((a, i) => { const b = fa('button', 'm4-vai', `<span>${a.nome}</span>`); b.setAttribute('aria-label', `Vai al quartiere ${a.nome}, ${a.voci.length} funzioni`); b.addEventListener('click', () => vaiAlQuartiere(i)); mini.append(b); return b; });
  const legenda = fa('ul', 'm4-legenda', Object.entries(STATI).map(([k, t]) => `<li><i class="m4-pin ${k}"></i>${t}</li>`).join(''));
  legenda.setAttribute('aria-label', 'Che cosa vogliono dire le forme dei luoghi');
  const invito = muto(fa('p', 'm4-invito', 'Tocca un nome: ti faccio vedere che cosa succede.'));
  const citta = fa('div', 'm4-citta');
  const titoli = argomenti.map((a, i) => { const h = fa('h3', 'm4-quartiere', `${a.nome} <span>${a.voci.length} funzioni</span>`); h.tabIndex = -1; return h; });
  const bottoni = luoghi.map((l, g) => {
    const b = fa('button', 'm4-luogo', `<i class="m4-pin ${l.v.stato}" aria-hidden="true"></i><span class="m4-nome">${l.v.nome}</span>`);
    b.setAttribute('aria-label', `${l.v.nome}. ${STATI[l.v.stato]}. Apri`);
    b.addEventListener('click', () => apri(g, true));
    if (!l.k) citta.append(titoli[l.i]);
    citta.append(b); return b;
  });
  const segna = muto(fa('div', 'm4-segna', '<i class="m4-eco"></i><svg viewBox="0 0 36 46"><path d="M18 44.500C18 44.500 3 28 3 17a15 15 0 0 1 30 0c0 11-15 27.500-15 27.500z" fill="#ffc02e" stroke="#17132e" stroke-width="2.500" stroke-linejoin="round"/><use href="#occhiali" x="7" y="9.500" width="22" height="11.700" color="#17132e"/></svg>'));
  mappa.append(terra, mini, legenda, invito, citta, segna);
  rete.prepend(mappa);
  const guida = fa('p', 'guida m4-guida', `${N === 6 ? 'Sei' : N} quartieri, ${T} funzioni: ognuna è un luogo. Scorri la mappa e scegli.`);
  sezione.querySelector('.intro').append(guida);
  sezione.classList.add('con-m4');

  // ——— il foglio del dettaglio: sale dal basso, sopra resta la mappa ———
  const spia = muto(fa('div', 'm4-spia'));
  const foglio = fa('div', 'm4-foglio');
  foglio.setAttribute('role', 'dialog'); foglio.setAttribute('aria-label', 'Il luogo che hai toccato');
  const testa = fa('div', 'm4-testa'), torna = fa('button', 'm4-torna', `${freccia(-1)}Mappa`), dove = fa('p', 'm4-dove');
  torna.setAttribute('aria-label', 'Torna alla mappa');
  testa.append(torna, dove);
  const bagliore = muto(fa('div', 'm4-bagliore')), telefono = muto(fa('div', 'tel m4-tel'));
  const scheda = fa('div', 'm4-scheda'), titolo = fa('h3', 'm4-titolo'), testo = fa('p', 'm4-testo'), stato = fa('p', 'm4-stato');
  titolo.tabIndex = -1; scheda.append(titolo, testo, stato);
  const metro = muto(fa('div', 'm4-scheda m4-metro', '<h3 class="m4-titolo"></h3><p class="m4-testo"></p><p class="m4-stato"></p>'));
  const barra = fa('div', 'm4-barra'), linea = muto(fa('div', 'm4-linea'));
  const prima = fa('button', 'm4-freccia m4-prima', freccia(-1)), dopo = fa('button', 'm4-freccia m4-dopo', freccia(1));
  barra.append(prima, linea, dopo);
  foglio.append(muto(fa('i', 'm4-presa')), testa, bagliore, telefono, scheda, metro, barra);
  foglio.inert = true;
  document.body.append(spia, foglio);

  let aperto = false, qui = 0, partenza = 0, scorri0 = 0, ancora = 0, guidato = 0, vista = false, orologio = 0;
  let m = { W: 0, L: [], via: () => 0, lung: () => 0 }, f = { capo: 66, spia: 92 };
  const curva = 'cubic-bezier(.2,.8,.2,1)';
  const px = (e, k, v) => e.style.setProperty(k, `${r1(v)}px`);
  const riempi = ([t, x, s], v) => { t.textContent = v.nome; x.innerHTML = corpo(v); s.className = `m4-stato ${v.stato}`; s.textContent = STATI[v.stato]; };
  // Una curva morbida che passa per tutti i punti dati.
  const liscia = p => p.map(([x, y], j) => { if (!j) return `M${r1(x)} ${r1(y)}`; const a = p[j - 2] || p[j - 1], b = p[j - 1], d = p[j + 1] || p[j]; return `C${r1(b[0] + (x - a[0]) / 6)} ${r1(b[1] + (y - a[1]) / 6)} ${r1(x - (d[0] - b[0]) / 6)} ${r1(y - (d[1] - b[1]) / 6)} ${r1(x)} ${r1(y)}`; }).join('');

  // ——— il disegno della città: tutto si calcola dalla larghezza e dall'altezza vera delle scritte ———
  const misura = () => {
    const W = mappa.clientWidth, mezzo = W / 2, B = Math.round(W * .25), ALTA = 64;
    mappa.classList.toggle('m4-stretta', W < 350); mappa.classList.toggle('m4-larga', W >= 440);

    // la città in piccolo: una strada di traverso con i sei quartieri, tre nomi sopra e tre sotto
    const Wm = W - 24, mx = j => Wm * (j + .5) / N, my = j => 63 + 4 * Math.sin(j * 2.1);
    for (const riga of [0, 1]) {
      const b = vai6.map((e, j) => ({ e, j })).filter(o => o.j % 2 === riga).map(o => ({ ...o, w: Math.max(48, o.e.offsetWidth) }));
      b.forEach((o, n) => { o.x = Math.max(mx(o.j) - o.w / 2, n ? b[n - 1].x + b[n - 1].w + 4 : 4); });
      for (let n = b.length - 1, lim = Wm - 4; n >= 0; n--) { b[n].x = Math.min(b[n].x, lim - b[n].w); lim = b[n].x - 4; }
      b.forEach(o => { o.e.style.left = `${Math.round(o.x)}px`; o.e.style.top = riga ? '79px' : '3px'; });
    }
    const pm = [[-12, 59], ...vai6.map((_, j) => [mx(j), my(j)]), [Wm + 12, 66]];
    mini.firstChild.setAttribute('viewBox', `0 0 ${Wm} 126`);
    mini.firstChild.innerHTML = `<path class="m4-mv-bordo" d="${liscia(pm)}"/><path class="m4-mv" d="${liscia(pm)}"/>` + vai6.map((_, j) => `<path class="m4-mv-ramo" d="M${r1(mx(j))} ${r1(my(j))}V${j % 2 ? 82 : 44}"/><circle class="m4-mv-nodo" data-j="${j}" cx="${r1(mx(j))}" cy="${r1(my(j))}" r="6.500"/>`).join('');
    legenda.style.top = `${14 + 126 + 10}px`;
    invito.style.top = `${14 + 126 + 10 + legenda.offsetHeight + 10}px`;
    const Y0 = 14 + 126 + 10 + legenda.offsetHeight + 10 + invito.offsetHeight + 16;

    // la strada maestra: scende serpeggiando e a ogni quartiere fa una grande ansa, dal lato opposto al nome
    const gobbe = [];
    const via = y => mezzo + 7 * Math.sin((y - Y0) / 27) + gobbe.reduce((s, g) => s + (y > g.y && y < g.y + ALTA ? g.d * B * Math.sin(Math.PI * (y - g.y) / ALTA) ** 2 : 0), 0);
    const L = [], confini = [], piazze = [];
    let y = Y0 + 10, fiume = 0, g = 0;
    argomenti.forEach((a, i) => {
      if (i === 3) { fiume = y + 16; y += 38; }
      confini.push(y - 6);
      const d = i % 2 ? -1 : 1, h = titoli[i];
      gobbe.push({ y, d });
      h.style.width = `${Math.round(mezzo - 30)}px`; h.style.left = d > 0 ? '14px' : `${Math.round(mezzo + 16)}px`; h.style.textAlign = d > 0 ? 'left' : 'right';
      h.style.top = `${Math.round(y + (ALTA - h.offsetHeight) / 2)}px`;
      h.dataset.y = Math.round(y);
      piazze.push({ x: d > 0 ? W - 36 : 36, y: y + ALTA / 2, i });
      y += ALTA + 2;
      const fine = { '-1': y, 1: y }; let ultimo = y - 18;
      a.voci.forEach((_, k) => {
        const b = bottoni[g], lato = k % 2 ? -d : d;                       // il primo luogo sta dalla parte dell'ansa
        // prima una larghezza prudente, poi quella vera: il bordo verso la strada si ferma dove la strada, in quel tratto,
        // arriva più vicina, così due bersagli non si toccano mai
        b.classList.toggle('m4-sx', lato < 0);
        b.style.minHeight = b.style.paddingLeft = b.style.paddingRight = '';
        const y1 = Math.max(ultimo + 23, fine[lato] + 27);
        b.style.width = `${Math.floor(lato < 0 ? via(y1) - 17 : W - 17 - via(y1))}px`;
        let yk = 0, su = 0, alto = 0;
        for (let giro = 0; giro < 2; giro++) {
          alto = Math.max(44, b.offsetHeight);
          yk = Math.max(ultimo + 23, fine[lato] + alto / 2); su = Math.round(yk - alto / 2);
          const x = via(yk); let orlo = x;
          for (let yy = su - 4; yy <= su + alto + 22; yy += 2) orlo = lato < 0 ? Math.min(orlo, via(yy)) : Math.max(orlo, via(yy));
          orlo = lato < 0 ? Math.floor(orlo - 2) : Math.ceil(orlo + 2);
          b.style.width = `${lato < 0 ? orlo - 6 : W - 6 - orlo}px`; b.style.left = `${lato < 0 ? 6 : orlo}px`; b.style.top = `${su}px`;
          b.style[lato < 0 ? 'paddingRight' : 'paddingLeft'] = `${Math.max(0, r1(lato * (x + lato * 12 - orlo) - 8))}px`;
        }
        b.style.minHeight = `${alto}px`;
        fine[lato] = su + Math.max(alto, b.offsetHeight) + 4; ultimo = yk;
        L.push({ x: via(yk), y: yk, lato });
        g++;
      });
      y = Math.max(fine[-1], fine[1]) + 4;
    });
    bottoni.forEach((b, j) => { const pin = b.firstChild; L[j].px = b.offsetLeft + pin.offsetLeft + pin.offsetWidth / 2; L[j].y = b.offsetTop + pin.offsetTop + pin.offsetHeight / 2; });
    const yFine = y + 26, H = Math.round(yFine + 40);
    mappa.style.height = `${H}px`;

    // la strada come spezzata fitta: serve anche per sapere quanta se n'è percorsa
    const punti = [], lunghi = [0];
    for (let yy = Y0; yy <= yFine; yy += 3) { const p = [via(yy), yy]; if (punti.length) lunghi.push(lunghi.at(-1) + Math.hypot(p[0] - punti.at(-1)[0], 3)); punti.push(p); }
    const lung = yy => { const t = Math.max(0, Math.min(punti.length - 1, (yy - Y0) / 3)), j = Math.floor(t); return lunghi[j] + ((lunghi[j + 1] ?? lunghi[j]) - lunghi[j]) * (t - j); };
    const strada = 'M' + punti.map(p => `${r1(p[0])} ${p[1]}`).join('L'), tutta = Math.ceil(lunghi.at(-1)) + 2;

    // i quartieri: fasce di terra dal bordo ondulato, ognuna con il suo reticolo di vie girato a modo suo
    const onda = (yb, i, x) => yb + 6 * Math.sin(x / 41 + i * 2.3) + (i % 2 ? 5 : -5) * (x / W - .5);
    const bordo = (yb, i, rov) => { const p = []; for (let x = -10; x <= W + 10; x += 20) p.push([x, onda(yb, i, x)]); if (rov) p.reverse(); return p; };
    const GIRI = [-17, 24, -31, 12, -24, 33], PASSI = [34, 28, 38, 30, 36, 27];
    const difese = argomenti.map((_, i) => `<pattern id="m4-vie${i}" width="${PASSI[i % 6]}" height="${Math.round(PASSI[i % 6] * 1.45)}" patternUnits="userSpaceOnUse" patternTransform="rotate(${GIRI[i % 6]} ${mezzo} ${confini[i]})"><path d="M0 0H${PASSI[i % 6]}M0 0V${PASSI[i % 6] * 2}" stroke="#fff" stroke-opacity=".085" stroke-width="1.500" fill="none"/><rect x="5" y="5" width="${PASSI[i % 6] - 10}" height="${Math.round(PASSI[i % 6] * .62)}" rx="2" fill="#fff" fill-opacity=".028"/></pattern>`).join('')
      + '<radialGradient id="m4-alone"><stop offset="0" stop-color="#5a3df0" stop-opacity=".62"/><stop offset="1" stop-color="#5a3df0" stop-opacity="0"/></radialGradient><radialGradient id="m4-sole"><stop offset="0" stop-color="#ffc02e" stop-opacity=".2"/><stop offset="1" stop-color="#ffc02e" stop-opacity="0"/></radialGradient>';
    const terre = argomenti.map((_, i) => {
      const su = confini[i], giu = i < N - 1 ? confini[i + 1] - (i === 2 ? 26 : 0) : H + 20;
      const forma = `M${bordo(su, i).map(p => p.map(r1).join(' ')).join('L')}L${bordo(giu, i + 1, true).map(p => p.map(r1).join(' ')).join('L')}Z`;
      return `<path d="${forma}" fill="${i % 2 ? '#2a1f78' : '#3a2aa6'}" fill-opacity="${i % 2 ? .5 : .34}"/><path d="${forma}" fill="url(#m4-vie${i})"/><circle cx="${i % 2 ? W * .1 : W * .92}" cy="${r1((su + Math.min(giu, H)) / 2 + 40)}" r="${Math.round(W * .62)}" fill="url(#m4-alone)"/>`
        + (i && i !== 3 ? `<path class="m4-confine" d="M${bordo(su, i).map(p => p.map(r1).join(' ')).join('L')}"/>` : '');
    }).join('');
    // qualche via secondaria che attraversa la città passando sotto la strada maestra
    const traverse = confini.map((c, i) => { const y1 = c + 150 + 40 * Math.sin(i * 3), k = i % 2 ? -1 : 1; return `<path class="m4-traversa" d="${liscia([[-10, y1 - 70 * k], [W * .3, y1 - 26 * k], [W * .62, y1 + 8 * k], [W + 10, y1 + 60 * k]])}"/>`; }).join('');
    // il fiume a metà città, con il ponte
    const acqua = []; for (let x = -20; x <= W + 20; x += 20) acqua.push([x, fiume + 8 * Math.sin(x / 47 + 1) + 9 * (x / W - .5)]);
    const ponteY = fiume + 8 * Math.sin(mezzo / 47 + 1), ponte = `M${r1(via(ponteY - 17))} ${r1(ponteY - 17)}L${r1(via(ponteY + 17))} ${r1(ponteY + 17)}`;
    const fiumeSvg = `<path class="m4-riva" d="${liscia(acqua)}"/><path class="m4-acqua" d="${liscia(acqua)}"/><path class="m4-flutto" d="${liscia(acqua.map(([x, yy]) => [x, yy - 3]))}"/><path class="m4-ponte" d="${ponte}"/>`;
    // le piazze con il monumento del quartiere, nell'ansa della strada
    const piazzeSvg = piazze.map(p => `<g transform="translate(${r1(p.x)} ${r1(p.y)})"><circle class="m4-piazza" r="23"/><g class="m4-segno" transform="translate(-13 -13) scale(1.083)">${SEGNI[p.i % 6]}</g></g>`).join('');
    // la bussola in fondo, e la piazza dove la strada finisce
    const bx = W - 46, by = yFine - 2;
    const fineSvg = `<g transform="translate(${bx} ${by})"><circle class="m4-bussola" r="19"/><path class="m4-ago" d="M0-14 5 0-5 0z"/><path class="m4-ago2" d="M0 14 5 0-5 0z"/></g><circle class="m4-rotonda" cx="${r1(via(yFine))}" cy="${yFine}" r="11"/><circle class="m4-rotonda" cx="${r1(via(Y0))}" cy="${Y0}" r="8"/>`;
    terra.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><defs>${difese}</defs>${terre}${traverse}${fiumeSvg}${piazzeSvg}`
      + `<path class="m4-ombra" d="${strada}"/><path class="m4-asfalto" d="${strada}"/><path class="m4-tratti" d="${strada}"/>`
      + `<circle class="m4-faro" r="${Math.round(W * .3)}" fill="url(#m4-sole)"/>`
      + `<path class="m4-scia" d="${strada}" stroke-dasharray="${tutta}" stroke-dashoffset="${tutta}"/><path class="m4-luce" d="${strada}" stroke-dasharray="${tutta}" stroke-dashoffset="${tutta}"/>${fineSvg}</svg>`;
    m = { W, H, L, via, lung, tutta, luci: [...terra.querySelectorAll('.m4-scia,.m4-luce')], faro: terra.querySelector('.m4-faro') };
    posa(qui, qui, false);
    misuraFoglio();
  };

  // ——— il foglio: telefono a sinistra, testo a destra, tutto dentro lo schermo ———
  const misuraFoglio = () => {
    const W = innerWidth, Hv = innerHeight, capo = document.querySelector('.testata')?.offsetHeight || 66, TESTA = 64, BARRA = 80;
    foglio.classList.toggle('m4-largo', W >= 440);
    let H = 0, tw = 0, alta = 0, sp = 0, sopra = false;
    const colonna = () => W - tw - 12 - 14 - 12, posto = () => H - TESTA - BARRA;
    const peggio = () => { metro.style.width = `${colonna()}px`; return Math.max(...luoghi.map(l => { riempi(metro.children, l.v); return metro.offsetHeight; })); };
    // prima con la mappa ben visibile sopra; se il testo più lungo non entra, il foglio sale di più
    for (const [s, c] of [[92, 0], [60, 0], [0, 0], [0, 1]]) {
      sp = s; sopra = !!c; H = Hv - (c ? 0 : capo) - s;
      foglio.classList.remove('m4-fitto');
      tw = Math.round(Math.min(212, W * .5, posto() / 1.95));
      for (;;) { alta = peggio(); if (alta <= posto() || tw <= 150) break; tw -= 6; }
      if (alta > posto()) { foglio.classList.add('m4-fitto'); alta = peggio(); }
      if (alta <= posto()) break;
    }
    const th = tw * 1.95, ty = TESTA + Math.max(0, Math.round((posto() - th) / 2));
    foglio.style.height = `${H}px`; foglio.classList.toggle('m4-sopra', sopra);
    spia.style.top = `${capo}px`; spia.style.height = `${sp}px`;
    [['--tw', tw], ['--ty', ty], ['--sy', Math.max(TESTA, Math.min(ty + 2, H - BARRA - alta))], ['--col', colonna()]].forEach(([k, v]) => px(foglio, k, v));
    telefono.style.width = `${tw}px`; telefono.style.height = `${th}px`; telefono.style.fontSize = `${tw / 18}px`;
    f = { capo, spia: sp, Hv, H };
    if (aperto) { riempi(scheda.children, luoghi[qui].v); porta(false); }
  };

  // ——— il segnaposto e la strada accesa ———
  const dove2 = g => `translate(${r1(m.L[g].px)}px,${r1(m.L[g].y)}px)`;
  const posa = (da, a, mosso) => {
    if (!m.L.length) return;
    const A = m.L[da], Z = m.L[a];
    segna.style.transform = dove2(a);
    m.luci.forEach(p => p.setAttribute('stroke-dashoffset', r1(m.tutta - m.lung(Z.y))));
    m.faro.setAttribute('transform', `translate(${r1(Z.px)} ${r1(Z.y)})`);
    bottoni.forEach((b, j) => b.classList.toggle('m4-qui', j === a));
    mini.querySelectorAll('.m4-mv-nodo').forEach(c => c.classList.toggle('m4-qui', +c.dataset.j === luoghi[a].i));
    vai6.forEach((b, j) => b.classList.toggle('m4-qui', j === luoghi[a].i));
    if (!mosso || fermo.matches || da === a) return;
    // cammina lungo la strada: dal luogo di prima alla strada, giù (o su) per le curve, fino al luogo nuovo
    const n = Math.max(2, Math.min(16, Math.round(Math.abs(Z.y - A.y) / 30))), passi = [dove2(da)];
    for (let j = 0; j <= n; j++) { const yy = A.y + (Z.y - A.y) * j / n; passi.push(`translate(${r1(m.via(yy))}px,${r1(yy)}px)`); }
    passi.push(dove2(a));
    segna.animate(passi.map(t => ({ transform: t })), { duration: 380 + Math.min(420, Math.abs(Z.y - A.y) * .7), easing: 'cubic-bezier(.4,0,.2,1)' });
  };

  // ——— lo scorrimento che accompagna: il luogo aperto resta visibile sopra il foglio ———
  const cima = () => mappa.getBoundingClientRect().top + scrollY;
  const scorri = (y, piano = true) => {
    const max = document.documentElement.scrollHeight - innerHeight;
    ancora = Math.max(0, Math.min(max, Math.round(y))); guidato = performance.now() + 1100;
    if (Math.abs(scrollY - ancora) > 1) scrollTo({ top: ancora, behavior: piano && !fermo.matches ? 'smooth' : 'instant' });
  };
  const porta = piano => scorri(cima() + m.L[qui].y - f.capo - (f.spia >= 60 ? f.spia * .64 : f.spia + 60), piano);
  const vaiAlQuartiere = i => { scorri(cima() + +titoli[i].dataset.y - f.capo - 12); titoli[i].focus({ preventScroll: true }); };

  // ——— il telefono recita la voce una volta, poi resta fermo sull'ultima scena ———
  const mostra = html => {
    telefono.innerHTML = html;
    const avviso = /class="schermo avviso/.test(html);
    telefono.classList.toggle('allarme', avviso && !fermo.matches);
    foglio.classList.toggle('m4-pericolo', avviso && !/class="schermo avviso giallo/.test(html));
  };
  const recita = i => {
    clearTimeout(orologio);
    const passi = scene[luoghi[qui].v.id] || [''];
    mostra(passi[i]);
    if (aperto && !document.hidden && !fermo.matches && i < passi.length - 1) orologio = setTimeout(recita, i ? 3600 : 1500, i + 1);
  };
  const parti = daCapo => { if (!aperto) return; const n = (scene[luoghi[qui].v.id] || ['']).length; recita(fermo.matches || !daCapo ? n - 1 : 0); };

  const vai = (g, verso = 0, piano = false) => {
    const da = qui, l = luoghi[g], a = argomenti[l.i], cambia = luoghi[da].i !== l.i;
    qui = g;
    riempi(scheda.children, l.v);
    dove.innerHTML = `${a.nome} <span>${l.k + 1} di ${a.voci.length}</span>`;
    linea.innerHTML = a.voci.map((v, k) => `<i class="m4-pin ${v.stato}${k < l.k ? ' m4-fatto' : ''}${k === l.k ? ' m4-ora' : ''}"></i>`).join('');
    const j = (g + 1) % T, p = (g - 1 + T) % T;
    prima.setAttribute('aria-label', `Luogo prima: ${luoghi[p].v.nome}`); dopo.setAttribute('aria-label', `Luogo dopo: ${luoghi[j].v.nome}`);
    posa(da, g, true); parti(true);
    if (fermo.matches || piano) return;
    scheda.animate([{ opacity: 0, transform: `translateX(${(verso || 1) * 14}px)` }, { opacity: 1, transform: 'none' }], { duration: 320, easing: curva });
    telefono.firstElementChild?.animate([{ opacity: .15, transform: `translateX(${verso * 16}%) scale(.97)` }, { opacity: 1, transform: 'none' }], { duration: 300, easing: curva });
    if (cambia) dove.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 420, easing: curva });
  };

  const apri = (g, fuoco = false) => {
    if (!m.L.length) return;
    partenza = g; scorri0 = scrollY;
    aperto = true;
    foglio.classList.add('m4-aperto'); spia.classList.add('m4-aperto'); mappa.classList.add('m4-sotto');
    mappa.inert = true; foglio.inert = false;
    scheda.setAttribute('aria-live', 'polite');
    vai(g, 0, true);
    porta(true);
    if (fuoco) titolo.focus({ preventScroll: true });
  };
  const chiudi = (riporta = true) => {
    if (!aperto) return;
    aperto = false;
    clearTimeout(orologio);
    scheda.removeAttribute('aria-live');
    foglio.classList.remove('m4-aperto', 'm4-pericolo'); spia.classList.remove('m4-aperto'); mappa.classList.remove('m4-sotto');
    foglio.inert = true; mappa.inert = false;
    // si torna dov'eri; se nel frattempo hai camminato, la mappa resta sul luogo dove sei arrivato
    if (riporta) {
      const yq = cima() + m.L[qui].y, visto = qui === partenza && yq - scorri0 > f.capo + 40 && yq - scorri0 < f.Hv - 60;
      scorri(visto ? scorri0 : yq - f.Hv * .45);
    }
    if (riporta || foglio.contains(document.activeElement)) bottoni[qui].focus({ preventScroll: true });
  };
  // Avanti e indietro lungo la strada: finito un quartiere si entra nel vicino, dopo l'ultimo luogo si ricomincia.
  const passo = verso => { if (!aperto) return; vai((qui + verso + T) % T, verso); porta(true); };
  prima.addEventListener('click', () => passo(-1));
  dopo.addEventListener('click', () => passo(1));
  torna.addEventListener('click', () => chiudi());
  spia.addEventListener('click', () => chiudi());
  foglio.addEventListener('keydown', e => {
    if (!aperto || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'Tab') {                                                   // il fuoco gira dentro il foglio finché è aperto
      const giro = [torna, prima, dopo], ora = giro.indexOf(document.activeElement);
      if (e.shiftKey && ora <= 0) { e.preventDefault(); dopo.focus(); } else if (!e.shiftKey && ora === 2) { e.preventDefault(); torna.focus(); }
      return;
    }
    const mossa = { ArrowRight: () => passo(1), ArrowLeft: () => passo(-1), Escape: () => chiudi() }[e.key];
    if (mossa) { e.preventDefault(); mossa(); }
  });

  // Sul foglio il dito di lato cambia luogo; in verticale scorre sempre la pagina, e se la porti via il foglio si chiude.
  let dito = null;
  foglio.addEventListener('pointerdown', e => { dito = e.button || e.target.closest('button') ? null : { x: e.clientX, y: e.clientY }; });
  foglio.addEventListener('pointerup', e => {
    const d = dito; dito = null; if (!d) return;
    const dx = e.clientX - d.x, dy = e.clientY - d.y;
    if (Math.abs(dx) > 44 && Math.abs(dx) > 1.6 * Math.abs(dy)) passo(dx < 0 ? 1 : -1);
  });
  foglio.addEventListener('pointercancel', () => { dito = null; });
  addEventListener('scroll', () => { if (aperto && performance.now() > guidato && Math.abs(scrollY - ancora) > 150) chiudi(false); }, { passive: true });
  addEventListener('scrollend', () => { if (aperto && guidato) { guidato = 0; ancora = scrollY; } });

  // Fuori vista si ferma tutto, e il foglio non resta aperto su un'altra parte della pagina.
  new IntersectionObserver(e => {
    vista = e.at(-1).isIntersecting && !document.hidden;
    mappa.classList.toggle('m4-dorme', !vista);
    if (!e.at(-1).isIntersecting && aperto && performance.now() > guidato) chiudi(false);
  }).observe(mappa);
  document.addEventListener('visibilitychange', () => { if (document.hidden) { clearTimeout(orologio); mappa.classList.add('m4-dorme'); } else { mappa.classList.toggle('m4-dorme', !vista); parti(false); } });
  fermo.addEventListener('change', () => parti(false));

  let w = 0, h = 0;
  const rifai = () => {
    if (!piccolo.matches) { chiudi(false); return; }
    if (!mappa.clientWidth) return;
    if (mappa.clientWidth !== w) { w = mappa.clientWidth; h = innerHeight; misura(); } else if (innerHeight !== h) { h = innerHeight; misuraFoglio(); }
  };
  new ResizeObserver(rifai).observe(rete);
  addEventListener('resize', rifai);
  piccolo.addEventListener('change', rifai);
  document.fonts?.ready.then(() => { w = 0; rifai(); });
  rifai();
}
