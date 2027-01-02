'use strict';
{
  const radice = document.documentElement;
  const uno = (s, da = document) => da.querySelector(s);
  const tutti = (s, da = document) => [...da.querySelectorAll(s)];
  const fermo = matchMedia('(prefers-reduced-motion: reduce)');
  // L'email per la prova, letta prima che la sezione diventi un biglietto.
  const emailProva = uno('#modulo a').getAttribute('href');
  const stretto = matchMedia('(max-width: 760px) and (orientation: portrait)');

  // Sul telefono il video viene subito dopo «Prova a farti truffare», prima della mappa che è lunga.
  if (matchMedia('(max-width: 639px)').matches) uno('#truffa').after(uno('#video'));
  // Su Fold aperto, tablet e PC viene dopo le due prove, prima della mappa.
  else uno('#controlla').after(uno('#video'));

  // Oggi l'app non si scarica: "attesa" mostra come scriverci, "uscita" il pulsante per Google Play.
  const metti = stato => {
    radice.dataset.stato = stato;
    tutti('[data-metti]').forEach(b => b.setAttribute('aria-pressed', b.dataset.metti === stato));
  };
  tutti('[data-metti]').forEach(b => b.addEventListener('click', () => metti(b.dataset.metti)));

  // Gli occhiali guardano: il mouse sul computer; sul telefono seguono l'inclinazione, il dito e lo scorrimento.
  const occhioni = tutti('.occhioni, .marchio .vivi, .occhietti'), seguono = document.getElementsByClassName('segue');
  const stringi = (v, a = -1, b = 1) => Math.min(b, Math.max(a, v));
  const occhio = { x: 0, y: 0, vx: 0, vy: 0, meta: null, ritmo: 0, prima: 0 };
  const inclina = { x: 0, y: 0, c: false }, corsa = { v: 0 };
  let dito = null, svago = { x: 0, y: 0 }, quieto = false; // quieto: mentre si guarda il video gli occhi stanno fermi
  const posa = () => {
    for (const o of occhioni) {
      const r = o.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) continue;
      let x = occhio.x, y = occhio.y;
      if (dito) { const dx = dito.x - (r.left + r.width / 2), dy = dito.y - (r.top + r.height * .6), d = Math.hypot(dx, dy) || 1, f = Math.min(1, d / (innerWidth * .35)); x = dx / d * f; y = dy / d * f; }
      const k = o.classList.contains('vivi') ? 4 : o.closest('.truffa') ? 3 : 5.4;
      uno('.pupille', o).style.transform = `translate(${x * k}px,${y * k}px)`;
    }
    [...seguono].forEach(e => { e.style.setProperty('--ix', inclina.x.toFixed(3)); e.style.setProperty('--iy', inclina.y.toFixed(3)); });
  };
  // Una molla morbida: le pupille arrivano, rimbalzano appena e si fermano. Quando sono ferme non si calcola niente.
  const passo = ora => {
    const dt = Math.min(.032, (ora - occhio.prima) / 1000 || .016); occhio.prima = ora;
    if (quieto) { dito = null; corsa.v = 0; }
    let mx = quieto ? 0 : (inclina.c ? inclina.x : svago.x), my = quieto ? 0 : (inclina.c ? inclina.y : svago.y) + corsa.v;
    const d = Math.hypot(mx, my); if (d > 1) { mx /= d; my /= d; }
    corsa.v *= .93;
    occhio.vx += ((mx - occhio.x) * 120 - occhio.vx * 14) * dt; occhio.vy += ((my - occhio.y) * 120 - occhio.vy * 14) * dt;
    occhio.x += occhio.vx * dt; occhio.y += occhio.vy * dt;
    posa();
    const mosso = Math.abs(mx - occhio.x) + Math.abs(my - occhio.y) + Math.abs(occhio.vx) + Math.abs(occhio.vy) + Math.abs(corsa.v) > .01;
    occhio.ritmo = mosso && !document.hidden ? requestAnimationFrame(passo) : 0;
  };
  let voluti = !fermo.matches;
  const muoviOcchi = () => { if (voluti && !occhio.ritmo) { occhio.prima = performance.now(); occhio.ritmo = requestAnimationFrame(passo); } };
  const guarda = (x, y) => { if (quieto) return; dito = { x, y }; posa(); };
  // Molti Samsung dichiarano di avere il mouse anche quando non c'è: si guarda se lo schermo si tocca.
  const adDito = navigator.maxTouchPoints > 0;
  let lascia = 0;
  const molla = (ms = 900) => { clearTimeout(lascia); lascia = setTimeout(() => { dito = null; muoviOcchi(); }, ms); };
  const guardaElemento = e => { const r = e.getBoundingClientRect(); guarda(r.left + r.width / 2, r.top + r.height / 2); if (adDito) molla(1500); };
  let attesaOcchi = 0;
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' || attesaOcchi) return;
    attesaOcchi = requestAnimationFrame(() => { attesaOcchi = 0; guarda(e.clientX, e.clientY); });
  }, { passive: true });
  if (adDito) {
    // Mentre la pagina scorre, dito e occhi si muovono insieme: lì gli occhi seguono la corsa, non il dito.
    let scorre = 0;
    const tocca = e => { if (performance.now() - scorre < 250) return; clearTimeout(lascia); const t = e.touches[0]; if (t) guarda(t.clientX, t.clientY); };
    const lasciato = () => molla();
    addEventListener('touchstart', tocca, { passive: true }); addEventListener('touchmove', tocca, { passive: true });
    addEventListener('touchend', lasciato, { passive: true }); addEventListener('touchcancel', lasciato, { passive: true });
    let y = scrollY, quando = 0;
    addEventListener('scroll', () => { const ora = performance.now(); const salto = scrollY - y; if (salto) { corsa.v = stringi(corsa.v * .5 + salto / Math.max(8, ora - quando) * 1000 / 450); scorre = ora; dito = null; clearTimeout(lascia); } y = scrollY; quando = ora; muoviOcchi(); }, { passive: true });
    // A riposo ogni tanto danno un'occhiata in giro.
    const occhiata = () => { if (voluti && (!inclina.c || Math.hypot(inclina.x, inclina.y) < .1)) { const a = Math.random() * 6.28, f = Math.random() < .35 ? 0 : .8; svago = { x: Math.cos(a) * f, y: Math.sin(a) * f }; muoviOcchi(); } setTimeout(occhiata, 2600 + Math.random() * 2600); };
    setTimeout(occhiata, 1500);
    // L'inclinazione del telefono. I valori restano nella pagina: servono solo a muovere gli occhi.
    let neutro = null, ultima = 0, orientato = false, sensori = false, peso = null;
    const gira = e => {
      if (e.beta === null || e.gamma === null) return;
      if (!orientato) { orientato = sensori = true; removeEventListener('devicemotion', pesa); }
      piega(e.gamma, e.beta);
    };
    // Riserva: a telefono fermo l'orientamento arriva una volta sola, e certi telefoni non lo mandano.
    // Allora l'inclinazione si ricava dalla gravità. Smette appena arriva l'orientamento vero.
    const pesa = e => {
      const g = e.accelerationIncludingGravity;
      if (!g || g.x === null || g.z === null) return;
      sensori = true;
      if (orientato) return;
      const s = /iPhone|iPad/.test(navigator.userAgent) ? -1 : 1;
      peso = peso ? { x: peso.x + (g.x - peso.x) * .2, y: peso.y + (g.y - peso.y) * .2, z: peso.z + (g.z - peso.z) * .2 } : { x: g.x, y: g.y, z: g.z };
      const grado = 180 / Math.PI;
      piega(Math.atan2(-s * peso.x, Math.hypot(peso.y, peso.z)) * grado, Math.atan2(s * peso.y, s * peso.z) * grado);
    };
    const piega = (gamma, beta) => {
      const v = screen.orientation?.angle || 0;
      let gx = gamma, gy = beta;
      if (v === 90) { gx = beta; gy = -gamma; } else if (v === 270) { gx = -beta; gy = gamma; }
      const ora = performance.now(), k = 1 - Math.exp(-(ora - ultima) / 12000); ultima = ora;
      if (!neutro || Math.abs(gx - neutro.x) > 60 || Math.abs(gy - neutro.y) > 60) neutro = { x: gx, y: gy };
      neutro.x += (gx - neutro.x) * k; neutro.y += (gy - neutro.y) * k;
      const morbida = d => Math.abs(d) < 1 ? 0 : stringi((d - Math.sign(d)) / 11);
      inclina.x = morbida(gx - neutro.x); inclina.y = morbida(gy - neutro.y); inclina.c = true;
      muoviOcchi();
    };
    const ascolta = () => { addEventListener('deviceorientation', gira, { passive: true }); addEventListener('devicemotion', pesa, { passive: true }); };
    // L'inclinazione è un di più: vale solo dove il browser la dà da solo. La pagina non chiede mai permessi.
    if (!fermo.matches) ascolta();
  }
  if (adDito) tutti('.apertura .gioco, .prendi').forEach(e => e.classList.add('segue'));
  addEventListener('focusin', e => guardaElemento(e.target));

  // La finta chiamata in apertura.
  const apertura = uno('.apertura'), telefono = uno('#tel-prova');
  const inviti = {
    squilla: 'Così ti avvisa Guardaspalle. Rispondi.',
    rosso: 'Dimostrazione: ora tocca «Riattacca».',
    chiusa: 'Fatto. Più giù trovi la truffa intera.',
    rifiutata: 'Rifiutare va benissimo.',
  };
  // Prima squilla e basta: l'avviso rosso arriva dopo due secondi, e solo se si vede intero sullo schermo.
  const mostraAvviso = () => {
    if (!apertura.classList.contains('attende')) return;
    apertura.classList.remove('attende');
    if (apertura.dataset.fase === 'squilla') uno('#invito').textContent = inviti.squilla;
  };
  if (fermo.matches || !('IntersectionObserver' in self)) mostraAvviso();
  else setTimeout(() => {
    const vede = new IntersectionObserver(v => { if (v.some(x => x.intersectionRatio > .98)) { vede.disconnect(); mostraAvviso(); } }, { threshold: [0, .99, 1] });
    vede.observe(uno('.striscia', telefono));
  }, 2000);
  let quota = 0;
  apertura.addEventListener('click', e => {
    const b = e.target.closest('[data-vai]');
    if (!b) return;
    const fase = b.dataset.vai;
    if (fase === 'rosso') quota = scrollY;
    const cambia = () => {
      apertura.classList.remove('attende');
      apertura.dataset.fase = fase;
      uno('#invito').textContent = inviti[fase];
      if (fase === 'squilla' && stretto.matches) scrollTo({ top: quota, behavior: 'instant' });
      uno(`[data-solo=${fase}] button`)?.focus({ preventScroll: true });
    };
    // Su telefono l'avviso si prende tutto lo schermo, come nell'app.
    if (document.startViewTransition && stretto.matches && !fermo.matches) document.startViewTransition(cambia); else cambia();
    if (fase === 'rosso') navigator.vibrate?.([180, 90, 180]);
    guardaElemento(telefono);
  });
  guardaElemento(telefono);

  // La finta truffa. Gli avvisi scattano solo per ciò che l'app può vedere: numero, app aperta, codice arrivato.
  const truffa = uno('.truffa');
  const recita = {
    ufficio: { dice: '«Ufficio antifrode della sua banca. Le stanno portando via 2.400 euro.»', trucco: ['La paura.', 'Chi ha paura smette di farsi domande.'], segnali: 1,
      si: [['Oddio, che cosa faccio?', 'fretta'], ['Come faccio a sapere che è la banca?', 'dati'], ['Riattacco', 'salvo']] },
    dati: { dice: '«Ho qui nome, indirizzo e le ultime cifre della carta. Vede che sono la banca?»', trucco: ['I tuoi dati veri.', 'Possono essere stati rubati altrove. Non provano niente.'], segnali: 1,
      si: [['Va bene, mi dica', 'fretta'], ['Richiamo io la banca', 'salvo']] },
    fretta: { dice: '«Resti in linea e apra l\'app della banca. La guido io, dobbiamo fare presto.»', trucco: ['La fretta.', 'Finché resti in linea non puoi chiedere consiglio a nessuno.'], segnali: 1,
      si: [["Apro l'app", 'app'], ['Prima ne parlo con qualcuno', 'salvo']] },
    app: { vista: 'app', segnali: 2 },
    insiste: { dice: '«Non badi a quell\'avviso. Ora le arriva un codice: me lo legga.»', trucco: ['Ti mette contro chi ti aiuta.', 'Se ti dicono di ignorare un avviso, è il momento di riattaccare.'], segnali: 2,
      si: [['Aspetto il codice', 'codice'], ['No, riattacco', 'salvo']] },
    codice: { vista: 'codice', segnali: 3 },
    salvo: { fine: 'Hai riattaccato. Bastava questo.', sotto: 'Adesso chiameresti tu la banca, al numero sul retro della carta. È la cosa giusta anche quando a chiamare è davvero la banca.' },
    chiuso: { fine: 'Ha riattaccato Guardaspalle.', sotto: 'La chiamata si è chiusa prima che tu leggessi il codice. Se richiamano non rispondere: chiama tu la banca, al numero sul retro della carta.' },
    perso: { fine: 'Qui i soldi sarebbero usciti.', sotto: "Succede a persone attente, di ogni età. Guardaspalle ti avvisa, ma l'ultima parola resta tua. Il codice non si legge a nessuno, mai." },
  };
  let timer = 0;
  const bottoni = v => v.map(([t, p], i) => `<button type="button" class="bottone ${i ? 'scelto' : 'chiaro'}" data-passo="${p}">${t}</button>`).join('');
  const vai = nome => {
    const p = recita[nome];
    clearInterval(timer);
    truffa.dataset.vista = p.vista || (p.fine ? 'fine' : 'chiamata');
    truffa.dataset.esito = p.fine ? (nome === 'perso' ? 'perso' : 'salvo') : '';
    if (p.segnali) tutti('#segnali li').forEach((li, i) => li.classList.toggle('acceso', i < p.segnali));
    if (p.dice || p.fine) {
      uno('#battuta').textContent = p.dice || p.fine;
      uno('#sotto').textContent = p.sotto || '';
      uno('#sotto').hidden = !p.sotto;
      uno('#trucco').hidden = !p.trucco;
      if (p.trucco) uno('#trucco').innerHTML = `<b>${p.trucco[0]}</b> ${p.trucco[1]}`;
      uno('#risposte').innerHTML = p.fine
        ? '<div class="modulo se-attesa"><p class="campo">Vuoi questo avviso sul tuo telefono?</p><a class="bottone giallo" data-scrivi href="'+emailProva.replace(/&/g,'&amp;')+'">Voglio provarla</a><p class="nota">Scegli con quale posta scriverci: l\'email è già pronta.</p></div><a class="bottone giallo se-uscita" href="#prendila">Scarica l\'app</a><button type="button" class="bottone scelto" data-manda>Falla provare a qualcuno</button><button type="button" class="bottone scelto" data-passo="ufficio">Rifai la chiamata</button>'
        : bottoni(p.si);
      truffa.classList.remove('parla');
      if (p.dice) requestAnimationFrame(() => truffa.classList.add('parla'));
    }
    if (nome === 'codice') {
      let n = 10;
      const segna = () => { if (n === 10 || n === 5) uno('#annuncio').textContent = `Guardaspalle chiude la chiamata tra ${n} secondi`; uno('#secondi').textContent = n; uno('#barra').style.transform = `scaleX(${n / 10})`; };
      segna();
      timer = setInterval(() => { n -= 1; segna(); if (n <= 0) vai('chiuso'); }, 1000);
    }
    if (p.vista) navigator.vibrate?.([180, 90, 180]);
    const titolo = p.vista ? uno(`[data-quando=${p.vista}] .t`) : uno('#battuta');
    titolo.tabIndex = -1;
    titolo.focus({ preventScroll: true });
    const alto = truffa.getBoundingClientRect().top;
    if (Math.abs(alto - 70) > 24) truffa.scrollIntoView({ block: 'start' });
  };
  truffa.addEventListener('click', e => { const b = e.target.closest('[data-passo]'); if (b) vai(b.dataset.passo); });

  // Mentre l'avviso occupa lo schermo del telefono, la pagina dietro non scorre e non si raggiunge.
  const blocca = () => {
    const pieno = matchMedia('(max-width:760px) and (orientation:portrait)').matches;
    const chi = !pieno ? null : ['rosso', 'chiusa'].includes(apertura.dataset.fase) ? apertura : ['app', 'codice'].includes(truffa.dataset.vista) ? truffa : null;
    document.documentElement.classList.toggle('fermo', !!chi);
    tutti('.salta,.testata,section,footer,.sempre').forEach(e => { e.inert = !!chi && !e.contains(chi); });
  };
  new MutationObserver(blocca).observe(apertura, { attributeFilter: ['data-fase'] });
  new MutationObserver(blocca).observe(truffa, { attributeFilter: ['data-vista'] });
  matchMedia('(max-width:760px) and (orientation:portrait)').addEventListener('change', blocca);

  // Controllo di un messaggio con il motore dell'app (motore.js, caricato solo quando serve).
  const esempi = [
    ['Mamma, ho cambiato numero', 'Ciao mamma, ho cambiato numero, questo è quello nuovo. Mi servono 900 euro oggi per una bolletta, te li ridò domani.'],
    ['Il pacco fermo', 'Il tuo pacco è in giacenza. Paga 1,99 euro per la riconsegna su https://consegna-pacchi.example.top/paga entro oggi.'],
    ['La pizza alle 8', 'Ci vediamo alle 8 per la pizza? Porto io il dolce.'],
  ];
  const messaggio = uno('#messaggio'), verdetto = uno('#verdetto');
  uno('#esempi').insertAdjacentHTML('beforeend', esempi.map(([t], i) => `<button type="button" data-esempio="${i}">${t}</button>`).join(''));
  let motore;
  const caricaMotore = () => motore ||= new Promise((ok, no) => {
    const s = document.createElement('script');
    s.src = 'motore.js'; s.onload = () => ok(GuardaspalleMotore); s.onerror = () => { motore = null; no(new Error('motore')); };
    document.head.append(s);
  });
  // Si prepara quando ti avvicini: così risponde subito, anche se poi togli la rete.
  new IntersectionObserver((e, o) => {
    if (!e[0].isIntersecting) return;
    o.disconnect();
    caricaMotore().then(m => (self.requestIdleCallback || setTimeout)(() => m.chiedi('ciao'))).catch(() => {});
  }, { rootMargin: '900px' }).observe(messaggio);
  const scheda = (tipo, titolo, righe, link) => {
    const d = document.createElement('div'), h = document.createElement('h3');
    d.className = 'verdetto ' + tipo; h.textContent = titolo; d.append(h);
    righe.forEach(r => { const p = document.createElement('p'); p.textContent = r; d.append(p); });
    if (link) { const a = document.createElement('a'); a.href = '#aiuto'; a.textContent = 'Ho già fatto quello che chiedeva'; d.append(a); }
    verdetto.replaceChildren(d);
    if (d.getBoundingClientRect().bottom > innerHeight) d.scrollIntoView({ block: 'nearest' });
  };
  const esamina = async () => {
    const testo = messaggio.value.trim();
    if (!testo) { verdetto.replaceChildren(); messaggio.focus(); return; }
    try {
      const r = JSON.parse((await caricaMotore()).chiedi(testo));
      if (r.livello === 'niente') scheda('', 'Non ho trovato i segnali che conosco', ['Non è un via libera. Se chi scrive chiede soldi o un codice, chiamalo tu al numero che conosci già.']);
      else scheda(r.livello, r.titolo, [...r.righe, ...r.motivi], true);
    } catch { scheda('attenzione', 'Non sono riuscito a controllarlo', ['Nel dubbio non aprire link e non dare codici.']); }
  };
  // Il campo in alto: stesso controllo, senza cercare la sezione.
  uno('#controllo').addEventListener('submit', e => { e.preventDefault(); esamina(); });
  uno('#esempi').addEventListener('click', e => { const b = e.target.closest('[data-esempio]'); if (b) { messaggio.value = esempi[b.dataset.esempio][1]; esamina(); } });

  // Il pulsante in basso sparisce dove darebbe fastidio.
  const video = uno('#video video'), sempre = uno('.sempre'), sopra = new Set();
  const vede = new IntersectionObserver(voci => {
    voci.forEach(v => v.isIntersecting ? sopra.add(v.target) : sopra.delete(v.target));
    sempre.hidden = sopra.size > 0;
  }, { rootMargin: '-15% 0px 0px 0px' });
  [uno('.vera'), uno('.patto'), apertura, truffa, uno('.schede'), uno('.rete'), uno('.esempi'), uno('#controllo'), video, uno('.tappe'), uno('.aiuto'), uno('.prendi'), uno('.canale'), uno('footer')].forEach(e => vede.observe(e));

  // Schermi larghi: il video è orizzontale. La scelta si fa una volta, prima che parta.
  if (matchMedia('(min-width: 900px), (min-width: 640px) and (min-height: 600px)').matches) { video.width = 1920; video.height = 1080; video.poster = `${video.dataset.largo}.jpg`; video.src = `${video.dataset.largo}.mp4`; video.classList.add('largo'); }
  // Video: i pulsanti saltano al punto giusto e si accende quello in corso.
  // Sul telefono i punti del video stanno chiusi in una riga; sugli schermi larghi sono sempre in vista.
  const punti = uno('.punti-video'), largo = matchMedia('(min-width: 640px)');
  const sistema = () => { punti.open = largo.matches; uno('summary', punti).tabIndex = largo.matches ? -1 : 0; };
  sistema(); largo.addEventListener('change', sistema);
  uno('summary', punti).addEventListener('click', e => { if (largo.matches) e.preventDefault(); });
  let quanto = 0;
  const capitoli = tutti('.tappe button'), sala = uno('.sala'), avvia = uno('.avvia'), comandi = uno('.barra-video');
  const tieni = uno('.tieni'), muto = uno('.muto'), intero = uno('.intero');
  const SEGNI = { Pausa: 'M6 4h4v16H6zM14 4h4v16h-4z', Riprendi: 'M7 4l14 8-14 8z', 'Rivedi': 'M12 5V1L6 6.5 12 12V8a5 5 0 1 1-5 5H4a8 8 0 1 0 8-8z' };
  const dillo = s => { uno('span', tieni).textContent = s; uno('path', tieni).setAttribute('d', SEGNI[s]); };
  // Prima di partire c'è la copertina con il tasto grande. Poi i comandi stanno sotto il video, così non coprono le scritte.
  video.controls = false; avvia.hidden = false;
  const parti = () => video.play().catch(() => { video.controls = true; avvia.hidden = true; });
  const cambia = () => { if (video.paused || video.ended) parti(); else video.pause(); };
  avvia.addEventListener('click', () => { parti(); comandi.hidden = false; dillo('Pausa'); tieni.focus({ preventScroll: true }); uno('.telo').scrollIntoView({ block: 'nearest' }); });
  tieni.addEventListener('click', cambia);
  video.addEventListener('click', () => { if (!video.controls) cambia(); });
  muto.addEventListener('click', () => { video.muted = !video.muted; muto.toggleAttribute('data-zitto', video.muted); uno('span', muto).textContent = video.muted ? "Metti l'audio" : "Togli l'audio"; });
  intero.hidden = !(video.requestFullscreen || video.webkitEnterFullscreen);
  intero.addEventListener('click', () => { if (video.requestFullscreen) video.requestFullscreen().catch(() => {}); else video.webkitEnterFullscreen(); });
  document.addEventListener('fullscreenchange', () => { video.controls = document.fullscreenElement === video; });
  video.addEventListener('play', () => { avvia.hidden = true; comandi.hidden = false; dillo('Pausa'); sala.dataset.va = ''; delete sala.dataset.finito; });
  video.addEventListener('pause', () => { if (!video.ended) dillo('Riprendi'); });
  // Mentre il video va, o è in pausa davanti a chi guarda, gli occhi stanno fermi. Ripartono un secondo dopo la fine, o quando il video esce dallo schermo.
  let davanti = false, riparte = 0;
  const calma = () => {
    clearTimeout(riparte);
    const v = davanti && 'va' in sala.dataset && !('finito' in sala.dataset);
    if (v) { quieto = true; muoviOcchi(); } else if (quieto) riparte = setTimeout(() => { quieto = false; muoviOcchi(); }, 1000);
  };
  new IntersectionObserver(e => { davanti = e.at(-1).isIntersecting; calma(); }).observe(video);
  new MutationObserver(calma).observe(sala, { attributes: true, attributeFilter: ['data-va', 'data-finito'] });
  video.addEventListener('ended', () => {
    if (document.fullscreenElement) document.exitFullscreen(); else video.webkitExitFullscreen?.();
    dillo('Rivedi'); sala.dataset.finito = '';
    // Alla fine il bottone giallo sta subito sotto il video, dove indica la freccia.
    if (quanto > .25) uno('.poi .bottone').scrollIntoView({ block: 'nearest' });
  });
  // Se il video esce dallo schermo si ferma; a tutto schermo o nel riquadro mobile no.
  new IntersectionObserver(voci => {
    const v = voci.at(-1), esce = v.intersectionRatio < quanto; quanto = v.intersectionRatio;
    if (esce && v.intersectionRatio < .25 && !video.paused && !document.fullscreenElement && document.pictureInPictureElement !== video) video.pause();
  }, { threshold: [0, .25] }).observe(video);
  video.addEventListener('timeupdate', () => {
    const ora = capitoli.filter(b => video.currentTime >= +b.dataset.t - .3).pop();
    capitoli.forEach((b, i) => {
      const da = +b.dataset.t, a = +(capitoli[i + 1]?.dataset.t ?? (video.duration || 67.4));
      b.setAttribute('aria-current', b === ora);
      b.style.setProperty('--fatto', Math.min(1, Math.max(0, (video.currentTime - da) / (a - da))));
    });
  });
  uno('.tappe').addEventListener('click', e => {
    const t = e.target.closest('button')?.dataset.t;
    if (!t) return;
    const salta = () => { video.currentTime = +t; video.play().catch(() => {}); };
    if (video.readyState) salta(); else { video.addEventListener('loadedmetadata', salta, { once: true }); video.preload = 'metadata'; video.load(); }
    uno('.telo').scrollIntoView({ block: 'nearest' });
  });
  const menu = uno('.menu');
  addEventListener('click', e => { if (!menu.contains(e.target) || e.target.closest('.menu a')) menu.open = false; });
  menu.addEventListener('keydown', e => { if (e.key === 'Escape') { menu.open = false; uno('summary', menu).focus(); } });

  // Temo una truffa: stessi passi della guida dentro l'app.
  const fatti = [
    ['bonifico', 'Ho fatto un bonifico'],
    ['codici', 'Ho dato codici, PIN o password'],
    ['app', "Ho installato un'app o condiviso lo schermo"],
    ['carta', 'Ho dato i dati della carta'],
    ['account', 'Mi hanno rubato un account'],
    ['consegna', 'Ho consegnato soldi o oggetti a qualcuno'],
  ];
  const guida = [
    ['Subito', [
      ['consegna', 'Chiama il 112. Non incontrare di nuovo nessuno e non consegnare altro.'],
      ['', 'Chiudi la telefonata. Non rispondere se richiamano, nemmeno se compare il numero della banca.'],
      ['app', 'Spegni Wi-Fi e dati mobili di questo telefono. Per i prossimi passi usa un altro telefono; se non ce l\'hai, chiama da questo.'],
      ['', "Chiama la banca al numero sul retro della carta e di' la parola «frode». Se non hai la carta, usa il contratto o il sito della banca, scrivendo tu l'indirizzo."],
      ['', 'Chiedi il blocco di conto online, app e carte, e dei bonifici non ancora eseguiti.'],
      ['bonifico', 'Chiedi il richiamo per frode di ogni bonifico già partito, uno per uno. Può non riuscire, e un bonifico istantaneo di norma non si annulla: per questo conta fare presto.'],
      ['codici app bonifico', 'Contesta subito le operazioni che non hai fatto tu: si chiama disconoscimento.'],
      ['carta', 'Fai bloccare la carta e chiedi il disconoscimento degli addebiti che non riconosci.'],
      ['account', "Riprendi l'account dalla pagina ufficiale, scrivendo tu l'indirizzo, e avvisa amici e parenti in un altro modo."],
      ['codici', 'Se hai altri conti o carte, ripeti la chiamata per ogni banca.'],
    ]],
    ["Entro un'ora", [
      ['', "Conferma per iscritto alla banca ciò che hai chiesto. Tieni numero di pratica, nome dell'operatore e orario."],
      ['', 'Salva le prove con foto dello schermo: chiamate, messaggi, avvisi della banca, movimenti.'],
      ['codici app', 'Da un altro telefono o computer cambia tutte le password, cominciando da banca ed email.'],
      ['app', "Annota il nome dell'app installata. Chiedi alla banca se serve come prova. Toglila prima di riaccendere internet, altrimenti possono riprendere il telefono."],
    ]],
    ['Prima possibile', [
      ['', 'Presenta denuncia-querela a Polizia o Carabinieri, di persona, e mandane copia alla banca. Alla banca però scrivi subito, senza aspettare la denuncia.'],
      ['', 'Se la banca dice no, fai un reclamo scritto. Poi puoi rivolgerti all\'Arbitro Bancario Finanziario.'],
    ]],
  ];
  const campo = uno('#scelte'), piano = uno('#piano'), vaiPassi = uno('.vai-passi');
  campo.insertAdjacentHTML('beforeend', fatti.map(([id, t]) => `<label><input type="checkbox" id="fatto-${id}" value="${id}"><span>${t}</span></label>`).join(''));
  const scrivi = () => {
    const si = tutti(':checked', campo).map(c => c.value);
    const aperti = tutti('details', piano).map(d => d.open);
    piano.innerHTML = guida.map(([quando, voci], n) => {
      const righe = voci.filter(([per]) => !per || per.split(' ').some(p => si.includes(p)));
      const lista = `<ol>${righe.map(([per, t]) => `<li${per ? ' class="nuovo"' : ''}><span>${t}</span></li>`).join('')}</ol>`;
      return n ? `<details${aperti[n - 1] ?? !stretto.matches ? ' open' : ''}><summary>${quando}</summary>${lista}</details>` : `<h3>${quando}</h3>${lista}`;
    }).join('');
    // Sul telefono i passi stanno sotto le caselle, fuori dallo schermo: un pulsante dice che sono cambiati e ci porta.
    const subito = tutti('ol', piano)[0].children.length;
    vaiPassi.textContent = `Vedi i ${subito} passi da fare subito`;
    vaiPassi.hidden = !si.length;
    if (si.length && !fermo.matches) vaiPassi.animate([{ transform: 'scale(.94)' }, { transform: 'scale(1.04)' }, { transform: 'none' }], { duration: 320, easing: 'ease-out' });
  };
  // Sul telefono la pagina è raccolta: niente sparisce, le parti lunghe si aprono con un tocco. Sul computer si vede tutto.
  {
    const raccogli = (dove, parti, apri, chiudi, dopo) => {
      const b = Object.assign(document.createElement('button'), { type: 'button', className: 'apri', textContent: apri });
      dove.classList.add('contiene'); parti.forEach(p => p.classList.add('raccolto'));
      b.setAttribute('aria-expanded', 'false');
      b.addEventListener('click', () => { const su = dove.classList.toggle('aperta'); b.textContent = su ? chiudi : apri; b.setAttribute('aria-expanded', su); });
      dopo(b);
    };
    const domande = tutti('.dubbi details'), limiti = uno('.limiti');
    raccogli(uno('.dubbi'), domande.slice(4), `Altre ${domande.length - 4} domande`, 'Meno domande', b => uno('.dubbi').append(b));
    tutti('li', limiti).slice(0, 3).forEach(li => { const s = document.createElement('span'); s.append(...[...li.childNodes].slice(1)); li.append(s); });
    raccogli(limiti, tutti('li span', limiti), 'Spiegami meglio', 'Chiudi le spiegazioni', b => uno('.patto', limiti).after(b));
  }
  campo.addEventListener('change', scrivi);
  scrivi();

  // Messaggio breve in basso.
  const avvisino = uno('#avvisino');
  let togli = 0;
  const di = testo => { avvisino.textContent = testo; avvisino.hidden = false; clearTimeout(togli); togli = setTimeout(() => { avvisino.hidden = true; }, testo.length < 25 ? 1800 : 4500); };

  // All'uscita ogni pulsante porta dritto a Google Play: un tocco solo.
  // Un'email si può scrivere da Gmail o dal programma di posta del dispositivo: sceglie la persona.
  const posta = uno('#posta');
  const apriPosta = mailto => {
    const dati = new URL(mailto).searchParams, a = 'info@guardaspalle.it';
    const su = encodeURIComponent(dati.get('subject')), corpo = encodeURIComponent(dati.get('body'));
    const web = `https://mail.google.com/mail/?view=cm&fs=1&to=${a}&su=${su}&body=${corpo}`;
    const android = /Android/.test(navigator.userAgent), apple = /iPhone|iPad/.test(navigator.userAgent);
    const gmail = uno('[data-posta=gmail]', posta);
    gmail.href = android ? `intent:${a}?subject=${su}&body=${corpo}#Intent;scheme=mailto;package=com.google.android.gm;S.browser_fallback_url=${encodeURIComponent(web)};end`
      : apple ? `googlegmail:///co?to=${a}&subject=${su}&body=${corpo}` : web;
    if (android || apple) gmail.removeAttribute('target');
    uno('[data-posta=altra]', posta).href = mailto;
    posta.showModal();
  };
  document.addEventListener('click', async e => {
    const a = e.target.closest('a[href="#prendila"]');
    if (a && radice.dataset.stato === 'uscita') { e.preventDefault(); di('Qui si aprirà la pagina di Guardaspalle su Google Play.'); return; }
    const scrive = e.target.closest('[data-scrivi]');
    if (scrive && posta.showModal) { e.preventDefault(); apriPosta(scrive.getAttribute('href')); return; }
    if (e.target === posta || e.target.closest('[data-chiudi], [data-posta]')) posta.close();
    if (e.target.closest('[data-copia]')) {
      if (posta.open) posta.close();
      try { await navigator.clipboard.writeText('info@guardaspalle.it'); di('Indirizzo copiato.'); } catch { di('Scrivi a info@guardaspalle.it'); }
      return;
    }
    const manda = e.target.closest('[data-manda]');
    if (!manda) return;
    const dati = manda.dataset.manda === 'video' ? { title: 'Guardaspalle', text: 'Dura un minuto: guarda che cosa succede quando chiama la finta banca.', url: 'https://guardaspalle.it/#video' } : { title: 'Guardaspalle', text: 'Prova la finta truffa: fa vedere che cosa dice chi chiama e quando riattaccare.', url: 'https://guardaspalle.it/#truffa' };
    try { await navigator.share(dati); } catch (err) {
      if (err.name === 'AbortError') return;
      try { await navigator.clipboard.writeText(`${dati.text} ${dati.url}`); di('Testo e link copiati.'); } catch { di(`Manda questo indirizzo: ${dati.url}`); }
    }
  });

  // Il telefono disegnato all'inizio: se il contenuto non ci sta, si accorcia un passo alla volta. I tasti non si tagliano mai.
  const telInizio = uno('#tel-prova'), squillo = uno('[data-solo=squilla]', telInizio);
  const entra = () => {
    telInizio.classList.remove('stringi-1', 'stringi-2', 'stringi-3');
    for (let i = 1; i < 4 && squillo.clientHeight && squillo.scrollHeight > squillo.clientHeight + 1; i++) telInizio.classList.add(`stringi-${i}`);
  };
  const misuraInizio = new ResizeObserver(entra);
  [telInizio, ...tutti('.chi, .striscia b, .striscia span', squillo)].forEach(e => misuraInizio.observe(e));
  document.fonts?.ready.then(entra); entra();

  // Le schermate vere si sfogliano anche con le frecce.
  const fila = uno('.vera ul'), frecce = tutti('.sfoglia button');
  const limiti = () => { frecce[0].disabled = fila.scrollLeft < 8; frecce[1].disabled = fila.scrollLeft > fila.scrollWidth - fila.clientWidth - 8; };
  frecce.forEach(b => b.addEventListener('click', () => fila.scrollBy({ left: b.dataset.lato * (fila.firstElementChild.offsetWidth + 16), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })));
  fila.addEventListener('scroll', limiti, { passive: true }); limiti();

  // Schermo aperto e basso: la testata si toglie scendendo e torna risalendo.
  const testata = uno('.testata');
  let dov = scrollY;
  addEventListener('scroll', () => { if (Math.abs(scrollY - dov) < 8) return; testata.classList.toggle('via', scrollY > dov && scrollY > 90); dov = scrollY; }, { passive: true });

  // La fascia gialla: va da sola quando si vede, si cambia con un clic, con il dito di lato, con i pallini o da tastiera.
  // Dopo un gesto si ferma e riparte solo se lo chiedi. Da ferma mostra sempre una frase intera.
  const fascia = uno('.nastro'), ferma = uno('.nastro .ferma-frasi'), frasi = tutti('.una li');
  let voluta = false, inVista = false;
  const muovi = () => fascia.classList.toggle('ferma', voluta || !inVista);
  if (self.IntersectionObserver && fascia.getAnimations) {
    const TEMPO = 4000, moti = () => fascia.getAnimations({ subtree: true }).filter(a => a.animationName);
    const ora = () => moti()[0]?.currentTime ?? 0;
    const quale = () => Math.floor(((ora() + 500) % (TEMPO * frasi.length)) / TEMPO);
    const mostra = n => moti().forEach(a => { a.currentTime = n * TEMPO + 300; });
    const intera = () => { const fase = ora() % TEMPO; if (fase < 200 || fase > 3500) mostra(quale()); };
    const etichetta = () => { ferma.textContent = voluta ? 'Riparti' : 'Ferma'; };
    const porta = (n, passo) => {
      voluta = true; etichetta(); muovi(); mostra(n);
      if (!fermo.matches) frasi[n].firstElementChild.animate([{ opacity: 0, translate: `${passo * 28}px` }, { opacity: 1, translate: '0px' }], { duration: 260, easing: 'ease-out' });
    };
    const vai = passo => porta((quale() + passo + frasi.length) % frasi.length, passo);
    uno('.comandi-frasi').hidden = false;
    muovi();
    new IntersectionObserver(([e]) => { inVista = e.isIntersecting; muovi(); }, { threshold: .4 }).observe(fascia);
    ferma.addEventListener('click', () => { voluta = !voluta; if (voluta) intera(); etichetta(); muovi(); });
    tutti('[data-pallino]', fascia).forEach(b => b.addEventListener('click', () => { const n = +b.dataset.pallino; porta(n, n < quale() ? -1 : 1); }));
    fascia.addEventListener('keydown', e => {
      const passo = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
      if (passo) { e.preventDefault(); vai(passo); }
    });
    // Con il mouse: un clic in qualunque punto della fascia passa alla frase dopo. Con il dito no, si tocca per sbaglio scorrendo.
    let mouse = false;
    fascia.addEventListener('pointerdown', e => { mouse = e.pointerType === 'mouse'; });
    fascia.addEventListener('click', e => { if (mouse && !e.target.closest('button') && !String(getSelection())) vai(1); });
    // Con il dito: solo un gesto chiaramente di lato, la pagina scorre sempre.
    let da = null;
    fascia.addEventListener('pointerdown', e => { da = e.pointerType !== 'mouse' && e.isPrimary && !e.target.closest('button') ? e : null; });
    fascia.addEventListener('pointercancel', () => { da = null; });
    fascia.addEventListener('pointerup', e => {
      if (!da || e.pointerId !== da.pointerId) return;
      const x = e.clientX - da.clientX, y = e.clientY - da.clientY;
      da = null;
      if (Math.abs(x) >= 48 && Math.abs(x) >= 2 * Math.abs(y)) vai(x < 0 ? 1 : -1);
    });
  }

}
