'use strict';
{
  // La mappa delle funzioni: ogni voce ha una piccola scena, recitata nel telefono al centro (o dentro la voce, su schermi stretti).
  const sezione = document.querySelector('.mappa'), rete = sezione.querySelector('.rete'), fili = sezione.querySelector('.fili');
  const telefono = document.querySelector('#tel-mappa'), centro = sezione.querySelector('.centro');
  const voci = [...sezione.querySelectorAll('.gruppo > ul > li')];
  const largo = matchMedia('(min-width: 640px) and (max-width: 1080px) and (min-height: 481px), (min-width: 1081px) and (min-height: 561px)'), fermo = matchMedia('(prefers-reduced-motion: reduce)');
  // Nelle finestre medie si vede un argomento per volta, con i suoi fili. Il giro parte da solo dappertutto, e si ferma appena si sceglie qualcosa.
  const medio = matchMedia('(min-width: 640px) and (max-width: 1080px) and (min-height: 481px)');

  const ic = (id, classe = '') => `<svg class="${classe}" aria-hidden="true"><use href="#${id}"/></svg>`;
  const capo = (nota = '') => `<p class="capo">${ic('occhiali')}Guardaspalle${nota && ` <span>${nota}</span>`}</p>`;
  const chiama = (chi, stato = 'In chiamata', dentro = '') => `<div class="schermo chiamata"><p class="ora">${stato}</p><p class="chi">${chi}</p>${dentro}
    <div class="tasti">${stato === 'Chiamata in arrivo' ? `<span class="tondo verde"><i>${ic('cornetta')}</i></span>` : ''}<span class="tondo rosso giu"><i>${ic('cornetta')}</i></span></div></div>`;
  const striscia = (t, s) => `<div class="striscia entra"><b>⚠ ${t}</b><span>${s}</span></div>`;
  const arriva = (...note) => `<div class="schermo blocco"><p class="orologio">10:24</p>${note.map(([app, t], i) => `<p class="notifica entra" style="animation-delay:${i * .9}s"><b>${app}</b>${t}</p>`).join('')}</div>`;
  const avviso = (titolo, testi, tasto = '', o = {}) => `<div class="schermo avviso ${o.giallo ? 'giallo' : ''}">${capo(o.linea ? 'In chiamata' : '')}${ic('allarme', 'segno')}<p class="t">${titolo}</p>
    ${o.conto ? '<div class="riquadro scuro conto"><b>Guardaspalle chiude la chiamata tra 10 secondi</b><i class="corre"></i></div>' : ''}
    ${[].concat(testi).map(t => `<p>${t}</p>`).join('')}${o.riquadro ? `<p class="riquadro">${o.riquadro}</p>` : ''}${tasto ? `<span class="riattacca premi">${/^(Riattacca|Chiudi)/.test(tasto) ? ic('cornetta') : ''}${tasto}</span>` : ''}</div>`;
  const pagina = (titolo, righe, tasto = '', nota = '') => `<div class="schermo carta">${capo()}<p class="t">${titolo}</p>${nota ? `<p>${nota}</p>` : ''}<ul class="righe">${righe.map((r, i) => `<li class="entra" style="animation-delay:${.15 + i * .28}s">${r}</li>`).join('')}</ul>${tasto ? `<span class="riattacca premi">${tasto}</span>` : ''}</div>`;
  const banca = (titolo, testo, importo = '') => `<div class="schermo banchetta"><p class="capo">La tua banca</p><p class="t">${titolo}</p>${importo ? `<p class="importo">${importo}</p>` : ''}<p>${testo}</p></div>`;

  const chiusa = 'Chiamata chiusa. Se richiamano non rispondere: chiama tu la banca al numero sul retro della carta.';
  const ignoto = 'Numero non in rubrica';
  const scene = {
    squilla: [chiama(ignoto, 'Chiamata in arrivo'), chiama(ignoto, 'Chiamata in arrivo', striscia('Truffa? Non dare codici', 'Questo numero era scritto in un messaggio sospetto arrivato da poco.'))],
    nascosto: [chiama('Numero nascosto', 'Chiamata in arrivo'), avviso('Numero nascosto', 'Non puoi sapere chi chiama.', 'Se chiede soldi o codici, riattacca', { giallo: 1 }), avviso('Il numero è quello della banca, ma può essere falsificato', '', 'Riattacca e richiama tu', { giallo: 1 })],
    rubrica: [chiama('Ufficio frodi'), banca('Accesso in corso…', 'Conferma con l\'impronta'), avviso('Fermati. Sei al telefono e hai aperto l\'app della banca', 'Questo contatto ha il nome di una banca, ma il numero non è tra quelli ufficiali che conosco.', 'Riattacca', { linea: 1 })],
    chiami: [arriva(['Messaggi', 'Pagamento di 890 € in uscita. Se non sei tu chiama subito il numero…']), chiama('Il numero del messaggio', 'Sto chiamando…'), avviso('Fermati: stai chiamando un numero sospetto', 'Chi risponde può fingersi la banca.', 'Chiudi e chiama la banca', { linea: 1 })],
    banca: [chiama(ignoto), banca('Accesso in corso…', 'Conferma con l\'impronta'), avviso('Fermati. Sei al telefono e hai aperto l\'app della banca', ['Nessuna banca ti guida al telefono dentro l\'app.', 'Non fare bonifici e non confermare notifiche mentre sei in linea.'], 'Riattacca', { linea: 1 })],
    codice: [chiama(ignoto), avviso('Fermati. Ti è arrivato un codice mentre sei al telefono', 'Non dettarlo a nessuno, nemmeno a chi dice di essere la banca.', 'Riattacca', { linea: 1, conto: 1 }), avviso('Ti era arrivato un codice durante la telefonata', '', '', { riquadro: chiusa })],
    distanza: [chiama(ignoto), arriva(['Il finto tecnico', '«Apra il programma di assistenza e mi legga i numeri che vede»']), avviso('Fermati. Stai aprendo un\'app di controllo a distanza durante una telefonata', 'Chi è in linea potrebbe vedere e comandare il tuo telefono.', 'Riattacca', { linea: 1, conto: 1 })],
    dopo: [chiama(ignoto, 'Chiamata terminata'), arriva(['Download', 'aggiornamento-banca.apk. Tocca per installare']), avviso('Fermati. Stai installando un\'app subito dopo una telefonata sospetta', 'Le app vere si prendono solo dallo store.', 'Non la installo')],
    sms: [arriva(['Messaggi', 'Il tuo pacco è fermo. Paga 1,99 € qui: …']), avviso('Possibile truffa: falso pagamento', 'Le spese per un pacco non si pagano da un link ricevuto per messaggio.', 'Non aprire il link')],
    whatsapp: [arriva(['Messaggi', 'Il tuo codice WhatsApp è ••• •••'], ['Un contatto', '«Ti ho mandato un codice per sbaglio, me lo giri?»']), avviso('È arrivato un codice di WhatsApp: non darlo a nessuno', 'Chi te lo chiede vuole il tuo account.')],
    stella: [arriva(['Il finto operatore', '«Per bloccare la frode digiti **21* e poi questo numero…»']), avviso('Possibile truffa: codice da non digitare', 'Non digitare codici con asterisco e cancelletto dettati da altri: mandano le tue chiamate a un altro numero.')],
    sim: [arriva(['Operatore', 'La richiesta di sostituzione della SIM è in corso']), avviso('Cambio SIM o passaggio del numero: l\'hai chiesto tu?', 'Se non sei stato tu, chiama subito il tuo operatore.', '', { giallo: 1 })],
    chat: [arriva(['Luca', 'Ciao, mi presti 300 €? Te li rendo domani']), avviso('Un contatto ti chiede soldi in chat', 'Prima di mandare qualcosa chiamalo a voce, al numero di sempre.', '', { giallo: 1 })],
    email: [arriva(['Email', 'Il tuo conto sarà sospeso. Verifica i dati entro oggi']), avviso('Email da controllare', 'Se nelle prossime ore ti chiama uno sconosciuto per questa email, riattacca.', '', { giallo: 1 })],
    annunci: [arriva(['Chat annunci', 'Ho pagato! Apri il link per ricevere i soldi']), arriva(['Guardaspalle', 'Possibile truffa. Chi compra o vende non manda un link per pagare o per «ricevere il pagamento».']), arriva(['Un sito', 'ATTENZIONE: il tuo telefono ha 3 virus'], ['Guardaspalle', 'Possibile truffa: finto avviso di virus.'])],
    link: [arriva(['Messaggi', 'Aggiorna i tuoi dati: https://la-tua-banca.accesso…']), avviso('Indirizzo truccato', 'Sembra il sito della banca, ma non lo è.')],
    seitu: [arriva(['La tua banca', 'Pagamento con carta di 480,00 €']), `<div class="schermo carta">${capo()}<p class="spesa"><b>480,00 €</b>Pagamento con carta, ora</p><p class="t">Sei stato tu?</p><span class="riattacca premi">No, non sono stato io</span><span class="contorno">Sì, sono stato io</span></div>`, pagina('Chiama la banca adesso', ['Numero sul retro della carta', 'Di\' la parola «frode»', 'Chiedi il blocco'])],
    richiesta: [arriva(['App di pagamento', 'Approva per ricevere 150 €']), avviso('È una richiesta di denaro, non un pagamento per te', 'Se approvi, i soldi escono dal tuo conto.', 'Non approvo', { giallo: 1 })],
    conti: [chiama(ignoto), banca('Giroconto', 'Verso un altro tuo conto', '4.000 €'), avviso('Fermati. Stai spostando soldi da un conto all\'altro durante una telefonata', 'È il metodo dei truffatori: prima su un altro tuo conto, poi sul loro.', 'Riattacca', { linea: 1, conto: 1 })],
    accesso: [arriva(['La tua banca', 'Nuovo accesso al tuo conto da un altro telefono']), avviso('Nuovo accesso al conto: sei stato tu?', 'Se non sei stato tu, chiama subito la banca al numero sul retro della carta.', '', { giallo: 1 })],
    finta: [arriva(['Installazione', '«Verifica carta» è stata installata da un file']), avviso('App installata da un file con il nome di una banca o di un ente', 'Le banche danno le app solo dagli store: chi arriva da un file è una copia falsa.', 'Vedi come toglierla')],
    controllo: [pagina('Controllo le app…', ['Chi può leggere lo schermo', 'Chi può leggere gli SMS', 'Chi può pagare avvicinando il telefono']), pagina('Un\'app da controllare', ['<b>Pulizia Veloce</b><br>Non viene dallo store. Può leggere e toccare lo schermo.'], 'Vedi come toglierla')],
    regole: [pagina('Regole di oggi', ['Siti truffa nuovi', 'Trucchi nuovi', 'Firma controllata'], '', 'Si scaricano da sole. Dal telefono non parte niente.')],
    chiedi: [pagina('Chiedi', ['«Mamma, ho cambiato numero. Mi servono 900 euro oggi»'], 'Controlla'), avviso('Possibile truffa: finto familiare', 'Prima di fare qualsiasi cosa, chiama il numero di sempre.')],
    adesso: [pagina('Ti ha chiesto un codice?', ['Sì', 'No'], '', 'Domanda 1 (al massimo 5)'), pagina('Ti ha detto di spostare soldi?', ['Sì', 'No'], '', 'Domanda 2 (al massimo 5)'), avviso('Fermati. Riattacca adesso', 'Se qualcuno ti ha chiesto di spostare i soldi «per sicurezza», è una truffa.', 'Riattacca')],
    temo: [pagina('Che cosa è successo?', ['☑ Ho fatto un bonifico', '☐ Ho dato un codice', '☐ Ho installato un\'app']), pagina('Subito', ['Chiudi la telefonata', 'Chiama la banca e di\' «frode»', 'Chiedi il richiamo del bonifico'], '', 'Capita a persone attente. Conta agire adesso, in ordine.')],
    scrivi: [pagina('Scrivi alla banca', ['Bonifico di 2.400 €, oggi alle 10:12', '«Sono vittima di una frode in corso. Chiedo di bloccare e richiamare questa operazione.»'], 'Copia il testo')],
    fiducia: [pagina('Nel dubbio', ['<b>Chiama Anna</b><br>La tua persona di fiducia'], 'Chiama'), pagina('Parola di famiglia', ['«Mamma, sono io, ho avuto un incidente…»'], '', 'Avete una parola di famiglia? Chiedila ora.')],
    stili: [pagina('Rapido', ['Scritte normali', 'I dubbi arrivano come notifica']), `<div class="schermo carta semplice">${capo()}<p class="t">Semplice</p><p>Scritte grandi. Avvisi a tutto schermo.</p></div>`],
    prova: [avviso('Attenzione: possibile truffa', '', 'Riattacca', { riquadro: 'Prova guidata: non sta succedendo davvero.' }), pagina('Cosa ho visto', ['10:24 Chiamata sospetta', '09:40 Messaggio: falso pagamento', 'Ieri: email da controllare'])],
    segnale: [banca('Nuovo bonifico', 'A un destinatario nuovo', '2.400 €'), `<div class="schermo banchetta"><p class="capo">Banca di prova</p><p class="t">Bonifico sospeso</p><p>C'è una telefonata sospetta in corso. Chiama tu la banca.</p><p class="riquadro">Dimostrazione: nessuna banca è ancora collegata.</p></div>`],
  };

  globalThis.sceneMappa = scene;

  const gruppi = [...sezione.querySelectorAll('.gruppo')], schede = sezione.querySelector('.schede');
  const dopo = Object.assign(document.createElement('button'), { type: 'button', className: 'dopo-argomento' });
  rete.append(dopo);
  const scena = sezione.querySelector('.scena'), punti = scena.querySelector('.punti');
  const storie = sezione.querySelector('.storie'), palcoTitolo = sezione.querySelector('.palco-titolo'), palcoTesto = sezione.querySelector('.palco-testo');
  let attiva = null, orologio = 0, dove = 0, giro = !fermo.matches;
  const recita = id => {
    clearTimeout(orologio);
    const passi = scene[id];
    punti.innerHTML = passi.map(() => '<i></i>').join('');
    const mostra = i => {
      telefono.innerHTML = passi[i];
      telefono.classList.toggle('allarme', /class="schermo avviso/.test(passi[i]));
      [...punti.children].forEach((p, k) => p.classList.toggle('ora', k === i));
      if (i + 1 < passi.length) orologio = setTimeout(mostra, i ? 4400 : 1700, i + 1);
      // Finché nessuno tocca, la mappa passa da sola alla voce dopo.
      else if (giro) orologio = setTimeout(() => { if (giro) avanti(); }, 5600);
    };
    segna(passi.length);
    mostra(fermo.matches ? passi.length - 1 : 0);
  };
  // Le barrette in alto, sui telefoni: una per voce, quella in corso si riempie mentre la scena va avanti.
  const segna = passi => {
    const sorelle = [...attiva.parentNode.children], n = sorelle.indexOf(attiva);
    storie.innerHTML = sorelle.map((_, i) => `<i class="${i < n ? 'fatta' : i === n ? 'ora' : ''}"><b></b></i>`).join('');
    storie.style.setProperty('--dura', `${passi > 1 ? 1700 + 4400 * (passi - 2) + 5600 : 5600}ms`);
    storie.classList.toggle('va', giro);
  };
  const pausa = scena.querySelector('.ferma');
  pausa.hidden = fermo.matches;
  const ferma = () => { giro = false; pausa.textContent = 'Riparti'; storie.classList.remove('va'); };
  pausa.addEventListener('click', () => {
    if (giro) { ferma(); clearTimeout(orologio); return; }
    giro = true; pausa.textContent = 'Ferma'; recita(attiva.firstElementChild.dataset.f);
  });
  // Voce dopo: su telefono, se si sta già leggendo l'elenco qui sotto, si resta nello stesso argomento.
  const avanti = (verso = 1, aMano = false) => {
    const sorelle = [...attiva.parentNode.children], k = sorelle.indexOf(attiva) + verso;
    const legge = !aMano && !largo.matches && attiva.closest('.ala').getBoundingClientRect().top < innerHeight - 60;
    const nuova = legge ? sorelle[(k + sorelle.length) % sorelle.length] : voci[(voci.indexOf(attiva) + verso + voci.length) % voci.length];
    telefono.style.setProperty('--da', verso > 0 ? '14%' : '-14%');
    apri(nuova, true);
  };
  scena.querySelectorAll('.passo').forEach(b => b.addEventListener('click', () => { ferma(); avanti(+b.dataset.passo, true); }));
  // Con il dito: si sfoglia a destra e a sinistra. Lo scorrimento in verticale resta quello della pagina.
  let dito = null;
  centro.addEventListener('pointerdown', e => { dito = e.pointerType === 'mouse' || largo.matches && !medio.matches ? null : { x: e.clientX, y: e.clientY }; });
  centro.addEventListener('pointerup', e => {
    if (!dito) return;
    const x = e.clientX - dito.x, y = e.clientY - dito.y; dito = null;
    if (Math.abs(x) > 45 && Math.abs(x) > 1.6 * Math.abs(y)) { ferma(); avanti(x < 0 ? 1 : -1, true); }
  });
  centro.addEventListener('pointercancel', () => { dito = null; });
  // Su telefono la scena parte quando si vede, non mentre si legge il testo.
  let inVista = false, sospesa = '';
  const comincia = id => { if (inVista) { sospesa = ''; recita(id); } else { sospesa = id; clearTimeout(orologio); segna(1); storie.classList.remove('va'); telefono.innerHTML = scene[id][0]; punti.innerHTML = scene[id].map(() => '<i></i>').join(''); } };
  new IntersectionObserver(e => { inVista = e.at(-1).isIntersecting; if (inVista && sospesa) comincia(sospesa); if (!inVista && giro && attiva) { sospesa = attiva.firstElementChild.dataset.f; clearTimeout(orologio); } }, { threshold: .38 }).observe(telefono);

  // I fili uniscono ogni voce al telefono.
  const NS = 'http://www.w3.org/2000/svg';
  const linee = voci.map(() => fili.appendChild(document.createElementNS(NS, 'path')));
  const tira = () => {
    if (!largo.matches) return;
    const r = rete.getBoundingClientRect(), t = telefono.getBoundingClientRect();
    voci.forEach((v, i) => {
      linee[i].style.display = v.offsetParent ? '' : 'none';
      if (!v.offsetParent) return;
      const b = v.getBoundingClientRect(), sinistra = b.left < t.left;
      const x = (sinistra ? b.right : b.left) - r.left, y = b.top + b.height / 2 - r.top;
      const a = (sinistra ? t.left + 6 : t.right - 6) - r.left;
      const c = Math.min(Math.max(y, t.top - r.top + 50), t.bottom - r.top - 50), m = (x + a) / 2;
      linee[i].setAttribute('d', `M${x} ${y}C${m} ${y} ${m} ${c} ${a} ${c}`);
    });
  };
  let fine = 0, gira = 0;
  const segui = () => { tira(); gira = performance.now() < fine ? requestAnimationFrame(segui) : 0; };
  const muovi = ms => { fine = performance.now() + ms; gira ||= requestAnimationFrame(segui); };

  const apri = (v, daSola = false) => {
    if (v === attiva) return;
    attiva?.classList.remove('viva'); attiva?.firstElementChild.setAttribute('aria-expanded', 'false');
    attiva = v;
    voci.forEach(x => { x.firstElementChild.tabIndex = x === v ? 0 : -1; });
    gruppi.forEach((g, i) => { const suo = g.contains(v); g.classList.toggle('scelto', suo); schede.children[i]?.setAttribute('aria-pressed', suo); });
    dopo.textContent = `Argomento dopo: ${gruppi[(gruppi.findIndex(g => g.contains(v)) + 1) % gruppi.length].querySelector('h3').textContent}`;
    const fra = [...v.parentNode.children];
    palcoTitolo.innerHTML = `<small>${fra.indexOf(v) + 1} di ${fra.length}</small>`; palcoTitolo.append(v.firstElementChild.textContent); palcoTesto.innerHTML = v.querySelector('p').innerHTML;
    v.classList.add('viva'); v.firstElementChild.setAttribute('aria-expanded', 'true');
    linee.forEach((l, i) => l.classList.toggle('viva', voci[i] === v));
    fili.append(linee[voci.indexOf(v)]);
    comincia(v.firstElementChild.dataset.f);
    // Su telefono, scelta una voce dall'elenco, si torna su a vedere la scena.
    if (!largo.matches && !daSola) centro.scrollIntoView({ block: 'start', behavior: fermo.matches ? 'instant' : 'smooth' });
    muovi(420);
  };
  // Conta solo il mouse che si muove: se sono le voci a spostarsi sotto il mouse fermo, non cambia niente.
  let punto = '';
  voci.forEach(v => {
    v.addEventListener('pointermove', e => { const ora = `${e.clientX},${e.clientY}`; if (ora === punto) return; punto = ora; if (e.pointerType === 'mouse' && largo.matches && v !== attiva) { clearTimeout(dove); dove = setTimeout(() => { ferma(); apri(v); }, 70); } });
    v.addEventListener('pointerleave', () => clearTimeout(dove));
    v.addEventListener('click', e => { if (e.target.closest('.scena')) return; clearTimeout(dove); ferma(); if (v !== attiva) return apri(v); recita(v.firstElementChild.dataset.f); if (!largo.matches) centro.scrollIntoView({ block: 'start', behavior: fermo.matches ? 'instant' : 'smooth' }); });
    v.firstElementChild.addEventListener('focus', e => { if (largo.matches && e.target.matches(':focus-visible')) { ferma(); apri(v); v.scrollIntoView({ block: 'nearest', behavior: 'instant' }); } });
  });
  scena.querySelector('.rivedi').addEventListener('click', () => { ferma(); recita(attiva.firstElementChild.dataset.f); });

  // Su schermi stretti si vede un argomento alla volta.
  const scegli = (n, toccata = false) => {
    apri(gruppi[n].querySelector('li'), true);
    if (toccata && !(medio.matches && innerWidth > 759)) schede.scrollIntoView({ block: 'start', behavior: fermo.matches ? 'instant' : 'smooth' });
  };
  schede.innerHTML = gruppi.map((g, i) => `<button type="button" data-n="${i}">${g.querySelector('h3').textContent}</button>`).join('');
  schede.addEventListener('click', e => { if (e.target.dataset.n) { ferma(); scegli(+e.target.dataset.n, true); } });
  dopo.addEventListener('click', () => { ferma(); scegli((gruppi.findIndex(g => g.contains(attiva)) + 1) % gruppi.length, true); });
  apri(voci[0], true);
  // Una sola fermata di Tab: dentro la mappa ci si muove con le frecce.
  rete.addEventListener('keydown', e => {
    const qui = voci.findIndex(v => v.firstElementChild === e.target);
    const salto = { ArrowDown: 1, ArrowUp: -1 }[e.key], lato = { ArrowLeft: 'sinistra', ArrowRight: 'destra' }[e.key];
    const capo = { Home: 0, End: -1 }[e.key];
    if (qui < 0 || !(salto || lato || capo !== undefined)) return;
    const visibili = voci.filter(v => v.offsetParent), k = visibili.indexOf(voci[qui]);
    let nuova = capo !== undefined ? visibili.at(capo) : salto && visibili[(k + salto + visibili.length) % visibili.length];
    if (lato) {
      const y = voci[qui].getBoundingClientRect().top, distanza = v => Math.abs(v.getBoundingClientRect().top - y);
      nuova = voci[qui].closest('.' + lato) ? null : visibili.filter(v => v.closest('.' + lato)).sort((a, b) => distanza(a) - distanza(b))[0];
    }
    e.preventDefault();
    if (!nuova) return;
    ferma(); apri(nuova);
    nuova.firstElementChild.focus({ preventScroll: true });
    nuova.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  });
  [medio, largo].forEach(m => m.addEventListener('change', tira));
  new ResizeObserver(tira).observe(rete);
  // Dai collegamenti si arriva dove la mappa sta tutta in uno schermo.
  document.querySelectorAll('a[href="#funzioni"]').forEach(a => a.addEventListener('click', e => {
    if (!medio.matches || innerHeight > 760) return;
    e.preventDefault(); rete.scrollIntoView({ block: 'start', behavior: fermo.matches ? 'instant' : 'smooth' });
  }));
  addEventListener('scroll', () => { if (largo.matches && inVista) muovi(60); }, { passive: true });
  document.fonts?.ready.then(tira);
}
