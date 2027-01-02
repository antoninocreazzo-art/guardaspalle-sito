/* L'iscrizione alla prova diventa un biglietto.
   Un tocco su «Voglio provarla» apre la posta con l'email già scritta.
   Niente esce dalla pagina: quello che si scrive qui finisce solo nell'email che la persona decide di mandare. */
(() => {
  'use strict';
  const sede = document.querySelector('#prendila .se-attesa');
  if (!sede) return;

  // L'UNICO punto da cambiare se un giorno l'iscrizione passa da un'altra parte:
  // con «link» pieno il pulsante giallo apre quella pagina invece della posta.
  const PROVA = { email: 'info@guardaspalle.it', link: '' };

  const ua = navigator.userAgent, android = /Android/.test(ua), apple = /iPhone|iPad/.test(ua);
  const conGmail = !apple;
  const lettere = {
    io: () => ['Voglio provare Guardaspalle', "Ciao, vorrei provare Guardaspalle sul mio telefono Android.\n\nSe l'account Google del telefono è diverso dall'indirizzo da cui scrivo, è questo: \n"],
    genitore: conto => ['Voglio far provare Guardaspalle a un genitore', `Ciao, vorrei far provare Guardaspalle a un mio genitore, sul suo telefono Android.\n\nL'account Google del suo telefono è: ${conto}\n`],
    avviso: () => ['Avvisatemi quando esce Guardaspalle', 'Ciao, vorrei sapere quando esce Guardaspalle.\n']
  };
  const mailto = ([oggetto, corpo]) => `mailto:${PROVA.email}?subject=${encodeURIComponent(oggetto)}&body=${encodeURIComponent(corpo)}`;
  // Dove porta un pulsante: Gmail su Android e computer (per la prova serve comunque un account Google), la posta del telefono altrove.
  const porta = lettera => {
    const su = encodeURIComponent(lettera[0]), corpo = encodeURIComponent(lettera[1]), a = PROVA.email;
    const web = `https://mail.google.com/mail/?view=cm&fs=1&to=${a}&su=${su}&body=${corpo}`;
    if (android) return `intent:${a}?subject=${su}&body=${corpo}#Intent;scheme=mailto;package=com.google.android.gm;S.browser_fallback_url=${encodeURIComponent(web)};end`;
    return apple ? mailto(lettera) : web;
  };

  const occhi = '<svg class="s1-occhi" viewBox="0 0 64 34" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"><circle cx="16" cy="20" r="10"/><circle cx="48" cy="20" r="10"/><path d="M26 18q6-5 12 0M8 13 2 6M56 13l6-7"/></g><g class="s1-pupille" fill="currentColor"><circle cx="16" cy="20" r="3.4"/><circle cx="48" cy="20" r="3.4"/></g></svg>';
  const freccia = '<svg class="s1-freccia" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M4 12h15M13 5l7 7-7 7"/></svg>';
  const comeSiApre = PROVA.link ? 'Si apre la pagina per iscriversi alla prova.'
    : `Si apre ${conGmail ? 'Gmail' : 'la posta'} con l'email già scritta: tu premi solo <b>Invia</b>.`;

  const doveInvia = android ? 'In Gmail premi la freccia in alto a destra.' : `Premi <b>Invia</b> ${conGmail ? 'in Gmail' : 'nella tua posta'}.`;

  sede.classList.add('s1-sede');
  sede.innerHTML = `
    <h2>Provala fra i primi</h2>
    <p class="s1-invito">Google chiede almeno 12 persone per la prova. <b>Una puoi essere tu.</b></p>
    <div class="s1" data-fase="prima" data-chi="io">
      <div class="s1-pass">
        <div class="s1-matrice">
          ${occhi}
          <p class="s1-sopra">Biglietto per la prova</p>
          <p class="s1-titolo">14 giorni con Guardaspalle</p>
          <ul class="s1-fatti"><li>Gratis</li><li>Serve Android</li></ul>
          <span class="s1-timbro" aria-hidden="true">Manca solo Invia</span>
        </div>
        <div class="s1-azione">
          <div class="s1-prima">
            <div class="s1-chi" role="radiogroup" aria-labelledby="s1-chi-t">
              <p id="s1-chi-t" class="s1-chi-t">Per chi è?</p>
              <label><input type="radio" name="s1-chi" value="io" checked><span>Per me</span></label>
              <label><input type="radio" name="s1-chi" value="genitore"><span>Per un genitore</span></label>
            </div>
            <div class="s1-campo" hidden>
              <label for="s1-conto">L'indirizzo Google del suo telefono <span>(se lo sai)</span></label>
              <input id="s1-conto" type="email" inputmode="email" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="nome@gmail.com" aria-describedby="s1-aiuto">
              <p id="s1-aiuto" class="s1-aiuto">Lo scriviamo solo nell'email che mandi tu: il sito non lo salva.</p>
            </div>
            <a class="bottone giallo grande s1-vai" href="#prendila"><span>Voglio provarla</span>${freccia}</a>
            <p class="s1-come"><b>Ti chiediamo solo di tenerla 14 giorni.</b> ${comeSiApre} Il tuo indirizzo serve solo per la prova: <a href="privacy.html">privacy</a>.</p>
          </div>
          <div class="s1-dopo" hidden>
            <h3 tabindex="-1"><i class="s1-aereo" aria-hidden="true"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M3 20.500V14l8-2-8-2V3.500L22 12z"/></svg></i>Manca solo Invia</h3>
            <p class="s1-detto">L'email è già scritta. ${doveInvia} Finché non la mandi, non ci arriva niente.</p>
            <div class="s1-riga">
              <a class="bottone giallo s1-riprova" href="#prendila">Non si è aperta? Riprova</a>
              <button type="button" class="s1-indietro">Torna indietro</button>
            </div>
            <div class="s1-vie">
              <a class="s1-altra" href="#prendila">Apri un'altra app di posta</a>
              <button type="button" class="s1-copia" data-copia aria-label="Copia l'indirizzo info@guardaspalle.it"><b class="indirizzo">${PROVA.email}</b><i>Copia</i></button>
            </div>
          </div>
        </div>
      </div>
      <div class="s1-poi">
        <p class="s1-poi-titolo">Poi succede questo</p>
        <ol class="s1-passi">
          <li><b>Ti scriviamo noi</b> <span>quando la prova comincia.</span></li>
          <li><b>Tocchi un link di Google&nbsp;Play</b> <span>e la installi, gratis.</span></li>
          <li><b>Dopo 14 giorni</b> <span>ci dici, se vuoi, com'è andata.</span></li>
        </ol>
      </div>
      <details class="s1-resto">
        <summary>Non usi Gmail, o vuoi solo sapere quando esce?</summary>
        <div class="s1-altro">
          <p class="s1-posta"><a class="s1-altra" href="#prendila">Apri un'altra app di posta</a> <button type="button" class="s1-copia" data-copia aria-label="Copia l'indirizzo info@guardaspalle.it"><b class="indirizzo">${PROVA.email}</b><i>Copia</i></button></p>
          <a class="s1-altra-via s1-avviso" href="#prendila">Avvisami quando esce</a>
          <button type="button" class="s1-altra-via" data-manda>Falla provare a qualcuno</button>
          <p class="nota s1-nota">Google fa entrare nella prova solo chi è in elenco: per questo ci serve il tuo indirizzo Google. Lo cancelliamo quando ce lo chiedi.</p>
        </div>
      </details>
      <div class="s1-insta">
        <p><b>Inviata l'email? Mentre aspetti, seguici.</b> Spieghiamo le truffe, una per una.</p>
        <div class="s1-canali"><a class="s1-insta-vai" href="https://www.instagram.com/guardaspalle/" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="3" width="18" height="18" rx="5.5"/><circle cx="12" cy="12" r="4.2"/></g><circle cx="17.2" cy="6.800" r="1.400" fill="currentColor"/></svg><span>Instagram</span></a><a class="s1-insta-vai" href="https://www.youtube.com/@guardaspalle" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="4.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M10 8.900v6.200l5.200-3.100z" fill="currentColor"/></svg><span>YouTube</span></a></div>
      </div>
    </div>`;

  const q = s => sede.querySelector(s);
  const scena = q('.s1'), vai = q('.s1-vai'), avviso = q('.s1-avviso'), altre = sede.querySelectorAll('.s1-altra'), riprova = q('.s1-riprova');
  const campo = q('.s1-campo'), conto = q('#s1-conto'), aiuto = q('#s1-aiuto'), prima = q('.s1-prima'), dopo = q('.s1-dopo');
  const aiutoBase = aiuto.textContent;
  if (!conGmail) q('.s1-resto summary').textContent = 'Vuoi solo sapere quando esce?';

  const lettera = () => scena.dataset.chi === 'genitore' ? lettere.genitore(conto.value.trim()) : lettere.io();
  // Gli indirizzi dei pulsanti sono sempre aggiornati: così funzionano anche tasto destro e tastiera.
  const aggiorna = () => {
    const l = lettera();
    if (PROVA.link) { vai.href = PROVA.link; vai.target = '_blank'; vai.rel = 'noopener'; }
    else { vai.href = porta(l); if (!android && !apple) { vai.target = '_blank'; vai.rel = 'noopener'; } }
    altre.forEach(a => { a.href = mailto(l); });
    avviso.href = porta(lettere.avviso());
    if (!android && !apple) { avviso.target = '_blank'; avviso.rel = 'noopener'; }
  };
  const sbagliato = () => { const v = conto.value.trim(); return scena.dataset.chi === 'genitore' && v !== '' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); };
  const segnaErrore = si => {
    conto.setAttribute('aria-invalid', si ? 'true' : 'false');
    aiuto.classList.toggle('s1-errore', si);
    aiuto.textContent = si ? 'Controlla l\'indirizzo: deve essere come nome@gmail.com. Oppure lascialo vuoto.' : aiutoBase;
  };

  sede.addEventListener('change', e => {
    if (e.target.name !== 's1-chi') return;
    scena.dataset.chi = e.target.value;
    campo.hidden = e.target.value !== 'genitore';
    vai.firstElementChild.textContent = campo.hidden ? 'Voglio provarla' : 'Voglio fargliela provare';
    segnaErrore(false);
    aggiorna();
  });
  conto.addEventListener('input', () => { if (conto.getAttribute('aria-invalid') === 'true' && !sbagliato()) segnaErrore(false); aggiorna(); });
  conto.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); vai.focus(); vai.click(); } });

  // Dopo il tocco non diciamo «fatto»: la posta è aperta, ma l'email parte solo con Invia.
  const mostraDopo = da => {
    q('.s1-vie .s1-altra').href = mailto(da === avviso ? lettere.avviso() : lettera());
    riprova.href = da.href; riprova.target = da.target; riprova.rel = da.rel;
    scena.dataset.fase = 'dopo';
    prima.hidden = true; dopo.hidden = false;
    dopo.querySelector('h3').focus({ preventScroll: true });
    q('.s1-pass').scrollIntoView({ block: 'nearest', behavior: 'instant' });
  };
  vai.addEventListener('click', e => {
    if (sbagliato()) { e.preventDefault(); segnaErrore(true); conto.focus(); return; }
    aggiorna();
    if (!PROVA.link) mostraDopo(vai);
  });
  avviso.addEventListener('click', () => mostraDopo(avviso));
  q('.s1-indietro').addEventListener('click', () => {
    scena.dataset.fase = 'prima';
    dopo.hidden = true; prima.hidden = false;
    vai.focus({ preventScroll: true });
  });

  // Il biglietto entra in scena quando lo si vede.
  if ('IntersectionObserver' in window) {
    const guarda = new IntersectionObserver(v => { if (v.some(x => x.isIntersecting)) { scena.classList.add('s1-visto'); guarda.disconnect(); } }, { threshold: .25 });
    guarda.observe(q('.s1-pass'));
  } else scena.classList.add('s1-visto');

  aggiorna();
})();
