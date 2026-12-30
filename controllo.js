// Controllo di un messaggio nella pagina messaggio-truffa: usa motore.js, lo stesso della pagina iniziale. Niente viene inviato.
(() => {
  const uno = s => document.querySelector(s), campo = uno('#messaggio'), verdetto = uno('#verdetto');
  const esempi = [
    ['Mamma, ho cambiato numero', 'Ciao mamma, ho cambiato numero, questo è quello nuovo. Mi servono 900 euro oggi per una bolletta, te li ridò domani.'],
    ['Il pacco fermo', 'Il tuo pacco è in giacenza. Paga 1,99 euro per la riconsegna su https://consegna-pacchi.example.top/paga entro oggi.'],
    ['La pizza alle 8', 'Ci vediamo alle 8 per la pizza? Porto io il dolce.'],
  ];
  uno('#esempi').insertAdjacentHTML('beforeend', esempi.map(([t], i) => `<button type="button" data-esempio="${i}">${t}</button>`).join(''));
  let motore;
  const carica = () => motore ||= new Promise((ok, no) => {
    const s = document.createElement('script');
    s.src = 'motore.js'; s.onload = () => ok(GuardaspalleMotore); s.onerror = () => { motore = null; no(new Error('motore')); };
    document.head.append(s);
  });
  const scheda = (tipo, titolo, righe, link) => {
    const d = document.createElement('div'), h = document.createElement('h3');
    d.className = 'verdetto ' + tipo; h.textContent = titolo; d.append(h);
    righe.forEach(r => { const p = document.createElement('p'); p.textContent = r; d.append(p); });
    if (link) { const a = document.createElement('a'); a.href = 'cosa-fare.html'; a.textContent = 'Ho già fatto quello che chiedeva'; d.append(a); }
    verdetto.replaceChildren(d);
    if (d.getBoundingClientRect().bottom > innerHeight) d.scrollIntoView({ block: 'nearest' });
  };
  const esamina = async () => {
    const testo = campo.value.trim();
    if (!testo) { verdetto.replaceChildren(); campo.focus(); return; }
    try {
      const r = JSON.parse((await carica()).chiedi(testo));
      if (r.livello === 'niente') scheda('', 'Non ho trovato i segnali che conosco', ['Non è un via libera. Se chi scrive chiede soldi o un codice, chiamalo tu al numero che conosci già.']);
      else scheda(r.livello, r.titolo, [...r.righe, ...r.motivi], true);
    } catch { scheda('attenzione', 'Non sono riuscito a controllarlo', ['Nel dubbio non aprire link e non dare codici.']); }
  };
  uno('#controllo').addEventListener('submit', e => { e.preventDefault(); esamina(); });
  uno('#esempi').addEventListener('click', e => { const b = e.target.closest('[data-esempio]'); if (b) { campo.value = esempi[b.dataset.esempio][1]; esamina(); } });
})();
