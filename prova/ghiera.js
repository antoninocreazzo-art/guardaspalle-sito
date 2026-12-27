'use strict';
// «La ghiera». Solo sui telefoni in verticale. Un solo livello: una ghiera in basso, sotto il pollice.
// Sulla corona stanno i sei argomenti, sull'anello interno le 31 voci. Girandola, il telefono disegnato recita la voce scelta.
// Ogni gesto ha un comando che fa lo stesso: le due frecce, i nomi degli argomenti, i tasti freccia della tastiera.
{
  const sezione = document.querySelector('.mappa'), rete = sezione.querySelector('.rete');
  const scene = globalThis.sceneMappa, argomenti = globalThis.argomentiMappa;
  const piccolo = matchMedia('(max-width: 639px) and (min-height: 481px)'), fermo = matchMedia('(prefers-reduced-motion: reduce)');
  const fa = (tag, classe = '', dentro = '') => { const e = document.createElement(tag); e.className = classe; e.innerHTML = dentro; if (tag === 'button') e.type = 'button'; return e; };
  const STATI = { solo: 'Lavora da solo', accendi: 'Lo accendi tu', usi: 'Lo usi quando serve', domani: 'In arrivo' };
  const freccia = verso => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${verso < 0 ? 'M15 4l-8 8 8 8' : 'M9 4l8 8-8 8'}" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  // Le voci in fila, una dopo l'altra; tra un argomento e l'altro resta un posto vuoto sull'anello.
  const voci = [], inizio = [];
  let posto = 0;
  argomenti.forEach((a, i) => {
    inizio.push(voci.length);
    a.voci.forEach((v, k) => voci.push({ ...v, arg: i, k, posto: posto++, corpo: v.testo.replace(/\s*<b>[^<]*<\/b>\s*$/, '') }));
    posto++;
  });
  const POSTI = posto, PASSO = 360 / POSTI, SPICCHIO = 30;

  const mappa = fa('div', 'm1 segue');
  mappa.setAttribute('role', 'group'); mappa.setAttribute('aria-label', 'Tutte le funzioni, una alla volta');
  const cerchi = fa('div', 'm1-cerchi', '<i></i><i></i><i></i><b class="m1-onda"></b>'); cerchi.setAttribute('aria-hidden', 'true');
  const telefono = fa('div', 'tel m1-tel'); telefono.setAttribute('aria-hidden', 'true');
  const bagliore = fa('div', 'm1-bagliore'); bagliore.setAttribute('aria-hidden', 'true');
  const scheda = fa('div', 'm1-scheda'), dove = fa('p', 'm1-dove'), titolo = fa('h3', 'm1-titolo'), testo = fa('p', 'm1-testo'), stato = fa('p', 'm1-stato');
  scheda.append(dove, titolo, testo, stato);
  const metro = fa('div', 'm1-scheda m1-metro', '<p class="m1-dove"></p><h3 class="m1-titolo"></h3><p class="m1-testo"></p><p class="m1-stato"></p>'); metro.setAttribute('aria-hidden', 'true');
  const filo = fa('div', 'm1-filo', '<svg aria-hidden="true"><path/></svg>');

  const ghiera = fa('div', 'm1-ghiera');
  const disco = fa('div', 'm1-disco'), corona = fa('div', 'm1-corona'), anello = fa('div', 'm1-anello');
  anello.setAttribute('aria-hidden', 'true'); disco.setAttribute('aria-hidden', 'true');
  // Sulla corona i sei argomenti sono scritti due volte: così gira senza fine.
  const nomi = [...argomenti, ...argomenti].map((a, j) => {
    const b = fa('button', 'm1-arg', `<span>${a.nome}</span>`);
    b.style.setProperty('--t', `${j * SPICCHIO}deg`);
    b.addEventListener('click', () => { tocca(); vai(inizio[j % 6]); });
    corona.append(b); return b;
  });
  const tacche = voci.map(v => { const t = fa('i', `m1-tacca ${v.stato}`); t.style.setProperty('--t', `${(v.posto * PASSO).toFixed(3)}deg`); anello.append(t); return t; });
  const cursore = fa('div', 'm1-cursore');
  cursore.tabIndex = 0; cursore.setAttribute('role', 'slider'); cursore.setAttribute('aria-label', 'Scegli una voce');
  cursore.setAttribute('aria-valuemin', 1); cursore.setAttribute('aria-valuemax', voci.length);
  const lente = fa('i', 'm1-lente'), indice = fa('i', 'm1-indice', '<svg viewBox="0 0 64 34"><use href="#occhiali"/></svg>');
  lente.setAttribute('aria-hidden', 'true'); indice.setAttribute('aria-hidden', 'true');
  const prima = fa('button', 'm1-freccia m1-prima', freccia(-1)), dopo = fa('button', 'm1-freccia m1-dopo', freccia(1)), ferma = fa('button', 'm1-ferma', 'Ferma');
  prima.setAttribute('aria-label', 'Voce prima'); dopo.setAttribute('aria-label', 'Voce dopo');
  ghiera.append(disco, corona, anello, cursore, lente, indice, prima, ferma, dopo);
  mappa.append(cerchi, bagliore, telefono, scheda, metro, filo, ghiera);
  rete.prepend(mappa);
  const guida = fa('p', 'guida m1-guida', 'Tocca la freccia gialla o gira la ghiera: il telefono ti fa vedere che cosa succede.');
  sezione.querySelector('.intro').append(guida);
  sezione.classList.add('con-m1');
  ferma.hidden = fermo.matches;

  let qui = 0, giro = !fermo.matches, vista = false, orologio = 0, attesa = 0;
  let angolo = 0, angCorona = 0, m = {}, trascina = null;
  const curva = 'cubic-bezier(.2,.8,.2,1)';

  // Le misure si calcolano dallo spazio che c'è: la mappa sta sempre in uno schermo.
  const misura = () => {
    const W = mappa.clientWidth, H0 = Math.round(Math.min(680, Math.max(480, innerHeight - 66)));
    const R = Math.round(Math.min(300, Math.max(228, W * .71))), D = 176;
    mappa.classList.remove('m1-fitto'); mappa.classList.toggle('m1-largo', W >= 440);
    let H = H0, tw = Math.round(Math.min(212, W * .5, (H - D - 50) / 1.95)), alta = 0;
    // Sui telefoni stretti il titolo sta sopra, a tutta larghezza; sotto, il telefono e accanto il testo.
    const alto = W < 440, testa = { h: 0, t: 0 };
    mappa.classList.toggle('m1-alto', alto);
    metro.style.setProperty('--ht', '0px');
    if (alto) {
      metro.style.width = `${W - 24}px`;
      testa.t = Math.max(...voci.map(v => { riempi(metro.children, v); return metro.children[1].offsetHeight; }));
      testa.h = metro.children[0].offsetHeight + 4 + testa.t + 10;
      tw = Math.round(Math.max(128, Math.min(212, W - 38 - (W < 350 ? 146 : 178), (H - D - 46 - testa.h) / 1.95)));
    }
    const colonna = () => alto ? W - 24 : W - tw - 12 - 16 - 12;
    const peggio = () => { metro.style.width = `${colonna()}px`; mappa.style.setProperty('--tw', `${tw}px`); metro.style.setProperty('--ht', `${testa.t}px`); return Math.max(...voci.map(v => { riempi(metro.children, v); return metro.offsetHeight; })); };
    // Se il testo più lungo non entra accanto al telefono, il telefono si stringe un poco; poi le righe; solo alla fine la mappa si allunga.
    const posto = () => H - D - 58;
    for (;;) { alta = peggio(); if (alto || alta <= posto() || tw <= 150) break; tw -= 6; }
    if (alta > posto()) { mappa.classList.add('m1-fitto'); alta = peggio(); }
    if (alta > posto()) H = alta + D + 58;
    const th = tw * 1.95, spazio = H - D - 34, ty = alto ? 8 + testa.h : Math.max(8, Math.round((spazio - th) / 2));
    m = { W, H, R, D, tw, th, ty, rt: R - 82 };
    mappa.style.height = `${H}px`;
    [['--R', R], ['--D', D], ['--rt', m.rt], ['--tw', tw], ['--ty', ty], ['--ht', testa.t], ['--sy', alto ? 8 : Math.max(6, Math.min(ty + 4, H - D - 50 - alta))], ['--col', colonna()]].forEach(([k, v]) => mappa.style.setProperty(k, `${v}px`));
    telefono.style.cssText = `width:${tw}px;height:${th}px;font-size:${tw / 18}px`;
    // Il filo a puntini dagli occhiali al telefono.
    const x0 = W / 2, y0 = H - D - 44, x1 = 12 + tw * .62, y1 = ty + th + 3;
    filo.firstChild.setAttribute('viewBox', `0 0 ${W} ${H}`);
    filo.querySelector('path').setAttribute('d', `M${x0} ${y0}C${x0} ${y0 - 16} ${x1} ${y1 + 20} ${x1} ${y1}`);
  };
  const riempi = ([d, t, x, s], v) => {
    const a = argomenti[v.arg];
    d.innerHTML = `${a.nome} <span>${v.k + 1} di ${a.voci.length}</span>`; t.textContent = v.nome; x.innerHTML = v.corpo;
    s.className = `m1-stato ${v.stato}`; s.textContent = STATI[v.stato];
  };

  const gira = (subito = false) => {
    const t = subito || fermo.matches ? 'none' : '';
    anello.style.transition = corona.style.transition = t;
    anello.style.transform = `rotate(${angolo.toFixed(3)}deg)`;
    corona.style.transform = `rotate(${angCorona.toFixed(3)}deg)`;
  };
  const vicino = (ora, meta, giroIntero) => meta + Math.round((ora - meta) / giroIntero) * giroIntero;
  // Che cosa si accende sulla ghiera: la tacca, il nome dell'argomento e i suoi due vicini.
  const accendi = v => {
    const a = voci[v].arg;
    tacche.forEach((t, i) => { t.classList.toggle('ora', i === v); t.classList.toggle('sua', voci[i].arg === a && Math.abs(i - v) <= 2); });
    angCorona = vicino(angCorona, -a * SPICCHIO, 180);
    const davanti = ((Math.round(-angCorona / SPICCHIO) % 12) + 12) % 12;
    nomi.forEach((b, j) => {
      const d = Math.min((j - davanti + 12) % 12, (davanti - j + 12) % 12);
      b.classList.toggle('ora', d === 0); b.classList.toggle('via', d > 1);
      b.tabIndex = d <= 1 ? 0 : -1;
      d <= 1 ? b.removeAttribute('aria-hidden') : b.setAttribute('aria-hidden', 'true');
      d === 0 ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current');
      b.setAttribute('aria-label', d === 0 ? `Argomento: ${argomenti[j % 6].nome}, ${argomenti[j % 6].voci.length} voci. Torna alla prima` : `Vai all'argomento ${argomenti[j % 6].nome}`);
    });
  };

  const mostra = html => {
    telefono.innerHTML = html;
    const avviso = /class="schermo avviso/.test(html);
    telefono.classList.toggle('allarme', avviso);
    mappa.classList.toggle('m1-pericolo', avviso && !/class="schermo avviso giallo/.test(html));
  };
  const recita = i => {
    clearTimeout(orologio);
    const passi = scene[voci[qui].id], ultimo = i === passi.length - 1;
    mostra(passi[i]);
    if (!vista || fermo.matches || !giro) return;
    if (!ultimo) orologio = setTimeout(recita, i ? 4200 : 1500, i + 1);
    else orologio = setTimeout(() => vai((qui + 1) % voci.length, 1, true), Math.max(7500, attesa - performance.now()));
  };
  // Dopo un tocco il giro aspetta: niente si sposta mentre la persona legge.
  const tocca = () => { attesa = performance.now() + 14000; };
  const parti = () => recita(fermo.matches || !giro ? scene[voci[qui].id].length - 1 : 0);

  const vai = (v, verso = 0, daSola = false) => {
    const cambia = v !== qui, argPrima = voci[qui].arg;
    qui = v;
    angolo = vicino(angolo, -voci[v].posto * PASSO, 360);
    accendi(v); gira();
    riempi(scheda.children, voci[v]);
    cursore.setAttribute('aria-valuenow', v + 1);
    cursore.setAttribute('aria-valuetext', `${argomenti[voci[v].arg].nome}, voce ${voci[v].k + 1} di ${argomenti[voci[v].arg].voci.length}: ${voci[v].nome}. ${STATI[voci[v].stato]}`);
    scheda.setAttribute('aria-live', daSola ? 'off' : 'polite');
    parti();
    if (fermo.matches || !cambia && !verso) return;
    const dx = (verso || 1) * 14;
    scheda.animate([{ opacity: 0, transform: `translateX(${dx}px)` }, { opacity: 1, transform: 'none' }], { duration: 320, easing: curva });
    telefono.firstElementChild?.animate([{ opacity: .15, transform: `translateX(${verso * 16}%) scale(.97)` }, { opacity: 1, transform: 'none' }], { duration: 300, easing: curva });
    cerchi.lastChild.animate([{ opacity: .55, transform: 'scale(.72)' }, { opacity: 0, transform: 'scale(1.5)' }], { duration: argPrima === voci[v].arg ? 700 : 1000, easing: 'ease-out' });
  };
  const passo = verso => { tocca(); vai((qui + verso + voci.length) % voci.length, verso); };
  const salta = verso => { tocca(); vai(inizio[(voci[qui].arg + verso + 6) % 6], verso); };
  prima.addEventListener('click', () => passo(-1));
  dopo.addEventListener('click', () => passo(1));
  ferma.addEventListener('click', () => {
    giro = !giro; ferma.textContent = giro ? 'Ferma' : 'Riprendi'; mappa.classList.toggle('m1-fermo', !giro);
    attesa = 0; clearTimeout(orologio); if (giro) recita(0); else parti();
  });
  cursore.addEventListener('keydown', e => {
    const mossa = { ArrowRight: () => passo(1), ArrowUp: () => passo(1), ArrowLeft: () => passo(-1), ArrowDown: () => passo(-1), PageUp: () => salta(1), PageDown: () => salta(-1), Home: () => { tocca(); vai(0); }, End: () => { tocca(); vai(voci.length - 1); } }[e.key];
    if (mossa) { e.preventDefault(); mossa(); }
  });

  // Il pollice gira la ghiera di lato; in verticale scorre sempre la pagina (touch-action: pan-y).
  const voceA = ang => {
    const p = (((-ang / PASSO) % POSTI) + POSTI) % POSTI;
    let meglio = 0, dist = 99;
    voci.forEach((v, i) => { const d = Math.min(Math.abs(v.posto - p), POSTI - Math.abs(v.posto - p)); if (d < dist) { dist = d; meglio = i; } });
    return meglio;
  };
  ghiera.addEventListener('pointerdown', e => {
    if (e.button || e.target.closest('.m1-freccia, .m1-ferma')) return;
    trascina = { x: e.clientX, y: e.clientY, a0: angolo, mosso: false, t: performance.now(), vx: 0, px: e.clientX, sotto: qui, bersaglio: e.target };
  });
  ghiera.addEventListener('pointermove', e => {
    const d = trascina; if (!d) return;
    const dx = e.clientX - d.x, ora = performance.now();
    if (!d.mosso && Math.abs(dx) < 7) return;
    if (!d.mosso) { d.mosso = true; clearTimeout(orologio); mappa.classList.add('m1-gira'); }
    d.vx = .6 * d.vx + .4 * (e.clientX - d.px) / Math.max(1, ora - d.t); d.px = e.clientX; d.t = ora;
    angolo = d.a0 + dx / m.rt * 180 / Math.PI;
    const sotto = voceA(angolo);
    if (sotto !== d.sotto) {
      d.sotto = sotto; accendi(sotto);
      riempi(scheda.children, voci[sotto]); scheda.setAttribute('aria-live', 'off');
      try { navigator.vibrate?.(4); } catch { /* senza vibrazione va lo stesso */ }
    }
    gira(true); corona.style.transition = '';
  });
  const lascia = e => {
    const d = trascina; trascina = null; if (!d) return;
    mappa.classList.remove('m1-gira');
    if (!d.mosso) {
      // Un tocco sull'anello: la tacca toccata va sotto la lente.
      if (e.type !== 'pointerup' || d.bersaglio !== cursore) return;
      const r = disco.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      const raggio = Math.hypot(e.clientX - cx, e.clientY - cy);
      if (Math.abs(raggio - m.rt) > 30) return;
      const v = voceA(angolo - Math.atan2(e.clientX - cx, cy - e.clientY) * 180 / Math.PI);
      if (v !== qui) { tocca(); vai(v, v > qui ? 1 : -1); }
      return;
    }
    // Chi trascina non deve far scattare anche il bottone che ha sotto il dito.
    const zitto = c => { c.stopPropagation(); c.preventDefault(); };
    addEventListener('click', zitto, { capture: true, once: true });
    setTimeout(() => removeEventListener('click', zitto, true), 350);
    const lancio = e.type === 'pointerup' ? Math.max(-34, Math.min(34, d.vx * 150 / m.rt * 180 / Math.PI)) : 0;
    const v = voceA(angolo + lancio);
    tocca(); const stessa = v === qui; vai(v, v > qui ? 1 : v < qui ? -1 : 0); if (stessa) riempi(scheda.children, voci[v]);
  };
  ghiera.addEventListener('pointerup', lascia);
  ghiera.addEventListener('pointercancel', lascia);

  // Fuori vista si ferma tutto.
  let visto = false;
  new IntersectionObserver(e => {
    vista = e.at(-1).isIntersecting && !document.hidden;
    mappa.classList.toggle('m1-dorme', !vista);
    if (!vista) { clearTimeout(orologio); return; }
    parti();
    // La prima volta la ghiera dà un colpetto: fa capire che gira.
    if (!visto && !fermo.matches) { visto = true; anello.animate([{ transform: `rotate(${angolo}deg)` }, { transform: `rotate(${angolo - 7}deg)` }, { transform: `rotate(${angolo + 3}deg)` }, { transform: `rotate(${angolo}deg)` }], { duration: 900, delay: 500, easing: 'ease-in-out' }); }
  }, { threshold: .35 }).observe(mappa);
  document.addEventListener('visibilitychange', () => { if (document.hidden) clearTimeout(orologio); else if (vista) parti(); });
  fermo.addEventListener('change', () => { giro = !fermo.matches; ferma.hidden = fermo.matches; ferma.textContent = 'Ferma'; mappa.classList.remove('m1-fermo'); gira(true); parti(); });

  let w = 0, h = 0;
  const rifai = () => {
    if (!piccolo.matches || !mappa.clientWidth || mappa.clientWidth === w && innerHeight === h) return;
    w = mappa.clientWidth; h = innerHeight; misura(); riempi(scheda.children, voci[qui]); accendi(qui); gira(true);
  };
  new ResizeObserver(rifai).observe(rete);
  addEventListener('resize', rifai);
  piccolo.addEventListener('change', rifai);
  document.fonts?.ready.then(() => { w = 0; rifai(); });
  accendi(0); riempi(scheda.children, voci[0]); mostra(scene[voci[0].id].at(-1)); rifai();
  cursore.setAttribute('aria-valuenow', 1); cursore.setAttribute('aria-valuetext', `${argomenti[0].nome}, voce 1 di ${argomenti[0].voci.length}: ${voci[0].nome}. ${STATI[voci[0].stato]}`);
}
