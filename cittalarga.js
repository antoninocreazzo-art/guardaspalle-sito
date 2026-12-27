'use strict';
// «La città larga». Solo schermi grandi in verticale: telefono pieghevole aperto e tablet (da 640 a 1080 px di larghezza).
// È la città del telefono, ridisegnata per lo spazio che c'è: la strada maestra serpeggia da un bordo all'altro,
// sei tornanti, uno per quartiere. Lungo ogni tratto i luoghi stanno un po' sopra e un po' sotto la strada, ognuno
// con il nome scritto e la forma del suo stato; ogni quartiere comincia con il suo monumento.
// In cima c'è l'indice: i sei quartieri in fila sulla strada, un tocco e ci arrivi.
// Un gesto solo: tocchi un nome. Il disco giallo con gli occhiali ci va lungo la strada, che si accende,
// e dal basso sale il foglio con il telefono e il testo affiancati. La mappa sopra resta viva: puoi toccare un altro nome.
{
  const sezione = document.querySelector('.mappa'), rete = sezione.querySelector('.rete');
  const scene = globalThis.sceneMappa, argomenti = globalThis.argomentiMappa;
  const mio = matchMedia('(orientation: portrait) and (min-width: 640px) and (max-width: 1080px) and (min-height: 600px)'), fermo = matchMedia('(prefers-reduced-motion: reduce)');
  const fa = (tag, classe = '', dentro = '') => { const e = document.createElement(tag); e.className = classe; e.innerHTML = dentro; if (tag === 'button') e.type = 'button'; return e; };
  const muto = e => { e.setAttribute('aria-hidden', 'true'); return e; };
  const STATI = { solo: 'Lavora da solo', accendi: 'Lo accendi tu', usi: 'Lo usi quando serve', domani: 'In arrivo' };
  const freccia = verso => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${verso < 0 ? 'M15 4l-8 8 8 8' : 'M9 4l8 8-8 8'}" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const N = argomenti.length, corpo = v => v.testo.replace(/\s*<b>[^<]*<\/b>\s*$/, '');
  const r1 = v => Math.round(v * 10) / 10;
  const luoghi = argomenti.flatMap((a, i) => a.voci.map((v, k) => ({ i, k, v })));
  const T = luoghi.length;
  // Il monumento di ogni quartiere, a tratto, in un quadrato di 48: antenna, posta, banca, torre-telefono, faro, officina.
  const MONUMENTI = [
    '<path d="M9 44h30M16 44l8-25 8 25M19.300 34h9.400M21.500 27h5"/><circle class="cl-oro" cx="24" cy="15" r="3.200"/><path d="M16.500 8.500a10.500 10.500 0 0 0 0 13M31.500 8.500a10.500 10.500 0 0 1 0 13M11.500 4.500a17 17 0 0 0 0 21M36.500 4.500a17 17 0 0 1 0 21"/>',
    '<path d="M4 44h40M9 44V23l15-11 15 11v21M24 12V4"/><path class="cl-oro" d="M24 4h8l-2.300 2.600 2.300 2.600h-8z"/><path d="M15 27h18v11H15zM15 27l9 6.500 9-6.500"/>',
    '<path d="M5 19L24 6l19 13zM8 23h32M12 23v14M20 23v14M28 23v14M36 23v14M8 37h32M4 44h40M6 40.500h36"/><circle class="cl-oro" cx="24" cy="14" r="2.600"/>',
    '<path d="M3 44h42M6 44V29h9M33 35h9v9"/><rect x="15" y="4" width="18" height="40" rx="4"/><path d="M19.500 11h9M19.500 17h9M19.500 23h9M19.500 29h9"/><path class="cl-oro" d="M21.500 37.500h5"/>',
    '<path d="M9 44h30M18.500 44l2.300-24h6.400l2.300 24M19.600 31h8.800M19 38h10M18.500 20h11M20.500 20v-6h7v6M19.500 14l4.500-6 4.500 6"/><path class="cl-oro" d="M17 14.500L5 10.500M17 17.500L5 21.500M31 14.500l12-4M31 17.500l12 4"/>',
    '<path d="M3 44h42M6 44V23l10-7v7l10-7v7l10-7v28M40 44V8h-4v8.500"/><path d="M11 30h20M11 37h20"/><circle class="cl-oro" cx="25" cy="30" r="2.800"/><circle class="cl-oro" cx="16" cy="37" r="2.800"/>',
  ];

  // ——— la mappa ———
  const mappa = fa('div', 'cl cl-dorme');
  mappa.setAttribute('role', 'group'); mappa.setAttribute('aria-label', `La mappa delle funzioni: ${N} quartieri, ${T} luoghi`);
  const terra = muto(fa('div', 'cl-terra'));
  const mini = fa('div', 'cl-mini', '<svg class="cl-minivia" aria-hidden="true"></svg>');
  mini.setAttribute('role', 'navigation'); mini.setAttribute('aria-label', 'I quartieri in fila: tocca un nome per andarci');
  const vai6 = argomenti.map((a, i) => { const b = fa('button', 'cl-vai', `<span>${a.nome}</span>`); b.setAttribute('aria-label', `Vai al quartiere ${a.nome}, ${a.voci.length} funzioni`); b.addEventListener('click', () => vaiAlQuartiere(i)); mini.append(b); return b; });
  const legenda = fa('ul', 'cl-legenda', Object.entries(STATI).map(([k, t]) => `<li><i class="cl-pin ${k}"></i>${t}</li>`).join(''));
  legenda.setAttribute('aria-label', 'Che cosa vogliono dire le forme dei luoghi');
  const citta = fa('div', 'cl-citta');
  const titoli = argomenti.map(a => { const h = fa('h3', 'cl-quartiere', `<b>${a.nome}</b>`); h.tabIndex = -1; return h; });
  const bottoni = luoghi.map((l, g) => {
    const b = fa('button', 'cl-luogo', `<span class="cl-nome">${l.v.nome}</span><i class="cl-pin ${l.v.stato}" aria-hidden="true"></i>`);
    b.setAttribute('aria-label', `${l.v.nome}. ${STATI[l.v.stato]}. Apri`);
    b.addEventListener('click', () => apri(g, true));
    if (!l.k) citta.append(titoli[l.i]);
    citta.append(b); return b;
  });
  const segna = muto(fa('div', 'cl-segna', '<i class="cl-eco"></i><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="16" fill="#ffc02e" stroke="#17132e" stroke-width="2.500"/><use href="#occhiali" x="6" y="11.800" width="24" height="12.800" color="#17132e"/></svg>'));
  mappa.append(terra, mini, legenda, citta, segna);
  rete.prepend(mappa);
  const guida = fa('p', 'guida cl-guida', `${N === 6 ? 'Sei' : N} quartieri, ${T} funzioni: ognuna è un luogo lungo la strada. Tocca un nome: ti faccio vedere che cosa succede.`);
  sezione.querySelector('.intro').append(guida);
  sezione.classList.add('con-cl');

  // ——— il foglio del dettaglio: sale dal basso, sopra resta la mappa ———
  const foglio = fa('div', 'cl-foglio'), dentro = fa('div', 'cl-dentro');
  foglio.setAttribute('role', 'dialog'); foglio.setAttribute('aria-label', 'Il luogo che hai toccato');
  const colonna = fa('div', 'cl-colonna');
  const testa = fa('div', 'cl-testa'), dove = fa('p', 'cl-dove');
  const torna = fa('button', 'cl-torna', freccia(-1) + 'Mappa');
  torna.setAttribute('aria-label', 'Chiudi e torna alla mappa');
  testa.append(dove, torna);
  const bagliore = muto(fa('div', 'cl-bagliore')), telefono = muto(fa('div', 'tel cl-tel'));
  const scheda = fa('div', 'cl-scheda'), titolo = fa('h3', 'cl-titolo'), testo = fa('p', 'cl-testo'), stato = fa('p', 'cl-stato');
  titolo.tabIndex = -1; scheda.append(titolo, testo, stato);
  const metro = muto(fa('div', 'cl-scheda cl-metro', '<h3 class="cl-titolo"></h3><p class="cl-testo"></p><p class="cl-stato"></p>'));
  const barra = fa('div', 'cl-barra'), linea = muto(fa('div', 'cl-linea'));
  const prima = fa('button', 'cl-freccia cl-prima', freccia(-1)), dopo = fa('button', 'cl-freccia cl-dopo', freccia(1));
  barra.append(prima, linea, dopo);
  colonna.append(testa, scheda, barra);
  dentro.append(bagliore, telefono, colonna, metro);
  foglio.append(muto(fa('i', 'cl-presa')), dentro);
  foglio.inert = true;
  document.body.append(foglio);

  let aperto = false, qui = 0, guidato = 0, vista = false, orologio = 0;
  let m = { W: 0, L: [], punto: () => [0, 0] }, f = { capo: 70, H: 420, Hv: 800 };
  const curva = 'cubic-bezier(.2,.8,.2,1)';
  const px = (e, k, v) => e.style.setProperty(k, `${r1(v)}px`);
  const riempi = ([t, x, s], v) => { t.textContent = v.nome; x.innerHTML = corpo(v); s.className = `cl-stato ${v.stato}`; s.textContent = STATI[v.stato]; };
  const liscia = p => p.map(([x, y], j) => { if (!j) return `M${r1(x)} ${r1(y)}`; const a = p[j - 2] || p[j - 1], b = p[j - 1], d = p[j + 1] || p[j]; return `C${r1(b[0] + (x - a[0]) / 6)} ${r1(b[1] + (y - a[1]) / 6)} ${r1(x - (d[0] - b[0]) / 6)} ${r1(y - (d[1] - b[1]) / 6)} ${r1(x)} ${r1(y)}`; }).join('');

  // ——— il disegno della città: tutto si calcola dalla larghezza e dall'altezza vera delle scritte ———
  const misura = () => {
    const stile = getComputedStyle(sezione); mappa.style.marginLeft = `-${stile.paddingLeft}`; mappa.style.marginRight = `-${stile.paddingRight}`;
    const W = mappa.clientWidth, BORDO = 30, RX = Math.round(Math.min(72, W * .088)), xa = BORDO + RX, xb = W - BORDO - RX;
    const ONDA = 6, STELO = 21, ZONA = 34, ZONAQ = 56, PASSO = 4;
    mappa.classList.toggle('cl-ampia', W >= 780);

    // l'indice: la strada di traverso con i sei quartieri in fila
    const Wm = mini.clientWidth, mx = j => Wm * (j + .5) / N, my = j => 19 + 3 * Math.sin(j * 2.1);
    vai6.forEach((b, j) => { b.style.left = `${Math.round(Wm * j / N + 2)}px`; b.style.width = `${Math.round(Wm / N - 4)}px`; });
    const pm = [[-12, 17], ...vai6.map((_, j) => [mx(j), my(j)]), [Wm + 12, 21]];
    mini.firstChild.setAttribute('viewBox', `0 0 ${Wm} ${mini.clientHeight}`);
    mini.firstChild.innerHTML = `<path class="cl-mv-bordo" d="${liscia(pm)}"/><path class="cl-mv" d="${liscia(pm)}"/>` + vai6.map((_, j) => `<circle class="cl-mv-nodo" data-j="${j}" cx="${r1(mx(j))}" cy="${r1(my(j))}" r="7"/>`).join('');
    legenda.style.top = `${mini.offsetTop + mini.offsetHeight + 12}px`;
    const Y0 = mini.offsetTop + mini.offsetHeight + 12 + legenda.offsetHeight + 16;

    // quanto è lunga ogni scritta su una riga sola: serve per dare a ognuna lo spazio che le spetta
    const tutti = [...titoli, ...bottoni];
    tutti.forEach(el => { el.style.width = '1200px'; el.style.left = '0'; el.firstChild.style.cssText = 'display:inline-block;white-space:nowrap'; });
    const nat = new Map(tutti.map(el => [el, el.firstChild.offsetWidth]));
    tutti.forEach(el => { el.firstChild.style.cssText = ''; });

    // ogni quartiere è un tratto di strada da un bordo all'altro: prima il titolo con il monumento, poi i luoghi,
    // uno sotto e uno sopra la strada. Sopra e sotto, le scritte si dividono la larghezza secondo la loro lunghezza.
    const righe = argomenti.map((a, k) => {
      const d = k % 2 ? -1 : 1, n = a.voci.length + 1, primo = luoghi.findIndex(l => l.i === k);
      const e = k ? (d > 0 ? xa : xb) : 30, u = k < N - 1 ? (d > 0 ? xb : xa) : (d > 0 ? xb + 16 : xa - 16);
      const s0 = k ? e + d * 4 : 62, s1 = k < N - 1 ? u - d * 4 : u - d * 44;      // fra questi due punti la strada è quasi dritta: lì stanno i luoghi
      const onda = x => ONDA * Math.sin(x / 57 + k * 1.9) * Math.min(1, Math.abs(x - e) / 80, Math.abs(x - u) / 80);
      const cose = [];
      for (let j = 0; j < n; j++) { const el = j ? bottoni[primo + j - 1] : titoli[k], testo = el.textContent, w1 = nat.get(el) + 16, parola = (w1 - 16) * Math.max(...testo.split(' ').map(t => t.length)) / testo.length * 1.2 + 22; const w2 = w1 <= 150 ? w1 : Math.min(w1, Math.max(118, parola, w1 * .5 + 34)); cose.push({ el, j, su: j % 2 === 0, w1: Math.max(78, w1), w2: Math.max(78, w2), w0: Math.max(78, Math.min(w2, parola)) }); }
      for (const su of [true, false]) {
        let lo = Math.max(8, Math.min(s0, s1) - 58), hi = Math.min(W - 8, Math.max(s0, s1) + 58);   // dove non c'è il tornante le scritte sporgono un po' oltre il tratto dritto
        if (su && k) d > 0 ? lo = e - RX * .4 : hi = e + RX * .4;                        // sopra, dal lato da cui si entra, c'è il tornante
        if (!su && k < N - 1) d > 0 ? hi = u + RX * .4 : lo = u - RX * .4;                 // sotto, dal lato da cui si esce, pure
        const lato = cose.filter(c => c.su === su), FRA = 6, posto = hi - lo - FRA * (lato.length - 1);
        const una = lato.reduce((t, c) => t + c.w1, 0), due = lato.reduce((t, c) => t + c.w2, 0), zero = lato.reduce((t, c) => t + c.w0, 0);
        // se c'è posto ogni scritta sta su una riga; se no su due, e quel che avanza si divide; se non basta, si stringono tutte in proporzione
        lato.forEach(c => { c.w = una <= posto ? c.w1 + (posto - una) / lato.length : due <= posto ? c.w2 + (posto - due) * (c.w1 - c.w2) / ((una - due) || 1) : c.w0 + (c.w2 - c.w0) * Math.max(0, posto - zero) / ((due - zero) || 1); });
        let x = d > 0 ? lo : hi;
        lato.forEach(c => { c.x0 = d > 0 ? x : x - c.w; c.x1 = c.x0 + c.w; x += d * (c.w + FRA); c.x0 = Math.round(c.x0); c.x1 = Math.round(c.x1); });
      }
      // il punto sulla strada: al centro della scritta, ma sempre sul tratto dritto e in fila con gli altri
      const t = c => [Math.max(d * s0, d > 0 ? c.x0 + 16 : -c.x1 + 16), Math.min(d * s1, d > 0 ? c.x1 - 16 : -c.x0 - 16)];
      cose.forEach(c => { const [a1, b1] = t(c); c.t = Math.max(a1, Math.min(b1, d * (c.x0 + c.x1) / 2)); });
      for (let j = 1; j < n; j++) cose[j].t = Math.min(t(cose[j])[1], Math.max(cose[j].t, cose[j - 1].t + 36));
      for (let j = n - 2; j >= 0; j--) cose[j].t = Math.max(t(cose[j])[0], Math.min(cose[j].t, cose[j + 1].t - 36));
      cose.forEach(c => {
        const { el, su, x0, x1 } = c, x = c.x = d * c.t;
        let mn = 9, mx2 = -9; for (let xx = x0; xx <= x1; xx += 3) { const o = onda(xx); mn = Math.min(mn, o); mx2 = Math.max(mx2, o); }
        const o = c.o = onda(x), zona = c.j ? ZONA : ZONAQ;
        el.classList.toggle('cl-su', su); el.classList.toggle('cl-giu', !su);
        el.style.width = `${x1 - x0}px`; el.style.left = `${x0}px`; el.style.minHeight = '';
        // se c'è agio, la scritta sta centrata sul suo punto
        const meta = Math.min(x - x0, x1 - x), agio = 2 * meta >= c.w1 || (c.w > c.w1 ? false : 2 * meta >= c.w2);
        el.style.paddingLeft = `${agio ? Math.round(x - meta - x0) : 3}px`; el.style.paddingRight = `${agio ? Math.round(x1 - x - meta) : 3}px`;
        el.style.paddingTop = su ? '' : `${r1(zona - 2 - (mx2 - o))}px`; el.style.paddingBottom = su ? `${r1(zona - 2 - (o - mn))}px` : '';
        c.orlo = su ? mn - 2 : mx2 + 2;
      });
      return { k, d, e, u, onda, cose };
    });
    // le altezze vere, poi i tornanti: ogni tratto scende quanto basta perché le scritte non si tocchino
    righe.forEach(r => r.cose.forEach(c => { c.h = Math.max(44, c.el.offsetHeight); c.fuori = c.su ? c.h - c.orlo : c.orlo + c.h; }));
    const piu = (r, su) => Math.max(0, ...r.cose.filter(c => c.su === su).map(c => c.fuori));
    let fiume = 0;
    righe.forEach((r, k) => {
      if (!k) { r.Y = Y0 + piu(r, true) + 4; return; }
      const p = righe[k - 1];
      let salto = 120;
      for (const a of p.cose) if (!a.su) for (const b of r.cose) if (b.su && a.x0 < b.x1 + 8 && b.x0 < a.x1 + 8) salto = Math.max(salto, a.fuori + b.fuori + 28);
      if (k === 3) { salto = piu(p, false) + piu(r, true) + 36; fiume = p.Y + piu(p, false) + 18; }
      r.Y = Math.round(p.Y + salto);
    });
    const ultima = righe.at(-1), H = Math.round(ultima.Y + piu(ultima, false) + 22);
    mappa.style.height = `${H}px`;

    // la strada come spezzata fitta: i tratti e i tornanti. Serve anche per sapere quanta se n'è percorsa.
    const punti = [], lunghi = [0];
    const metti = (x, y) => { if (punti.length) lunghi.push(lunghi.at(-1) + Math.hypot(x - punti.at(-1)[0], y - punti.at(-1)[1])); punti.push([x, y]); };
    righe.forEach((r, k) => {
      r.inizio = punti.length;
      const passi = Math.round(Math.abs(r.u - r.e) / PASSO); r.dx = (r.u - r.e) / passi;
      for (let j = 0; j <= passi; j++) { const x = r.e + r.dx * j; metti(x, r.Y + r.onda(x)); }
      const s = righe[k + 1]; if (!s) return;
      const cy = (r.Y + s.Y) / 2, ry = (s.Y - r.Y) / 2; r.curva = punti.length;
      for (let j = 1; j < 30; j++) { const t = -Math.PI / 2 + Math.PI * j / 30, c = Math.cos(t), z = Math.sin(t); metti(r.u + r.d * RX * Math.abs(c) ** .8, cy + ry * Math.sign(z) * Math.abs(z) ** .8); }
    });
    const tutta = Math.ceil(lunghi.at(-1)) + 2;
    const strada = 'M' + punti.map(p => `${r1(p[0])} ${r1(p[1])}`).join('L');
    const punto = s => {                                                      // il punto della strada a una certa distanza dall'inizio
      let a = 0, b = lunghi.length - 1; s = Math.max(0, Math.min(lunghi[b], s));
      while (b - a > 1) { const c = (a + b) >> 1; lunghi[c] <= s ? a = c : b = c; }
      const t = (s - lunghi[a]) / ((lunghi[b] - lunghi[a]) || 1); return [punti[a][0] + (punti[b][0] - punti[a][0]) * t, punti[a][1] + (punti[b][1] - punti[a][1]) * t];
    };

    // titoli e luoghi al loro posto
    const L = [], steli = [], monumenti = [];
    righe.forEach(r => r.cose.forEach(c => {
      const su = Math.round(r.Y + (c.su ? c.orlo - c.h : c.orlo)), y = r.Y + c.o;
      c.el.style.top = `${su}px`; c.el.style.minHeight = `${c.h}px`;
      if (!c.j) { c.el.dataset.y = su; monumenti.push({ x: c.x, y, k: r.k }); return; }
      const py = y + (c.su ? -1 : 1) * Math.max(STELO, Math.abs(c.orlo - c.o) + 9), t = Math.abs(c.x - r.e) / Math.abs(r.dx), i = r.inizio + Math.floor(t);
      const pin = c.el.lastChild; pin.style.left = `${r1(c.x - c.x0)}px`; pin.style.top = `${r1(py - su)}px`;
      steli.push(`<path class="cl-stelo" data-g="${L.length}" d="M${r1(c.x)} ${r1(y)}V${r1(py)}"/>`);
      L.push({ x: c.x, y, py, s: lunghi[i] + ((lunghi[i + 1] ?? lunghi[i]) - lunghi[i]) * (t - Math.floor(t)), su, giu: su + c.h });
    }));

    // i quartieri: fasce di terra dal bordo ondulato, ognuna con il suo reticolo di vie girato a modo suo
    const confini = righe.map((r, k) => k ? (k === 3 ? fiume : (righe[k - 1].Y + r.Y) / 2) : -30);
    const orlo = (yb, i, x) => yb + 7 * Math.sin(x / 61 + i * 2.3) + (i % 2 ? 8 : -8) * (x / W - .5);
    const bordo = (yb, i, rov) => { const p = []; for (let x = -10; x <= W + 10; x += 20) p.push([x, orlo(yb, i, x)]); if (rov) p.reverse(); return p.map(q => q.map(r1).join(' ')).join('L'); };
    const GIRI = [-17, 24, -31, 12, -24, 33], PASSI = [38, 31, 42, 34, 40, 30];
    const difese = argomenti.map((_, i) => `<pattern id="cl-vie${i}" width="${PASSI[i % 6]}" height="${Math.round(PASSI[i % 6] * 1.45)}" patternUnits="userSpaceOnUse" patternTransform="rotate(${GIRI[i % 6]} ${W / 2} ${r1(righe[i].Y)})"><path d="M0 0H${PASSI[i % 6]}M0 0V${PASSI[i % 6] * 2}" stroke="#fff" stroke-opacity=".08" stroke-width="1.500" fill="none"/><rect x="5" y="5" width="${PASSI[i % 6] - 10}" height="${Math.round(PASSI[i % 6] * .62)}" rx="2" fill="#fff" fill-opacity=".026"/></pattern>`).join('')
      + '<radialGradient id="cl-alone"><stop offset="0" stop-color="#5a3df0" stop-opacity=".6"/><stop offset="1" stop-color="#5a3df0" stop-opacity="0"/></radialGradient><radialGradient id="cl-sole"><stop offset="0" stop-color="#ffc02e" stop-opacity=".2"/><stop offset="1" stop-color="#ffc02e" stop-opacity="0"/></radialGradient>';
    const terre = righe.map((r, i) => {
      const su = confini[i], giu = i < N - 1 ? confini[i + 1] : H + 30;
      const forma = `M${bordo(su, i)}L${bordo(giu, i + 1, true)}Z`;
      return `<path d="${forma}" fill="${i % 2 ? '#2a1f78' : '#3a2aa6'}" fill-opacity="${i % 2 ? .46 : .3}"/><path d="${forma}" fill="url(#cl-vie${i})"/><ellipse cx="${r1(i % 2 ? W * .22 : W * .8)}" cy="${r1(r.Y)}" rx="${Math.round(W * .5)}" ry="150" fill="url(#cl-alone)"/>`;
    }).join('');
    // il fiume a metà città: la strada lo passa sul ponte, nel tornante
    const acqua = []; for (let x = -20; x <= W + 20; x += 20) acqua.push([x, fiume + 5 * Math.sin(x / 53 + 1) + 6 * (x / W - .5)]);
    const sulPonte = punti.slice(righe[2].curva, righe[3].inizio).filter(p => Math.abs(p[1] - fiume) < 21);
    const fiumeSvg = `<path class="cl-riva" d="${liscia(acqua)}"/><path class="cl-acqua" d="${liscia(acqua)}"/><path class="cl-flutto" d="${liscia(acqua.map(([x, y]) => [x, y - 3]))}"/>`
      + (sulPonte.length > 1 ? `<path class="cl-ponte" d="M${sulPonte.map(p => p.map(r1).join(' ')).join('L')}"/>` : '');
    // i monumenti, ognuno sulla sua piazza accanto alla strada, dove comincia il quartiere
    const monumentiSvg = monumenti.map(p => `<g transform="translate(${r1(p.x)} ${r1(p.y)})"><ellipse class="cl-piazza" cy="-10" rx="30" ry="8"/><g class="cl-segno" transform="translate(-21 -52) scale(.875)">${MONUMENTI[p.k % 6]}</g></g>`).join('');
    const versi = righe.map(r => { const x = (r.cose[0].x + r.cose[1].x) / 2, y = r.Y + r.onda(x); return `<path class="cl-verso" d="M${r1(x - r.d * 4)} ${r1(y - 5)}l${r.d * 6} 5l${-r.d * 6} 5"/>`; }).join('');
    const fine = punti.at(-1), capoVia = punti[0];
    terra.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><defs>${difese}</defs>${terre}${fiumeSvg}`
      + `<path class="cl-ombra" d="${strada}"/>${steli.join('')}<path class="cl-asfalto" d="${strada}"/><path class="cl-tratti" d="${strada}"/>`
      + `<circle class="cl-faro" r="${Math.round(Math.min(230, W * .28))}" fill="url(#cl-sole)"/>`
      + `<path class="cl-scia" d="${strada}" stroke-dasharray="${tutta}" stroke-dashoffset="${tutta}"/><path class="cl-luce" d="${strada}" stroke-dasharray="${tutta}" stroke-dashoffset="${tutta}"/>`
      + `${versi}<circle class="cl-rotonda" cx="${r1(capoVia[0])}" cy="${r1(capoVia[1])}" r="9"/><circle class="cl-rotonda cl-arrivo" cx="${r1(fine[0])}" cy="${r1(fine[1])}" r="12"/>${monumentiSvg}</svg>`;
    m = { W, H, L, punto, tutta, luci: [...terra.querySelectorAll('.cl-scia,.cl-luce')], faro: terra.querySelector('.cl-faro'), steli: [...terra.querySelectorAll('.cl-stelo')] };
    posa(qui, qui, false);
    misuraFoglio();
  };

  // ——— il foglio: telefono a sinistra, testo e frecce a destra; alto quanto il telefono ———
  const misuraFoglio = () => {
    const Hv = innerHeight, capo = document.querySelector('.testata')?.offsetHeight || 70, ARIA = 20, LATO = 24, FRA = 26;
    const Wd = dentro.clientWidth || Math.min(innerWidth, 880);
    foglio.classList.toggle('cl-grande', Wd >= 760);
    let tw = Math.round(Math.min(250, Math.max(184, (Hv - capo) * .272))), alta = 0, H = 0;
    const col = () => Wd - 2 * LATO - tw - FRA;
    const peggio = () => { metro.style.width = `${col()}px`; return Math.max(...luoghi.map(l => { riempi(metro.children, l.v); return metro.offsetHeight; })); };
    for (;;) {
      alta = peggio(); H = Math.round(Math.max(tw * 1.95, 48 + 12 + alta + 12 + 58) + 2 * ARIA);
      if (H <= Hv - capo - 120 || tw <= 150) break;
      tw -= 8;
    }
    H = Math.min(H, Hv - capo);
    foglio.style.height = `${H}px`;
    [['--tw', tw], ['--ty', (H - tw * 1.95) / 2], ['--col', col()]].forEach(([k, v]) => px(foglio, k, v));
    telefono.style.width = `${tw}px`; telefono.style.height = `${r1(tw * 1.95)}px`; telefono.style.fontSize = `${r1(tw / 18)}px`;
    f = { capo, Hv, H };
    if (aperto) { riempi(scheda.children, luoghi[qui].v); porta(false); }
  };

  // ——— il disco con gli occhiali e la strada accesa ———
  const dove2 = g => `translate(${r1(m.L[g].x)}px,${r1(m.L[g].y)}px)`;
  const posa = (da, a, mosso) => {
    if (!m.L.length) return;
    const A = m.L[da], Z = m.L[a];
    segna.style.transform = dove2(a);
    m.luci.forEach(p => p.setAttribute('stroke-dashoffset', r1(m.tutta - Z.s)));
    m.faro.setAttribute('transform', `translate(${r1(Z.x)} ${r1(Z.y)})`);
    bottoni.forEach((b, j) => b.classList.toggle('cl-qui', j === a));
    m.steli.forEach(p => p.classList.toggle('cl-qui', +p.dataset.g === a));
    mini.querySelectorAll('.cl-mv-nodo').forEach(c => c.classList.toggle('cl-qui', +c.dataset.j === luoghi[a].i));
    vai6.forEach((b, j) => b.classList.toggle('cl-qui', j === luoghi[a].i));
    if (!mosso || fermo.matches || da === a) return;
    // viaggia lungo la strada, tornanti compresi
    const n = Math.max(2, Math.min(70, Math.round(Math.abs(Z.s - A.s) / 24))), passi = [];
    for (let j = 0; j <= n; j++) { const p = m.punto(A.s + (Z.s - A.s) * j / n); passi.push({ transform: `translate(${r1(p[0])}px,${r1(p[1])}px)` }); }
    segna.animate(passi, { duration: 380 + Math.min(520, Math.abs(Z.s - A.s) * .5), easing: 'cubic-bezier(.4,0,.2,1)' });
  };

  // ——— lo scorrimento che accompagna: si muove solo se il luogo aperto non si vede sopra il foglio ———
  const cima = () => mappa.getBoundingClientRect().top + scrollY;
  const scorri = (y, piano = true) => {
    const max = document.documentElement.scrollHeight - innerHeight, meta = Math.max(0, Math.min(max, Math.round(y)));
    guidato = performance.now() + 1100;
    if (Math.abs(scrollY - meta) > 1) scrollTo({ top: meta, behavior: piano && !fermo.matches ? 'smooth' : 'instant' });
  };
  const porta = piano => {
    const l = m.L[qui], c = cima() - scrollY, libero = f.Hv - f.H - f.capo;
    if (c + l.su >= f.capo + 10 && c + l.giu <= f.Hv - f.H - 12) return;
    scorri(cima() + (l.su + l.giu) / 2 - f.capo - libero * .5, piano);
  };
  const vaiAlQuartiere = i => {
    scorri(cima() + +titoli[i].dataset.y - f.capo - 16);
    titoli[i].focus({ preventScroll: true });
    if (!fermo.matches) titoli[i].firstChild.animate([{ transform: 'none' }, { transform: 'scale(1.16)' }, { transform: 'none' }], { duration: 700, delay: 250, easing: 'ease-in-out' });
  };

  // ——— il telefono recita la voce una volta, poi resta fermo sull'ultima scena ———
  const mostra = html => {
    telefono.innerHTML = html;
    const avviso = /class="schermo avviso/.test(html);
    telefono.classList.toggle('allarme', avviso && !fermo.matches);
    foglio.classList.toggle('cl-pericolo', avviso && !/class="schermo avviso giallo/.test(html));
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
    linea.innerHTML = a.voci.map((v, k) => `<i class="cl-pin ${v.stato}${k < l.k ? ' cl-fatto' : ''}${k === l.k ? ' cl-ora' : ''}"></i>`).join('');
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
    const gia = aperto;
    aperto = true;
    foglio.classList.add('cl-aperto'); mappa.classList.add('cl-sotto');
    foglio.inert = false;
    scheda.setAttribute('aria-live', 'polite');
    vai(g, 0, !gia);
    porta(true);
    if (fuoco) titolo.focus({ preventScroll: true });
  };
  const chiudi = (fuoco = true) => {
    if (!aperto) return;
    aperto = false;
    clearTimeout(orologio);
    scheda.removeAttribute('aria-live');
    const dentroIlFoglio = foglio.contains(document.activeElement);
    foglio.classList.remove('cl-aperto', 'cl-pericolo'); mappa.classList.remove('cl-sotto');
    foglio.inert = true;
    if (fuoco || dentroIlFoglio) bottoni[qui].focus({ preventScroll: true });
  };
  // Avanti e indietro lungo la strada: finito un quartiere si entra nel vicino, dopo l'ultimo luogo si ricomincia.
  const passo = verso => { if (!aperto) return; vai((qui + verso + T) % T, verso); porta(true); };
  prima.addEventListener('click', () => passo(-1));
  dopo.addEventListener('click', () => passo(1));
  torna.addEventListener('click', () => chiudi());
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
  addEventListener('keydown', e => { if (aperto && e.key === 'Escape' && mio.matches && !foglio.contains(e.target)) chiudi(); });

  // Sul foglio il dito di lato cambia luogo; in verticale scorre sempre la pagina.
  let dito = null;
  foglio.addEventListener('pointerdown', e => { dito = e.button || e.target.closest('button') ? null : { x: e.clientX, y: e.clientY }; });
  foglio.addEventListener('pointerup', e => {
    const d = dito; dito = null; if (!d) return;
    const dx = e.clientX - d.x, dy = e.clientY - d.y;
    if (Math.abs(dx) > 44 && Math.abs(dx) > 1.6 * Math.abs(dy)) passo(dx < 0 ? 1 : -1);
  });
  foglio.addEventListener('pointercancel', () => { dito = null; });
  // Se porti via la pagina e sopra il foglio di mappa non ne resta, il foglio si chiude da solo.
  addEventListener('scroll', () => {
    if (!aperto || performance.now() < guidato) return;
    const r = mappa.getBoundingClientRect();
    if (Math.min(r.bottom, f.Hv - f.H) - Math.max(r.top, f.capo) < 90) chiudi(false);
  }, { passive: true });
  addEventListener('scrollend', () => { guidato = 0; });

  // Fuori vista si ferma tutto, e il foglio non resta aperto su un'altra parte della pagina.
  new IntersectionObserver(e => {
    vista = e.at(-1).isIntersecting && !document.hidden;
    mappa.classList.toggle('cl-dorme', !vista);
    if (!e.at(-1).isIntersecting && aperto && performance.now() > guidato) chiudi(false);
  }).observe(mappa);
  document.addEventListener('visibilitychange', () => { if (document.hidden) { clearTimeout(orologio); mappa.classList.add('cl-dorme'); } else { mappa.classList.toggle('cl-dorme', !vista); parti(false); } });
  fermo.addEventListener('change', () => parti(false));

  let w = 0, h = 0;
  const rifai = () => {
    if (!mio.matches) { chiudi(false); return; }
    if (!rete.clientWidth) return;
    if (rete.clientWidth !== w) { w = rete.clientWidth; h = innerHeight; misura(); } else if (innerHeight !== h) { h = innerHeight; misuraFoglio(); }
  };
  new ResizeObserver(rifai).observe(rete);
  addEventListener('resize', rifai);
  mio.addEventListener('change', rifai);
  document.fonts?.ready.then(() => { w = 0; rifai(); });
  rifai();
}
