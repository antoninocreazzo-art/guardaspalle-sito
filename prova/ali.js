'use strict';
// La mappa con il telefono aperto in orizzontale: come sul computer, telefono al centro e argomenti ai due lati,
// ma un argomento aperto alla volta, così le voci restano grandi abbastanza per il dito.
{
  const sezione = document.querySelector('.mappa'), scene = globalThis.sceneMappa, argomenti = globalThis.argomentiMappa;
  const largo = matchMedia('(min-width: 760px) and (max-width: 1080px) and (min-height: 481px) and (orientation: landscape)');
  const fermo = matchMedia('(prefers-reduced-motion: reduce)');
  const NS = 'http://www.w3.org/2000/svg', curva = 'cubic-bezier(.2,.8,.2,1)';
  const fa = (tag, classe = '', dentro = '') => { const e = document.createElement(tag); e.className = classe; e.innerHTML = dentro; if (tag === 'button') e.type = 'button'; return e; };

  const ali = fa('div', 'ali segue'), fili = document.createElementNS(NS, 'svg'), sinistra = fa('div', 'lato-ali sx'), destra = fa('div', 'lato-ali dx');
  fili.setAttribute('aria-hidden', 'true');
  const telefono = fa('div', 'tel tel-ali'), centro = fa('div', 'centro-ali'), comandi = fa('div', 'comandi-ali');
  telefono.setAttribute('aria-hidden', 'true');
  const punti = fa('span', 'punti-ali'), rivedi = fa('button', '', 'Rivedi'), ferma = fa('button', '', 'Ferma');
  punti.setAttribute('aria-hidden', 'true'); ferma.hidden = fermo.matches;
  const scheda = fa('div', 'scheda-ali'); scheda.setAttribute('aria-live', 'off');
  const gruppi = argomenti.map((a, i) => {
    const g = fa('div', 'gruppo-ali'), testa = fa('button', 'testa-ali', `<span>${a.nome}</span><span class="perle-ali" aria-hidden="true">${a.voci.map(v => `<i class="perla ${v.stato}"></i>`).join('')}</span>`), lista = fa('ul');
    testa.setAttribute('aria-label', `${a.nome}, ${a.voci.length} voci`);
    testa.addEventListener('click', () => { tocca(); vai(i, 0); });
    const voci = a.voci.map((v, k) => { const li = fa('li'), b = fa('button', '', `<i class="perla ${v.stato}"></i><span>${v.nome}</span>`); b.addEventListener('click', () => { tocca(); vai(i, k); }); li.append(b); lista.append(li); return b; });
    g.append(testa, lista); (i < 3 ? sinistra : destra).append(g);
    return { g, testa, lista, voci };
  });
  comandi.append(punti, rivedi, ferma); centro.append(telefono, comandi); ali.append(fili, sinistra, centro, destra);
  sezione.querySelector('.rete').prepend(ali);
  sezione.classList.add('con-ali');

  let arg = 0, voce = 0, giro = !fermo.matches, vista = false, orologio = 0, attesa = 0;
  // Dopo un tocco il giro aspetta: niente si sposta mentre la persona legge.
  const tocca = () => { attesa = performance.now() + 14000; };
  const mostra = i => {
    const passi = scene[argomenti[arg].voci[voce].id];
    telefono.innerHTML = passi[i]; telefono.classList.toggle('allarme', /class="schermo avviso/.test(passi[i]));
    punti.innerHTML = passi.length > 1 ? passi.map((_, k) => `<i class="${k === i ? 'ora' : ''}"></i>`).join('') : '';
  };
  const recita = i => {
    clearTimeout(orologio);
    const passi = scene[argomenti[arg].voci[voce].id], ultimo = i === passi.length - 1;
    mostra(i);
    if (!vista || fermo.matches) return;
    if (!ultimo) orologio = setTimeout(recita, i ? 4000 : 1500, i + 1);
    else if (giro) orologio = setTimeout(avanti, Math.max(5600, attesa - performance.now()));
  };
  const avanti = () => { voce + 1 < argomenti[arg].voci.length ? vai(arg, voce + 1) : vai((arg + 1) % argomenti.length, 0); };
  const tira = () => {
    const r = ali.getBoundingClientRect(), t = telefono.getBoundingClientRect(), sx = arg < 3;
    if (!r.width) return;
    fili.setAttribute('viewBox', `0 0 ${r.width} ${r.height}`); fili.innerHTML = '';
    const traccia = (x, y, daSinistra, classe) => {
      const l = document.createElementNS(NS, 'path'), bordo = (daSinistra ? t.left - 5 : t.right + 5) - r.left, yt = Math.min(t.bottom - r.top - 34, Math.max(t.top - r.top + 34, y)), m = (x + bordo) / 2;
      l.setAttribute('d', `M${x} ${y}C${m} ${y} ${m} ${yt} ${bordo} ${yt}`); l.setAttribute('class', classe); fili.append(l);
    };
    gruppi[arg].voci.forEach((b, k) => { const p = b.querySelector('.perla').getBoundingClientRect(); traccia(p.left + p.width / 2 - r.left, p.top + p.height / 2 - r.top, sx, k === voce ? 'viva' : ''); });
    const s = scheda.getBoundingClientRect();
    traccia((sx ? s.left : s.right) - r.left, s.top + 34 - r.top, !sx, 'viva');
  };
  const vai = (a, v, subito) => {
    const cambia = a !== arg, mobili = gruppi.map(x => x.testa), prima = cambia && !subito && !fermo.matches ? mobili.map(x => x.getBoundingClientRect().top) : null;
    arg = a; voce = v;
    gruppi.forEach((x, i) => {
      x.g.classList.toggle('aperto', i === a); x.testa.setAttribute('aria-expanded', i === a);
      x.voci.forEach((b, k) => { const si = i === a && k === v; b.classList.toggle('scelta', si); si ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'); });
    });
    const x = argomenti[a].voci[v];
    scheda.innerHTML = `<b class="titolo-ali">${x.nome}</b><p>${x.testo}</p>`;
    (a < 3 ? destra : sinistra).append(scheda);
    if (prima) mobili.forEach((x, i) => { const d = prima[i] - x.getBoundingClientRect().top; if (d) x.animate([{ transform: `translateY(${d}px)` }, { transform: 'none' }], { duration: 380, easing: curva }); });
    if (!fermo.matches && !subito) {
      scheda.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 280, easing: curva });
      if (cambia) gruppi[a].voci.forEach((b, k) => b.animate([{ opacity: 0, transform: `translateX(${a < 3 ? 30 : -30}px)` }, { opacity: 1, transform: 'none' }], { duration: 300, delay: 60 + k * 28, easing: curva, fill: 'backwards' }));
    }
    tira();
    recita(fermo.matches ? scene[x.id].length - 1 : 0);
  };
  rivedi.addEventListener('click', () => { tocca(); recita(0); });
  ferma.addEventListener('click', () => { giro = !giro; ferma.textContent = giro ? 'Ferma' : 'Riparti'; ali.classList.toggle('fermo', !giro); clearTimeout(orologio); attesa = 0; if (giro) recita(0); });
  new IntersectionObserver(e => {
    const ora = e.at(-1).isIntersecting && largo.matches;
    if (ora === vista) return;
    vista = ora; ali.classList.toggle('dorme', !vista);
    if (vista) recita(fermo.matches ? scene[argomenti[arg].voci[voce].id].length - 1 : 0); else clearTimeout(orologio);
  }, { threshold: [0, .3, .6] }).observe(ali);
  document.addEventListener('visibilitychange', () => { if (document.hidden) clearTimeout(orologio); else if (vista) recita(0); });
  new ResizeObserver(() => { if (largo.matches) tira(); }).observe(ali);
  document.fonts?.ready.then(tira);
  vai(0, 0, true);
}
