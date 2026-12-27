'use strict';
// «La città distesa». Solo schermi a tocco in orizzontale (Fold aperto, tablet).
// È la città del telefono aperta come una carta stradale: due pagine con il fiume in mezzo e, in alto, il ponte
// da cui partono due strade, una per pagina. A sinistra i primi quartieri, a destra gli altri: 31 luoghi con il
// nome scritto e la forma del loro stato, tutti in una schermata.
// Un gesto solo: tocchi un nome. Il segnaposto con gli occhiali ci va lungo la strada, che si accende dal ponte
// fin lì, e sulla pagina di fronte si posa il telefono che recita la scena, con titolo, testo, stato e frecce.
// La pagina del luogo resta tutta visibile e si può toccare un altro nome. «Mappa» o Esc tolgono il telefono.
{
  const sezione = document.querySelector('.mappa'), rete = sezione.querySelector('.rete'), radice = document.documentElement;
  const scene = globalThis.sceneMappa, argomenti = globalThis.argomentiMappa;
  const finestra = matchMedia('(any-pointer: coarse) and (orientation: landscape) and (min-width: 760px) and (max-width: 1080px) and (min-height: 481px)');
  const fermo = matchMedia('(prefers-reduced-motion: reduce)');
  const mia = () => finestra.matches && navigator.maxTouchPoints > 0;
  const fa = (tag, classe = '', dentro = '') => { const e = document.createElement(tag); e.className = classe; e.innerHTML = dentro; if (tag === 'button') e.type = 'button'; return e; };
  const muto = e => { e.setAttribute('aria-hidden', 'true'); return e; };
  const STATI = { solo: 'Lavora da solo', accendi: 'Lo accendi tu', usi: 'Lo usi quando serve', domani: 'In arrivo' };
  const freccia = verso => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${verso < 0 ? 'M15 4l-8 8 8 8' : 'M9 4l8 8-8 8'}" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const N = argomenti.length, corpo = v => v.testo.replace(/\s*<b>[^<]*<\/b>\s*$/, '');
  const r1 = v => Math.round(v * 10) / 10;
  const luoghi = argomenti.flatMap((a, i) => a.voci.map((v, k) => ({ i, k, v })));
  const T = luoghi.length;
  // Le due pagine: si taglia dove le due metà hanno quasi lo stesso numero di luoghi.
  let taglio = 1, meglio = 1e9;
  for (let i = 1, s = 0; i < N; i++) { s += argomenti[i - 1].voci.length; if (Math.abs(T - 2 * s) < meglio) { meglio = Math.abs(T - 2 * s); taglio = i; } }
  const pagDi = i => i < taglio ? 0 : 1;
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
  const mappa = fa('div', 'ds ds-dorme');
  mappa.setAttribute('role', 'group'); mappa.setAttribute('aria-label', `La mappa delle funzioni: ${N} quartieri, ${T} luoghi`);
  const terra = muto(fa('div', 'ds-terra'));
  const nota = fa('div', 'ds-nota', `<p class="ds-invito" aria-hidden="true">Tocca un nome: ti faccio vedere che cosa succede.</p><ul class="ds-legenda" aria-label="Che cosa vogliono dire le forme dei luoghi">${Object.entries(STATI).map(([k, t]) => `<li><i class="ds-pin ${k}"></i>${t}</li>`).join('')}</ul>`);
  const pagine = [0, 1].map(p => { const e = fa('div', 'ds-pagina'); e.setAttribute('role', 'group'); e.setAttribute('aria-label', (p ? 'Pagina di destra: ' : 'Pagina di sinistra: ') + argomenti.filter((_, i) => pagDi(i) === p).map(a => a.nome).join(', ')); return e; });
  const titoli = argomenti.map(a => fa('h3', 'ds-quartiere', `<b>${a.nome}</b> <span>${a.voci.length} funzioni</span>`));
  const bottoni = luoghi.map((l, g) => {
    const b = fa('button', 'ds-luogo', `<i class="ds-pin ${l.v.stato}" aria-hidden="true"></i><span class="ds-nome">${l.v.nome}</span>`);
    b.setAttribute('aria-label', `${l.v.nome}. ${STATI[l.v.stato]}. Apri`);
    b.addEventListener('click', () => apri(g, true));
    if (!l.k) pagine[pagDi(l.i)].append(titoli[l.i]);
    pagine[pagDi(l.i)].append(b); return b;
  });
  // in ogni pagina, le cose in fila lungo la strada: il nome del quartiere e poi i suoi luoghi
  const file = [0, 1].map(p => luoghi.flatMap((l, g) => pagDi(l.i) !== p ? [] : [...(l.k ? [] : [{ el: titoli[l.i], i: l.i }]), { el: bottoni[g], g }]));
  const segna = muto(fa('div', 'ds-segna', '<i class="ds-eco"></i><svg viewBox="0 0 36 46"><path d="M18 44.500C18 44.500 3 28 3 17a15 15 0 0 1 30 0c0 11-15 27.500-15 27.500z" fill="#ffc02e" stroke="#17132e" stroke-width="2.500" stroke-linejoin="round"/><use href="#occhiali" x="7" y="9.500" width="22" height="11.700" color="#17132e"/></svg>'));

  // ——— il foglio con il telefono: si posa sulla pagina di fronte al luogo toccato ———
  const ala = fa('div', 'ds-ala'), foglio = fa('div', 'ds-foglio');
  foglio.setAttribute('role', 'region'); foglio.setAttribute('aria-label', 'Il luogo che hai toccato');
  const testa = fa('div', 'ds-testa'), torna = fa('button', 'ds-torna', freccia(-1) + 'Mappa'), dove = fa('p', 'ds-dove');
  torna.setAttribute('aria-label', 'Togli il telefono e torna a vedere tutta la mappa');
  testa.append(torna, dove);
  const bagliore = muto(fa('div', 'ds-bagliore')), telefono = muto(fa('div', 'tel ds-tel'));
  const scheda = fa('div', 'ds-scheda'), titolo = fa('h3', 'ds-titolo'), testo = fa('p', 'ds-testo'), stato = fa('p', 'ds-stato');
  titolo.tabIndex = -1; scheda.append(titolo, testo, stato);
  const metro = muto(fa('div', 'ds-scheda ds-metro', '<h3 class="ds-titolo"></h3><p class="ds-testo"></p><p class="ds-stato"></p>'));
  const barra = fa('div', 'ds-barra'), linea = muto(fa('div', 'ds-linea'));
  const prima = fa('button', 'ds-freccia ds-prima', freccia(-1)), dopo = fa('button', 'ds-freccia ds-dopo', freccia(1));
  barra.append(prima, linea, dopo);
  foglio.append(testa, bagliore, telefono, scheda, metro, barra);
  foglio.inert = true; ala.append(foglio);
  mappa.append(terra, nota, ...pagine, segna, ala);
  rete.prepend(mappa);
  const guida = fa('p', 'guida ds-guida', `${N === 6 ? 'Sei' : N} quartieri, ${T} funzioni: ognuna è un luogo. <b>Tocca un nome e guarda il telefono.</b>`);
  sezione.querySelector('.intro').append(guida);

  let aperto = false, qui = 0, lato = -1, vista = false, orologio = 0, capo = 66;
  let m = { L: [], strade: [] };
  const curva = 'cubic-bezier(.2,.8,.2,1)';
  const px = (e, k, v) => e.style.setProperty(k, `${r1(v)}px`);
  const riempi = ([t, x, s], v) => { t.textContent = v.nome; x.innerHTML = corpo(v); s.className = `ds-stato ${v.stato}`; s.textContent = STATI[v.stato]; };
  const liscia = p => p.map(([x, y], j) => { if (!j) return `M${r1(x)} ${r1(y)}`; const a = p[j - 2] || p[j - 1], b = p[j - 1], d = p[j + 1] || p[j]; return `C${r1(b[0] + (x - a[0]) / 6)} ${r1(b[1] + (y - a[1]) / 6)} ${r1(x - (d[0] - b[0]) / 6)} ${r1(y - (d[1] - b[1]) / 6)} ${r1(x)} ${r1(y)}`; }).join('');
  const spezzata = p => 'M' + p.map(q => `${r1(q[0])} ${r1(q[1])}`).join('L');

  // ——— il disegno: tutto si calcola dalla larghezza, dall'altezza dello schermo e dall'altezza vera delle scritte ———
  const misura = () => {
    const W = mappa.clientWidth, Hv = innerHeight;
    capo = document.querySelector('.testata')?.offsetHeight || 66;
    const posto = Math.max(360, Hv - capo - 6), F = 30, Wp = Math.floor((W - F) / 2), A = Math.min(13, Wp * .022), YB = 22, R = 18, mezzo = W / 2;
    mappa.classList.toggle('ds-media', Wp >= 500); mappa.classList.toggle('ds-grande', Wp >= 590);
    const cx = p => (p ? W - Wp / 2 : Wp / 2), via = (p, y) => cx(p) + A * Math.sin(y / 58 + (p ? 2.2 : .4));

    // prima le altezze, con la larghezza più prudente: poi i conti si fanno senza toccare la pagina
    const stretto = Math.floor(Wp / 2 - A - 2 - 6), tutti = file.flat();
    const prepara = () => tutti.forEach(o => { const s = o.el.style; s.minHeight = s.paddingLeft = s.paddingRight = ''; s.left = '0'; s.top = '0'; s.width = `${stretto - (o.el.tagName === 'H3' ? 24 : 0)}px`; });
    tutti.forEach(o => { o.forza = 0; });
    nota.style.width = `${Wp - 20}px`;
    let hn = 0;
    const altezze = () => { tutti.forEach(o => { o.h = Math.max(o.g === undefined ? 30 : 44, o.forza, Math.ceil(o.el.getBoundingClientRect().height)); }); hn = Math.ceil(nota.getBoundingClientRect().height); };
    const disponi = (p, g) => {
      const e = Math.round(g * 1.3) + 2, fuori = p ? 1 : -1, fine = { [fuori]: 8, [-fuori]: YB + 14 }, pos = [];
      let ultimo = -1e9, l = fuori, nuovo = false;
      for (const o of file[p]) {
        const capoq = o.g === undefined;
        const su = Math.max(fine[l] + (pos.length && (capoq || nuovo) ? e : 0), ultimo + (44 + g) / 2 - o.h / 2);
        pos.push({ o, l, su, y: su + o.h / 2 });
        fine[l] = su + o.h + g; ultimo = su + o.h / 2; nuovo = capoq; l = -l;
      }
      const fondo = Math.max(fine[1], fine[-1]) - g;
      return { pos, g, e, fondo, serve: p ? fondo + 22 : fondo + 12 + hn + 8 };
    };
    // dal passo più arioso al più fitto, pagina per pagina: il primo che sta in una schermata. Se è stretta, prima
    // spariscono i conteggi sotto i nomi dei quartieri, poi l'invito nella legenda; se ancora non basta, la mappa
    // diventa più alta dello schermo e scorre con la pagina.
    const scegli = () => {
      let dd = null;
      prepara();
      for (const [conta, invito, minimo] of [[1, 1, 6], [0, 1, 2], [0, 0, 1]]) {
        mappa.classList.toggle('ds-stretta', !conta); nota.classList.toggle('ds-corta', !invito);
        altezze();
        dd = [0, 1].map(p => { for (let g = 18; g >= minimo; g--) { const x = disponi(p, g); if (x.serve <= posto) return x; } return null; });
        if (dd[0] && dd[1]) break;
        dd = null;
      }
      dd ||= [disponi(0, 1), disponi(1, 1)];
      return dd;
    };
    let dd = null, H = 0;
    const alta = () => Math.round(Math.max(Math.min(posto, Math.max(dd[0].serve, dd[1].serve, 500) + 10), dd[0].serve, dd[1].serve));

    // i posti veri: il bordo verso la strada si ferma dove la strada, in quel tratto, arriva più vicina
    const L = [];
    let piazze = [], confini = [[], []];
    const applica = () => {
      piazze = []; confini = [[], []];
      [0, 1].forEach(p => {
        const sx = p ? W - Wp : 0, dx = sx + Wp, pos = dd[p].pos;
        pos.forEach((q, n) => {
          const { o, l, su } = q, s = o.el.style, x = via(p, q.y), capoq = o.g === undefined;
          let orlo = x; for (let yy = Math.max(su - 4, YB + R); yy <= su + o.h + 4; yy += 2) orlo = l < 0 ? Math.min(orlo, via(p, yy)) : Math.max(orlo, via(p, yy));
          orlo = l < 0 ? Math.floor(orlo - 2) : Math.ceil(orlo + 2);
          s.left = `${l < 0 ? sx + 6 : orlo}px`; s.width = `${l < 0 ? orlo - sx - 6 : dx - 6 - orlo}px`; s.top = `${Math.round(su)}px`; s.minHeight = `${o.h}px`;
          s[l < 0 ? 'paddingRight' : 'paddingLeft'] = `${Math.max(0, r1(l * (x - orlo) + (capoq ? (Wp >= 500 ? 31 : 25) : 7)))}px`;
          o.el.classList.toggle('ds-sx', l < 0);
          if (capoq) {
            piazze.push({ x, y: q.y, i: o.i });
            if (n) { const altro = pos[n - 1], poi = pos[n + 1]; confini[p].push({ l, e: dd[p].e, a: su - dd[p].e / 2, b: poi ? (altro.su + altro.o.h + poi.su) / 2 : su, i: o.i }); }
          }
        });
      });
    };
    // se una scritta, al suo posto vero, va a capo una volta in più, si rifanno i conti con la sua altezza vera
    for (let giro = 0; giro < 4; giro++) {
      dd = scegli(); H = alta();
      mappa.style.height = `${H}px`;
      nota.style.left = '10px'; nota.style.top = `${Math.round(Math.max(dd[0].fondo + 12, H - hn - 10))}px`;
      applica();
      const cresciuti = tutti.filter(o => { const h = Math.ceil(o.el.getBoundingClientRect().height - .2); if (h > o.h) { o.forza = h; return true; } return false; });
      if (!cresciuti.length) break;
    }

    // le due strade: dal ponte in mezzo al fiume, una curva, e giù per la pagina
    const strade = [0, 1].map(p => {
      const fuori = p ? 1 : -1, pos = dd[p].pos, fineY = Math.min(H - 12, pos.at(-1).y + 26), xv = via(p, YB + R), punti = [[mezzo, YB]];
      for (let x = mezzo + fuori * 12; fuori * (xv - fuori * R - x) > 0; x += fuori * 12) punti.push([x, YB]);
      for (let a = 0; a <= 90; a += 10) punti.push([xv - fuori * R * (1 - Math.sin(a * Math.PI / 180)), YB + R * (1 - Math.cos(a * Math.PI / 180))]);
      const n0 = punti.length - 1;
      for (let yy = YB + R + 3; yy <= fineY; yy += 3) punti.push([via(p, yy), yy]);
      const lunghi = [0]; for (let j = 1; j < punti.length; j++) lunghi.push(lunghi[j - 1] + Math.hypot(punti[j][0] - punti[j - 1][0], punti[j][1] - punti[j - 1][1]));
      const lung = yy => { const t = Math.max(0, Math.min(punti.length - 1 - n0, (yy - YB - R) / 3)), j = n0 + Math.floor(t); return lunghi[j] + ((lunghi[j + 1] ?? lunghi[j]) - lunghi[j]) * (t - Math.floor(t)); };
      // il punto della strada a una certa distanza dal ponte
      const punto = s => { let a = 0, b = punti.length - 1; while (b - a > 1) { const c = (a + b) >> 1; lunghi[c] <= s ? a = c : b = c; } const t = lunghi[b] > lunghi[a] ? Math.max(0, Math.min(1, (s - lunghi[a]) / (lunghi[b] - lunghi[a]))) : 0; return [punti[a][0] + (punti[b][0] - punti[a][0]) * t, punti[a][1] + (punti[b][1] - punti[a][1]) * t]; };
      return { d: spezzata(punti), tutta: Math.ceil(lunghi.at(-1)) + 2, lung, punto, fine: punti.at(-1) };
    });
    bottoni.forEach((b, g) => {
      const pin = b.firstChild, p = pagDi(luoghi[g].i), y = b.offsetTop + pin.offsetTop + pin.offsetHeight / 2;
      L[g] = { p, px: b.offsetLeft + pin.offsetLeft + pin.offsetWidth / 2, y, rx: via(p, y), s: strade[p].lung(y) };
    });

    // la terra: i quartieri, ognuno con il suo reticolo di vie; il confine fa un gradino dove passa la strada
    const morbido = t => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
    const bordo = (p, c, rov) => { const a = p ? mezzo : -12, b = p ? W + 12 : mezzo, pt = []; for (let x = a; x <= b + .5; x += (b - a) / 30) pt.push([x, c === 0 ? -20 : c === 1 ? H + 20 : c.a + (c.b - c.a) * morbido((c.l * (cx(p) - x) + 34) / 68) + Math.min(3, c.e / 4) * Math.sin(x / 37 + c.i * 2)]); if (rov) pt.reverse(); return pt; };
    const GIRI = [-17, 24, -31, 12, -24, 33], PASSI = [34, 28, 38, 30, 36, 27];
    let difese = '<radialGradient id="ds-alone"><stop offset="0" stop-color="#5a3df0" stop-opacity=".6"/><stop offset="1" stop-color="#5a3df0" stop-opacity="0"/></radialGradient><radialGradient id="ds-sole"><stop offset="0" stop-color="#ffc02e" stop-opacity=".22"/><stop offset="1" stop-color="#ffc02e" stop-opacity="0"/></radialGradient>', terre = '';
    [0, 1].forEach(p => {
      const lim = [0, ...confini[p], 1], primo = p ? taglio : 0;
      for (let n = 0; n < lim.length - 1; n++) {
        const i = primo + n, su = lim[n], giu = lim[n + 1], ys = su === 0 ? 0 : (su.a + su.b) / 2, yg = giu === 1 ? H : (giu.a + giu.b) / 2;
        const forma = `${spezzata(bordo(p, su))}L${bordo(p, giu, true).map(q => q.map(r1).join(' ')).join('L')}Z`;
        difese += `<pattern id="ds-vie${i}" width="${PASSI[i % 6]}" height="${Math.round(PASSI[i % 6] * 1.45)}" patternUnits="userSpaceOnUse" patternTransform="rotate(${GIRI[i % 6]} ${r1(cx(p))} ${r1(ys)})"><path d="M0 0H${PASSI[i % 6]}M0 0V${PASSI[i % 6] * 2}" stroke="#fff" stroke-opacity=".085" stroke-width="1.500" fill="none"/><rect x="5" y="5" width="${PASSI[i % 6] - 10}" height="${Math.round(PASSI[i % 6] * .62)}" rx="2" fill="#fff" fill-opacity=".028"/></pattern>`;
        terre += `<path d="${forma}" fill="${i % 2 ? '#2a1f78' : '#3a2aa6'}" fill-opacity="${i % 2 ? .5 : .34}"/><path d="${forma}" fill="url(#ds-vie${i})"/><circle cx="${r1(cx(p) + (n % 2 ? -1 : 1) * (p ? 1 : -1) * Wp * .3)}" cy="${r1((ys + yg) / 2)}" r="${Math.round(Wp * .5)}" fill="url(#ds-alone)"/>`
          + (n ? `<path class="ds-confine" d="${spezzata(bordo(p, su).filter(q => q[0] >= (p ? mezzo + 16 : 0) && q[0] <= (p ? W : mezzo - 16)))}"/>` : '')
          // una via secondaria che attraversa il quartiere passando sotto la strada maestra
          + `<path class="ds-traversa" d="${liscia([[p ? mezzo : -10, (ys + yg) / 2 - 40 * (i % 2 ? -1 : 1)], [cx(p) - Wp * .2, (ys + yg) / 2 - 12 * (i % 2 ? -1 : 1)], [cx(p) + Wp * .14, (ys + yg) / 2 + 6 * (i % 2 ? -1 : 1)], [p ? W + 10 : mezzo, (ys + yg) / 2 + 34 * (i % 2 ? -1 : 1)]])}"/>`;
      }
    });
    // il fiume nel mezzo, con il ponte da cui si parte
    const acqua = []; for (let yy = -20; yy <= H + 20; yy += 20) acqua.push([mezzo + 4 * Math.sin(yy / 43 + 1), yy]);
    const fiumeSvg = `<path class="ds-riva" d="${liscia(acqua)}"/><path class="ds-acqua" d="${liscia(acqua)}"/><path class="ds-flutto" d="${liscia(acqua.map(([x, yy]) => [x - 3, yy]))}"/><path class="ds-ponte" d="M${mezzo - 19} ${YB}H${mezzo + 19}"/>`;
    const piazzeSvg = piazze.map(q => `<g transform="translate(${r1(q.x)} ${r1(q.y)})"><circle class="ds-piazza" r="15.500"/><g class="ds-segno" transform="translate(-9.600 -9.600) scale(.8)">${SEGNI[q.i % 6]}</g></g>`).join('');
    const tutte = strade.map(s => s.d).join('');
    terra.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><defs>${difese}</defs>${terre}${fiumeSvg}`
      + `<path class="ds-ombra" d="${tutte}"/><path class="ds-asfalto" d="${tutte}"/><path class="ds-tratti" d="${tutte}"/>`
      + `<circle class="ds-faro" r="${Math.round(Wp * .26)}" fill="url(#ds-sole)"/>`
      + strade.map(s => `<path class="ds-scia" d="${s.d}" stroke-dasharray="${s.tutta}" stroke-dashoffset="${s.tutta}"/><path class="ds-luce" d="${s.d}" stroke-dasharray="${s.tutta}" stroke-dashoffset="${s.tutta}"/>`).join('')
      + piazzeSvg + strade.map(s => `<circle class="ds-rotonda" cx="${r1(s.fine[0])}" cy="${r1(s.fine[1])}" r="8"/>`).join('') + `<circle class="ds-rotonda ds-via" cx="${mezzo}" cy="${YB}" r="9"/></svg>`;
    m = { W, H, Wp, L, strade, posto, luci: [0, 1].map(p => [...terra.querySelectorAll('.ds-scia,.ds-luce')].slice(p * 2, p * 2 + 2)), faro: terra.querySelector('.ds-faro'), passi: dd.map(x => x.g) };
    // dal menu si arriva con la mappa intera sotto la testata
    const base = parseFloat(getComputedStyle(radice).scrollPaddingTop) || 0;
    sezione.style.scrollMarginTop = `${Math.round(capo + 3 - base - (mappa.getBoundingClientRect().top - sezione.getBoundingClientRect().top))}px`;
    ala.style.width = `${Wp}px`;
    posa(qui, qui, false);
    misuraFoglio();
  };

  // ——— il foglio: telefono a sinistra, testo a destra, frecce in basso; alto quanto lo schermo sotto la testata ———
  const misuraFoglio = () => {
    if (!m.L.length) return;
    const W = m.Wp, H = Math.min(m.H, m.posto), TESTA = 70, BARRA = 80;
    foglio.classList.toggle('ds-largo', W >= 500); foglio.classList.toggle('ds-ampio', W >= 590);
    foglio.style.top = `${capo + 3}px`; foglio.style.height = `${H}px`;
    let tw = 0, alta = 0;
    const colonna = () => W - tw - 14 - 16 - 14, posto = H - TESTA - BARRA;
    const peggio = () => { metro.style.width = `${colonna()}px`; return Math.max(...luoghi.map(l => { riempi(metro.children, l.v); return metro.offsetHeight; })); };
    foglio.classList.remove('ds-fitto');
    tw = Math.round(Math.min(280, W * .47, posto / 1.95));
    for (;;) { alta = peggio(); if (alta <= posto || tw <= 150) break; tw -= 6; }
    if (alta > posto) { foglio.classList.add('ds-fitto'); alta = peggio(); }
    const th = tw * 1.95, ty = TESTA + Math.max(0, Math.round((posto - th) / 2));
    [['--tw', tw], ['--ty', ty], ['--sy', Math.max(TESTA, Math.min(ty + 4, H - BARRA - alta))], ['--col', colonna()]].forEach(([k, v]) => px(foglio, k, v));
    telefono.style.width = `${tw}px`; telefono.style.height = `${r1(th)}px`; telefono.style.fontSize = `${r1(tw / 18)}px`;
    if (aperto) riempi(scheda.children, luoghi[qui].v);
  };

  // ——— il segnaposto e la strada accesa dal ponte fino al luogo ———
  // il segnaposto sta sulla strada, con la punta accanto al luogo: così non copre le scritte
  const dove2 = g => `translate(${r1(m.L[g].rx)}px,${r1(m.L[g].y)}px)`;
  const posa = (da, a, mosso) => {
    if (!m.L.length) return;
    const A = m.L[da], Z = m.L[a];
    segna.style.transform = dove2(a);
    m.luci.forEach((coppia, p) => coppia.forEach(e => e.setAttribute('stroke-dashoffset', r1(m.strade[p].tutta - (p === Z.p ? Z.s : 0)))));
    m.faro.setAttribute('transform', `translate(${r1(Z.px)} ${r1(Z.y)})`);
    bottoni.forEach((b, j) => { b.classList.toggle('ds-qui', j === a); j === a ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'); });
    titoli.forEach((h, i) => h.classList.toggle('ds-qui', i === luoghi[a].i));
    if (!mosso || fermo.matches || da === a) return;
    // cammina lungo la strada; da una pagina all'altra risale fino al ponte e scende di là
    const tratto = (p, s0, s1) => { const n = Math.max(2, Math.min(12, Math.round(Math.abs(s1 - s0) / 34))), q = []; for (let j = 0; j <= n; j++) q.push(m.strade[p].punto(s0 + (s1 - s0) * j / n)); return q; };
    const giro = A.p === Z.p ? tratto(A.p, A.s, Z.s) : [...tratto(A.p, A.s, 0), ...tratto(Z.p, 0, Z.s)];
    const lungo = A.p === Z.p ? Math.abs(Z.s - A.s) : A.s + Z.s;
    segna.animate([dove2(da), ...giro.map(q => `translate(${r1(q[0])}px,${r1(q[1])}px)`), dove2(a)].map(t => ({ transform: t })), { duration: 380 + Math.min(520, lungo * .6), easing: 'cubic-bezier(.4,0,.2,1)' });
  };

  // ——— lo scorrimento che accompagna: dopo un tocco la mappa intera sta sotto la testata ———
  const porta = () => {
    const r = mappa.getBoundingClientRect(), su = capo + 3;
    let y = scrollY;
    if (m.H <= m.posto + 1) { if (r.top >= su - 2 && r.bottom <= innerHeight + 1) return; y += r.top - su; }
    else {                                                                 // schermo basso: la mappa è più alta, si porta in vista il luogo
      const py = r.top + m.L[qui].y; if (r.top <= su + 1 && r.bottom >= innerHeight - 1 && py > su + 60 && py < innerHeight - 40) return;
      y += Math.max(r.top - su, Math.min(r.bottom - innerHeight, py - (su + innerHeight) / 2));
    }
    y = Math.max(0, Math.min(document.documentElement.scrollHeight - innerHeight, Math.round(y)));
    if (Math.abs(y - scrollY) > 1) scrollTo({ top: y, behavior: fermo.matches ? 'instant' : 'smooth' });
  };

  // ——— il telefono recita la voce una volta, poi resta fermo sull'ultima scena ———
  const mostra = html => {
    telefono.innerHTML = html;
    const avviso = /class="schermo avviso/.test(html);
    telefono.classList.toggle('allarme', avviso && !fermo.matches);
    foglio.classList.toggle('ds-pericolo', avviso && !/class="schermo avviso giallo/.test(html));
  };
  const recita = i => {
    clearTimeout(orologio);
    const passi = scene[luoghi[qui].v.id] || [''];
    mostra(passi[i]);
    if (aperto && vista && !document.hidden && !fermo.matches && i < passi.length - 1) orologio = setTimeout(recita, i ? 3600 : 1500, i + 1);
  };
  const parti = daCapo => { if (!aperto) return; const n = (scene[luoghi[qui].v.id] || ['']).length; recita(fermo.matches || !daCapo ? n - 1 : 0); };

  // il foglio sta sulla pagina dove il luogo non c'è
  const metti = (p, mosso) => {
    const nuovo = p ? -1 : 1, cambia = nuovo !== lato;
    lato = nuovo;
    ala.classList.toggle('ds-a-dx', lato > 0); ala.classList.toggle('ds-a-sx', lato < 0);
    pagine.forEach((e, j) => { e.inert = aperto && j !== p; });
    nota.classList.toggle('ds-sotto', aperto && p === 1);
    if (cambia && mosso && aperto && !fermo.matches) foglio.animate([{ transform: `translateX(${lato * 104}%)` }, { transform: 'none' }], { duration: 560, easing: 'cubic-bezier(.16,.95,.25,1)' });
  };

  const vai = (g, verso = 0, piano = false) => {
    const da = qui, l = luoghi[g], a = argomenti[l.i], cambia = luoghi[da].i !== l.i;
    qui = g;
    riempi(scheda.children, l.v);
    dove.innerHTML = `${a.nome} <span>${l.k + 1} di ${a.voci.length}</span>`;
    linea.innerHTML = a.voci.map((v, k) => `<i class="ds-pin ${v.stato}${k < l.k ? ' ds-fatto' : ''}${k === l.k ? ' ds-ora' : ''}"></i>`).join('');
    const j = (g + 1) % T, p = (g - 1 + T) % T;
    prima.setAttribute('aria-label', `Luogo prima: ${luoghi[p].v.nome}`); dopo.setAttribute('aria-label', `Luogo dopo: ${luoghi[j].v.nome}`);
    metti(m.L[g].p, !piano);
    posa(da, g, true); parti(true);
    if (fermo.matches || piano) return;
    scheda.animate([{ opacity: 0, transform: `translateX(${(verso || 1) * 14}px)` }, { opacity: 1, transform: 'none' }], { duration: 320, easing: curva });
    telefono.firstElementChild?.animate([{ opacity: .15, transform: `translateX(${verso * 16}%) scale(.97)` }, { opacity: 1, transform: 'none' }], { duration: 300, easing: curva });
    if (cambia) dove.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 420, easing: curva });
  };

  const apri = (g, fuoco = false) => {
    if (!m.L.length) return;
    const gia = aperto;
    if (!gia) { lato = m.L[g].p ? -1 : 1; ala.classList.toggle('ds-a-dx', lato > 0); ala.classList.toggle('ds-a-sx', lato < 0); void foglio.offsetWidth; }
    aperto = true;
    foglio.classList.add('ds-aperto'); mappa.classList.add('ds-con-foglio');
    foglio.inert = false;
    scheda.setAttribute('aria-live', 'polite');
    vai(g, 0, !gia);
    porta();
    if (fuoco) titolo.focus({ preventScroll: true });
  };
  const chiudi = (fuoco = true) => {
    if (!aperto) return;
    aperto = false;
    clearTimeout(orologio);
    scheda.removeAttribute('aria-live');
    foglio.classList.remove('ds-aperto', 'ds-pericolo'); mappa.classList.remove('ds-con-foglio'); nota.classList.remove('ds-sotto');
    foglio.inert = true; pagine.forEach(e => { e.inert = false; });
    if (fuoco || foglio.contains(document.activeElement)) bottoni[qui].focus({ preventScroll: true });
  };
  // Avanti e indietro lungo la strada: finita una pagina si passa il ponte, dopo l'ultimo luogo si ricomincia.
  const passo = verso => { if (!aperto) return; vai((qui + verso + T) % T, verso); porta(); };
  prima.addEventListener('click', () => passo(-1));
  dopo.addEventListener('click', () => passo(1));
  torna.addEventListener('click', () => chiudi());
  mappa.addEventListener('keydown', e => {
    if (!aperto || e.altKey || e.ctrlKey || e.metaKey) return;
    const mossa = { ArrowRight: () => passo(1), ArrowLeft: () => passo(-1), Escape: () => chiudi() }[e.key];
    if (mossa && (e.key === 'Escape' || foglio.contains(e.target))) { e.preventDefault(); mossa(); }
  });

  // Sul foglio il dito di lato cambia luogo; in verticale scorre sempre la pagina.
  let dito = null;
  foglio.addEventListener('pointerdown', e => { dito = e.button || e.target.closest('button') ? null : { x: e.clientX, y: e.clientY }; });
  foglio.addEventListener('pointerup', e => {
    const d = dito; dito = null; if (!d) return;
    const dx = e.clientX - d.x, dy = e.clientY - d.y;
    if (Math.abs(dx) > 44 && Math.abs(dx) > 1.6 * Math.abs(dy)) passo(dx < 0 ? 1 : -1);
  });
  foglio.addEventListener('pointercancel', () => { dito = null; });

  // Fuori vista si ferma tutto.
  new IntersectionObserver(e => {
    vista = e.at(-1).isIntersecting && !document.hidden;
    mappa.classList.toggle('ds-dorme', !vista);
    if (vista) parti(false); else clearTimeout(orologio);
  }).observe(mappa);
  document.addEventListener('visibilitychange', () => { if (document.hidden) { clearTimeout(orologio); mappa.classList.add('ds-dorme'); } else { mappa.classList.toggle('ds-dorme', !vista); parti(false); } });
  fermo.addEventListener('change', () => parti(false));

  let w = -1, h = -1, accesa = false;
  const rifai = () => {
    const ora = mia();
    if (ora !== accesa) {
      accesa = ora; radice.classList.toggle('ds-si', ora); w = -1;
      if (!ora) { chiudi(false); sezione.style.scrollMarginTop = ''; return; }
    }
    if (!ora || !mappa.clientWidth) return;
    if (mappa.clientWidth !== w || innerHeight !== h) { w = mappa.clientWidth; h = innerHeight; misura(); }
  };
  new ResizeObserver(rifai).observe(rete);
  addEventListener('resize', rifai);
  finestra.addEventListener('change', rifai);
  document.fonts?.ready.then(() => { w = -1; rifai(); });
  rifai();
}
