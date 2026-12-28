'use strict';
// La mappa del computer, per il dito: schermi a tocco in orizzontale (Fold aperto, tablet).
// Come sul computer: telefono al centro, argomenti ai due lati, tutte le 31 voci scritte, un filo per voce
// e la voce scelta che diventa la scheda bianca. Qui le colonne sono più alte dello schermo e scorrono con la pagina;
// il telefono resta fermo al centro, e la scheda bianca resta in vista. Un gesto solo: tocchi un nome.
if (navigator.maxTouchPoints > 0 && globalThis.argomentiMappa && globalThis.sceneMappa) {
  const sezione = document.querySelector('.mappa'), rete = sezione.querySelector('.rete');
  const scene = globalThis.sceneMappa, argomenti = globalThis.argomentiMappa;
  const dentro = matchMedia('(any-pointer:coarse) and (orientation:landscape) and (min-width:760px) and (max-width:1080px) and (min-height:481px), (pointer:coarse) and (orientation:landscape) and (min-width:1081px) and (max-width:1400px) and (min-height:481px)');
  const fermo = matchMedia('(prefers-reduced-motion: reduce)');
  const NS = 'http://www.w3.org/2000/svg', curva = 'cubic-bezier(.2,.8,.2,1)';
  const STATI = { solo: 'Lavora da solo', accendi: 'Lo accendi tu', usi: 'Lo usi quando serve', domani: 'In arrivo' };
  const fa = (tag, classe = '', dentro = '') => { const e = document.createElement(tag); e.className = classe; e.innerHTML = dentro; if (tag === 'button') e.type = 'button'; return e; };
  const muto = e => { e.setAttribute('aria-hidden', 'true'); return e; };

  const T = argomenti.reduce((n, a) => n + a.voci.length, 0);
  const pd = fa('div', 'pd pd-dorme'); pd.setAttribute('role', 'group'); pd.setAttribute('aria-label', `La mappa delle funzioni: ${argomenti.length} argomenti, ${T} voci`);
  const legenda = fa('ul', 'pd-legenda', Object.entries(STATI).map(([k, t]) => `<li><i class="pd-perla ${k}" aria-hidden="true"></i>${t}</li>`).join(''));
  legenda.setAttribute('aria-label', 'Che cosa vogliono dire le forme accanto ai nomi');
  const griglia = fa('div', 'pd-rete'), fili = muto(document.createElementNS(NS, 'svg')); fili.setAttribute('class', 'pd-fili');
  const sinistra = fa('div', 'pd-ala pd-sx'), destra = fa('div', 'pd-ala pd-dx');
  const centro = fa('div', 'pd-centro'), telefono = muto(fa('div', 'tel pd-tel')), comandi = fa('div', 'pd-comandi');
  const punti = muto(fa('span', 'pd-punti')), rivedi = fa('button', '', 'Rivedi');
  rivedi.setAttribute('aria-label', 'Rivedi la scena nel telefono');
  comandi.append(punti, rivedi); centro.append(telefono, comandi);
  // A sinistra gli stessi argomenti che stanno a sinistra sul computer.
  const quantiSx = sezione.querySelectorAll('.ala.sinistra .gruppo').length || 2;
  const voci = [], titoli = [];
  argomenti.forEach((a, i) => {
    const g = fa('div'), h = fa('h3', '', a.nome), ul = fa('ul'), sx = i < quantiSx;
    a.voci.forEach(v => {
      const li = fa('li', `pd-voce ${v.stato}`), b = fa('button', '', `<i class="pd-perla ${v.stato}" aria-hidden="true"></i><span class="pd-nome">${v.nome}</span><span class="solo-voce">. ${STATI[v.stato]}</span>`), p = fa('p', '', v.testo);
      b.setAttribute('aria-expanded', 'false');
      const voce = { li, b, sx, v, filo: fili.appendChild(document.createElementNS(NS, 'path')) };
      b.addEventListener('click', () => { voce === attiva ? recita(0) : apri(voce); });
      li.append(b, p); ul.append(li); voci.push(voce);
    });
    g.append(h, ul); (sx ? sinistra : destra).append(g); titoli.push(h);
  });
  griglia.append(fili, sinistra, centro, destra); pd.append(legenda, griglia); rete.prepend(pd);
  const guida = fa('p', 'guida pd-guida', 'Tocca un nome: diventa una scheda e il telefono al centro ti fa vedere che cosa succede. Scorri per vederli tutti.');
  sezione.querySelector('.intro').append(guida);
  sezione.classList.add('con-pd');

  let attiva = null, vista = false, orologio = 0;
  // La scena nel telefono: va avanti da sola fino all'ultimo passo e lì si ferma.
  const recita = i => {
    clearTimeout(orologio);
    const passi = scene[attiva.v.id];
    if (fermo.matches) i = passi.length - 1;
    telefono.innerHTML = passi[i]; telefono.classList.toggle('allarme', /class="schermo avviso/.test(passi[i]));
    punti.innerHTML = passi.length > 1 ? passi.map((_, k) => `<i class="${k === i ? 'ora' : ''}"></i>`).join('') : '';
    rivedi.hidden = passi.length < 2 || fermo.matches;
    if (vista && i < passi.length - 1) orologio = setTimeout(recita, i ? 4400 : 1700, i + 1);
  };

  // I fili: uno per voce, dal suo segno al bordo del telefono. Quello della voce viva è giallo e parte dalla scheda.
  const tira = () => {
    const r = griglia.getBoundingClientRect(), t = telefono.getBoundingClientRect();
    if (!r.width) return;
    const su = t.top - r.top + 44, giu = t.bottom - r.top - 44;
    const scheda = attiva.li.getBoundingClientRect();
    for (const x of voci) {
      const b = x.li.getBoundingClientRect(), viva = x === attiva;
      // Mentre si scorre la scheda bianca passa sopra qualche nome: i loro fili aspettano sotto.
      const sotto = !viva && x.sx === attiva.sx && b.top + b.height / 2 > scheda.top - 4 && b.top + b.height / 2 < scheda.bottom + 4;
      if (sotto !== x.sotto) { x.sotto = sotto; x.filo.style.visibility = sotto ? 'hidden' : ''; }
      const da = (x.sx ? b.right + (viva ? 7 : 5) : b.left - (viva ? 7 : 5)) - r.left, y = b.top + b.height / 2 - r.top;
      const a = (x.sx ? t.left + 6 : t.right - 6) - r.left, c = Math.min(Math.max(y, su), giu), m = (da + a) / 2;
      x.filo.setAttribute('d', `M${da.toFixed(1)} ${y.toFixed(1)}C${m.toFixed(1)} ${y.toFixed(1)} ${m.toFixed(1)} ${c.toFixed(1)} ${a.toFixed(1)} ${c.toFixed(1)}`);
    }
  };
  let fine = 0, gira = 0;
  const segui = () => { tira(); gira = performance.now() < fine ? requestAnimationFrame(segui) : 0; };
  const muovi = ms => { fine = Math.max(fine, performance.now() + ms); gira ||= requestAnimationFrame(segui); };

  const apri = (x, subito = false) => {
    const vecchia = attiva, anima = !subito && !fermo.matches && dentro.matches;
    const mobili = anima ? [...voci.map(v => v.li), ...titoli] : [], prima = mobili.map(e => e.getBoundingClientRect().top);
    const altoPrima = vecchia ? vecchia.li.offsetHeight : 0;
    if (vecchia) { vecchia.li.classList.remove('viva'); vecchia.b.setAttribute('aria-expanded', 'false'); vecchia.filo.classList.remove('viva'); }
    attiva = x; x.li.classList.add('viva'); x.b.setAttribute('aria-expanded', 'true'); x.filo.classList.add('viva'); fili.append(x.filo);
    // Se la scheda di prima stava sopra, nella stessa colonna, chiudendosi tirerebbe via il nome da sotto il dito:
    // la pagina si sposta di altrettanto, e il nome toccato resta dov'era.
    if (!subito && dentro.matches && vecchia && vecchia.sx === x.sx && voci.indexOf(vecchia) < voci.indexOf(x)) {
      // Solo finché il telefono resta fermo al suo posto: in cima alla mappa è il nome a salire, come in ogni elenco che si apre.
      const d = altoPrima - vecchia.li.offsetHeight, agio = Math.max(0, parseFloat(getComputedStyle(pd).getPropertyValue('--su')) - griglia.getBoundingClientRect().top);
      if (d > 0 && agio > 0) scrollBy({ top: -Math.min(d, agio), behavior: 'instant' });
    }
    if (anima) {
      mobili.forEach((e, i) => { const d = prima[i] - e.getBoundingClientRect().top; if (Math.abs(d) > 1) e.animate([{ transform: `translateY(${d}px)` }, { transform: 'none' }], { duration: 300, easing: curva }); });
      x.li.lastElementChild.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, delay: 60, fill: 'backwards' });
    }
    recita(0);
    muovi(360);
  };
  rivedi.addEventListener('click', () => recita(0));

  // Tutto fermo quando la mappa non si vede o non è il suo schermo.
  const sveglia = ora => {
    if (ora === vista) return;
    vista = ora; pd.classList.toggle('pd-dorme', !vista);
    if (vista) { recita(0); tira(); } else clearTimeout(orologio);
  };
  let inVista = false;
  new IntersectionObserver(e => { inVista = e.at(-1).isIntersecting; sveglia(inVista && dentro.matches && !document.hidden); }).observe(pd);
  document.addEventListener('visibilitychange', () => sveglia(inVista && dentro.matches && !document.hidden));
  dentro.addEventListener('change', () => { sveglia(inVista && dentro.matches && !document.hidden); tira(); });
  // Il telefono sta fermo e le voci scorrono: i fili seguono.
  let atteso = 0;
  addEventListener('scroll', () => { if (vista && !atteso) atteso = requestAnimationFrame(() => { atteso = 0; tira(); }); }, { passive: true });
  new ResizeObserver(() => { if (dentro.matches) tira(); }).observe(griglia);
  document.fonts?.ready.then(() => { if (dentro.matches) tira(); });
  // Dai collegamenti si arriva alla mappa, non al titolo sopra.
  document.querySelectorAll('a[href="#funzioni"]').forEach(a => a.addEventListener('click', e => {
    if (!dentro.matches) return;
    e.preventDefault(); pd.scrollIntoView({ block: 'start', behavior: fermo.matches ? 'instant' : 'smooth' });
  }));
  apri(voci[0], true);
}
