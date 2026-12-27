'use strict';
// La mappa sui telefoni: una costellazione. Tre livelli: gli argomenti intorno al telefono, le voci di un argomento, una voce.
{
  const sezione = document.querySelector('.mappa'), scene = globalThis.sceneMappa;
  const piccolo = matchMedia('(max-width: 639px) and (min-height: 481px)'), fermo = matchMedia('(prefers-reduced-motion: reduce)');
  const NS = 'http://www.w3.org/2000/svg';
  const fa = (tag, classe = '', dentro = '') => { const e = document.createElement(tag); e.className = classe; e.innerHTML = dentro; if (tag === 'button') e.type = 'button'; return e; };
  const disegni = {
    Telefonate: '<path d="M6 3h3l2 5-2.500 1.500a11 11 0 0 0 6 6L16 13l5 2v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3z"/>',
    Messaggi: '<path d="M4 4h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1h-9l-5 4v-4H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM8 9h8M8 12.500h5"/>',
    Soldi: '<path d="M18 6.500A7 7 0 1 0 18 17.500M3.500 10.500H13M3.500 13.500H12"/>',
    'Il telefono': '<path d="M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM10.500 18.500h3"/>',
    'Quando hai un dubbio': '<path d="M8 8.500a4 4 0 1 1 5.700 3.600c-1.200.6-1.700 1.300-1.700 2.900M12 19v.1"/>',
    'Su misura': '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
  };
  const icona = nome => `<svg class="disegno" viewBox="0 0 24 24" aria-hidden="true">${disegni[nome]}</svg>`;
  const argomenti = [...sezione.querySelectorAll('.gruppo')].map(g => ({
    nome: g.querySelector('h3').textContent,
    voci: [...g.querySelectorAll('ul > li')].map(li => ({ id: li.firstElementChild.dataset.f, stato: li.classList[0], nome: li.firstElementChild.textContent, testo: li.querySelector('p').innerHTML })),
  }));

  globalThis.argomentiMappa = argomenti;

  const cielo = fa('div', 'cielo segue'), palco = fa('div', 'palco-cielo'), barra = fa('div', 'barra-cielo');
  const fili = document.createElementNS(NS, 'svg'); fili.setAttribute('aria-hidden', 'true');
  const telefono = fa('div', 'tel tel-cielo'); telefono.setAttribute('aria-hidden', 'true');
  const nodi = argomenti.map((a, i) => {
    const n = fa('button', 'nodo', `<span class="orbita" aria-hidden="true">${a.voci.map((v, k) => `<i class="perla ${v.stato}" style="--a:${k * 360 / a.voci.length}deg"></i>`).join('')}</span><span class="disco"><span>${a.nome}</span></span>`);
    n.setAttribute('aria-label', `${a.nome}, ${a.voci.length} voci`);
    n.addEventListener('click', () => vai(1, i));
    return n;
  });
  const indietro = fa('button', 'torna'), titolo = fa('p', 'titolo-cielo'); titolo.tabIndex = -1;
  const elenco = fa('ul', 'voci-cielo'), testo = fa('p', 'testo-cielo');
  const prima = fa('button', 'freccia prima', '‹'), dopo = fa('button', 'freccia poi', '›');
  prima.setAttribute('aria-label', 'Voce prima'); dopo.setAttribute('aria-label', 'Voce dopo');
  const ferma = fa('button', 'ferma-cielo', 'Ferma'), guida = fa('p', 'guida-cielo'), rivedi = fa('button', 'rivedi-cielo', 'Rivedi');
  // Il tasto per tornare sta in basso con gli altri comandi: ci si arriva con il pollice, tenendo il telefono con una mano.
  palco.append(fili, ...nodi, telefono, elenco, titolo, testo, prima, dopo);
  barra.append(indietro, ferma, guida, rivedi);
  cielo.append(palco, barra);
  sezione.querySelector('.rete').prepend(cielo);
  sezione.classList.add('con-cielo');
  ferma.hidden = fermo.matches;

  let livello = 0, arg = 0, voce = 0, acceso = 0, giro = !fermo.matches, vista = false, orologio = 0, m = {};
  const durata = ms => fermo.matches ? 1 : ms;
  const curva = 'cubic-bezier(.2,.8,.2,1)';

  // Le misure: tutto si calcola dallo spazio che c'è, così la mappa sta sempre in uno schermo.
  const misura = () => {
    const W = palco.clientWidth, H = palco.clientHeight, L = Math.min(W, 440), lato = (W - L) / 2;
    // Gli argomenti girano intorno al telefono: tre sopra e tre sotto, quelli di lato scendono lungo i suoi fianchi.
    const p = 6, R = Math.round(Math.min(66, (L - 8) / 6 - p - 1, .112 * H)), g = R + p + 2;
    const su = g + 1, w0 = Math.min((H - 4 * g - 26) / 1.95, .4 * L), cima = (H - w0 * 1.95) / 2;
    // Il fianco: il cerchio esterno scende finché resta staccato dal telefono e dal cerchio di mezzo.
    const fianco = L / 2 - w0 / 2 >= 2 * g + 4 ? cima + g : cima - Math.sqrt(Math.max(0, (g - 1) ** 2 - Math.max(0, L / 2 - w0 / 2 - g - 1) ** 2)) + 2;
    const lontano = Math.max(su, Math.min(fianco, H / 2 - g - 12));
    const posti = [[g + 2, lontano], [L / 2, su], [L - g - 2, lontano], [g + 2, H - lontano], [L / 2, H - su], [L - g - 2, H - lontano]].map(([x, y]) => [x + lato, y]);
    m = { W, H, R, posti, w0, largo: W >= 440, base: Math.min((H - 64) / 1.95, 232) };
    palco.style.setProperty('--r', `${R}px`);
    telefono.style.cssText = `--w:${m.base}px;width:${m.base}px;height:${m.base * 1.95}px;font-size:${m.base / 18}px`;
    nodi.forEach((n, i) => { n.style.left = `${posti[i][0] - R}px`; n.style.top = `${posti[i][1] - R}px`; });
    fili.setAttribute('viewBox', `0 0 ${W} ${H}`);
  };
  const mettiTelefono = (x, y, w, subito) => {
    m.tel = { x, y, w };
    telefono.style.transition = subito || fermo.matches ? 'none' : `transform .46s ${curva}`;
    telefono.style.transform = `translate(${x - m.base / 2}px,${y - m.base * 1.95 / 2}px) scale(${w / m.base})`;
  };
  const traccia = (d, i) => { const l = document.createElementNS(NS, 'path'); l.setAttribute('d', d); l.setAttribute('pathLength', '100'); l.dataset.i = i; fili.append(l); return l; };

  const occhi = i => {
    const [x, y] = m.posti[i], d = Math.hypot(x - m.W / 2, y - m.H / 2) || 1;
    return `<div class="schermo sguardo"><svg class="occhi-cielo" viewBox="0 0 64 34"><g fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round"><circle cx="16" cy="20" r="10.500"/><circle cx="48" cy="20" r="10.500"/><path d="M26.500 18q5.500-4.500 11 0M8 13 2 6M56 13l6-7"/></g><g class="pupille-cielo" fill="currentColor" style="--gx:${((x - m.W / 2) / d * 5).toFixed(2)};--gy:${((y - m.H / 2) / d * 5).toFixed(2)}"><circle cx="16" cy="20" r="3.600"/><circle cx="48" cy="20" r="3.600"/></g></svg>${icona(argomenti[i].nome)}</div>`;
  };
  const mostra = html => { telefono.innerHTML = html; telefono.classList.toggle('allarme', /class="schermo avviso/.test(html)); };

  // Che cosa si muove da solo, livello per livello. Il giro non cambia mai livello: niente si sposta sotto il dito.
  const illumina = i => {
    acceso = i;
    if (livello === 0) {
      nodi.forEach((n, k) => n.classList.toggle('acceso', k === i));
      const pupille = telefono.querySelector('.pupille-cielo');
      if (pupille) { // gli occhi si spostano senza ridisegnarsi
        const nuovo = fa('div', '', occhi(i)), p = nuovo.querySelector('.pupille-cielo');
        pupille.style.cssText = p.style.cssText;
        telefono.querySelector('.disegno').replaceWith(nuovo.querySelector('.disegno'));
      } else mostra(occhi(i));
    } else [...elenco.children].forEach((li, k) => { li.classList.toggle('accesa', k === i); if (k === i) mostra(scene[argomenti[arg].voci[k].id].at(-1)); });
    fili.querySelectorAll('path').forEach(l => l.classList.toggle('viva', +l.dataset.i === i));
    const viva = fili.querySelector('.viva'); if (viva) fili.append(viva);
  };
  const recita = i => {
    clearTimeout(orologio);
    const passi = scene[argomenti[arg].voci[voce].id];
    mostra(passi[i]);
    if (!vista || fermo.matches || !giro && i === passi.length - 1) return;
    if (i + 1 < passi.length) orologio = setTimeout(recita, i ? 4200 : 1500, i + 1);
    else if (giro) orologio = setTimeout(recita, 6500, 0);
  };
  const batti = (attesa = 0) => {
    clearTimeout(orologio);
    if (livello === 2) { recita(fermo.matches ? scene[argomenti[arg].voci[voce].id].length - 1 : 0); return; }
    if (!giro || !vista) return;
    orologio = setTimeout(() => { illumina((acceso + 1) % (livello ? argomenti[arg].voci.length : 6)); batti(); }, attesa || (livello ? 3200 : 2400));
  };

  const vola = (perle, da) => perle.forEach((p, i) => {
    if (!da[i] || fermo.matches) return;
    const r = p.getBoundingClientRect();
    p.animate([{ transform: `translate(${da[i].x - r.x}px,${da[i].y - r.y}px)` }, { transform: 'none' }], { duration: 440, delay: i * 25, easing: curva, fill: 'backwards' });
  });
  const punti = q => [...q].map(p => p.getBoundingClientRect());

  const disegna = (prec = livello, subito = false) => {
    const { W, H } = m, a = argomenti[arg];
    const da = prec === 0 ? punti(nodi[arg].querySelectorAll('.perla')) : [];
    palco.dataset.livello = livello; cielo.classList.toggle('fermo', !giro);
    nodi.forEach((n, i) => { n.inert = livello > 0; n.classList.toggle('scelto', livello > 0 && i === arg); });
    elenco.inert = livello !== 1;
    fili.innerHTML = '';
    rivedi.hidden = livello !== 2; prima.hidden = dopo.hidden = testo.hidden = livello !== 2; indietro.hidden = titolo.hidden = livello === 0;
    if (livello === 0) {
      mettiTelefono(W / 2, H / 2, m.w0, subito);
      m.posti.forEach(([x, y], i) => {
        const dx = W / 2 - x, dy = H / 2 - y, d = Math.hypot(dx, dy), k = (m.R + 9) / d;
        traccia(`M${W / 2} ${H / 2}L${x + dx * k} ${y + dy * k}`, i);
      });
      telefono.innerHTML = ''; illumina(prec ? arg : acceso % 6);
      guida.textContent = 'Tocca un argomento';
    } else if (livello === 1) {
      const n = a.voci.length, w = Math.min(150, Math.max(104, .325 * W)), x0 = w + 34, su = 60, passo = Math.min(74, (H - su - 6) / n), cy = su + (H - su - 6) / 2;
      mettiTelefono(8 + w / 2, cy, w, subito);
      indietro.innerHTML = '‹ Mappa'; titolo.textContent = a.nome;
      if (elenco.dataset.arg !== String(arg)) {
        elenco.dataset.arg = arg; elenco.innerHTML = '';
        a.voci.forEach((v, i) => { const li = fa('li'), b = fa('button', '', `<i class="perla ${v.stato}"></i><span>${v.nome}</span>`); b.addEventListener('click', () => vai(2, arg, i)); li.append(b); elenco.append(li); });
      }
      // Le voci stanno a ventaglio: quelle sopra e sotto il telefono si avvicinano, seguendo il suo profilo.
      const rientro = a.voci.map((_, i) => { const y = Math.abs(i - (n - 1) / 2) * passo; return Math.min(w * .62, Math.max(0, (y - w * .975 - passo / 2 + 6) * 1.3)); });
      [...elenco.children].forEach((li, i) => { li.style.marginLeft = `${x0 - 8 - rientro[i]}px`; });
      elenco.style.cssText = `left:0;top:${cy - passo * n / 2}px;--passo:${passo}px`;
      a.voci.forEach((_, i) => {
        const y = cy + (i - (n - 1) / 2) * passo, ys = cy + (i - (n - 1) / 2) * Math.min(24, w * 1.5 / Math.max(1, n - 1));
        traccia(`M${w + 6} ${ys}C${w + 22} ${ys} ${x0 - 26 - rientro[i]} ${y} ${x0 - 2 - rientro[i]} ${y}`, i);
      });
      illumina(prec === 2 ? voce : 0); vola([...elenco.querySelectorAll('.perla')], da);
      guida.textContent = 'Tocca una voce';
    } else {
      const v = a.voci[voce];
      indietro.innerHTML = '‹ Voci'; titolo.textContent = v.nome; testo.innerHTML = v.testo;
      guida.textContent = `${voce + 1} di ${a.voci.length}`;
      if (m.largo) {
        const w = m.base, x = w + 30; mettiTelefono(10 + w / 2, 60 + (H - 64) / 2, w, subito);
        testo.style.cssText = `left:${x}px;right:10px;top:70px;bottom:auto`;
        prima.style.cssText = `left:${x}px;bottom:8px`; dopo.style.cssText = `left:${x + 60}px;bottom:8px`;
      } else {
        testo.style.cssText = 'left:14px;right:14px;bottom:6px';
        const h = Math.max(210, H - 60 - testo.offsetHeight - 18), w = Math.min(m.base, h / 1.95), y = 60 + h / 2;
        mettiTelefono(W / 2, y, w, subito);
        prima.style.cssText = `left:8px;top:${y - 25}px`; dopo.style.cssText = `right:8px;top:${y - 25}px`;
      }
    }
  };

  const storia = verso => { try { verso === 'su' ? history.pushState({ cielo: livello, arg, voce }, '') : history.replaceState({ cielo: livello, arg, voce }, ''); } catch { /* senza cronologia la mappa va lo stesso */ } };
  const vai = (nuovo, a = arg, v = 0, daStoria = false) => {
    const prec = livello;
    if (!daStoria && nuovo < prec && history.state?.cielo === prec) { history.back(); return; }
    livello = nuovo; arg = a; voce = v;
    if (!daStoria && nuovo > prec) storia('su'); else if (!daStoria && nuovo === 2) storia();
    disegna(prec);
    if (nuovo !== prec) (nuovo ? titolo : nodi[arg]).focus({ preventScroll: true });
    else if (nuovo === 2 && !fermo.matches) telefono.firstElementChild?.animate([{ opacity: 0, transform: 'translateX(14%)' }, { opacity: 1, transform: 'none' }], { duration: durata(240), easing: curva });
    batti(6000);
    const r = cielo.getBoundingClientRect();
    if (r.top < 50 || r.bottom > innerHeight + 30) cielo.scrollIntoView({ block: 'start', behavior: fermo.matches ? 'instant' : 'smooth' });
  };
  addEventListener('popstate', e => { const s = e.state; if (livello && piccolo.matches) vai(s?.cielo || 0, s?.arg ?? arg, s?.voce ?? voce, true); });
  indietro.addEventListener('click', () => vai(livello - 1, arg, voce));
  const sfoglia = verso => { const n = argomenti[arg].voci.length; vai(2, arg, (voce + verso + n) % n); };
  prima.addEventListener('click', () => sfoglia(-1)); dopo.addEventListener('click', () => sfoglia(1));
  rivedi.addEventListener('click', () => recita(0));
  ferma.addEventListener('click', () => { giro = !giro; ferma.textContent = giro ? 'Ferma' : 'Riprendi'; cielo.classList.toggle('fermo', !giro); clearTimeout(orologio); if (giro) batti(); });
  cielo.addEventListener('keydown', e => { if (e.key === 'Escape' && livello) { e.preventDefault(); vai(livello - 1, arg, voce); } });
  // Il dito sfoglia le voci di lato; in verticale scorre sempre la pagina.
  let dito = null;
  palco.addEventListener('pointerdown', e => { dito = livello === 2 ? { x: e.clientX, y: e.clientY } : null; });
  palco.addEventListener('pointerup', e => { if (!dito) return; const x = e.clientX - dito.x, y = e.clientY - dito.y; dito = null; if (Math.abs(x) > 40 && Math.abs(x) > 2 * Math.abs(y)) sfoglia(x < 0 ? 1 : -1); });
  palco.addEventListener('pointercancel', () => { dito = null; });

  new IntersectionObserver(e => { vista = e.at(-1).isIntersecting && !document.hidden; cielo.classList.toggle('dorme', !vista); if (vista) batti(); else clearTimeout(orologio); }, { threshold: .3 }).observe(cielo);
  document.addEventListener('visibilitychange', () => { if (document.hidden) clearTimeout(orologio); else if (vista) batti(); });
  let w = 0, h = 0;
  const rifai = () => { if (!piccolo.matches || palco.clientWidth === w && palco.clientHeight === h) return; w = palco.clientWidth; h = palco.clientHeight; misura(); disegna(livello, true); if (livello === 2) recita(fermo.matches ? scene[argomenti[arg].voci[voce].id].length - 1 : 0); };
  new ResizeObserver(rifai).observe(palco);
  document.fonts?.ready.then(() => { if (piccolo.matches && livello === 2) disegna(livello, true); });
}
