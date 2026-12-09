(() => {
  'use strict';

  /* ---------- Costanti ---------- */

  const DAY = 86400000;
  const LEAD_DAYS = 14; // promemoria: quanti giorni prima del primo giorno di ferie
  const WD = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'];
  const WD3 = ['dom', 'lun', 'mar', 'mer', 'gio', 'ven', 'sab'];
  const MO = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno',
              'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
  const MO3 = ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic'];

  const FIXED = [
    [0, 1, 'Capodanno'],
    [0, 6, 'Epifania'],
    [3, 25, 'Festa della Liberazione'],
    [4, 1, 'Festa del Lavoro'],
    [5, 2, 'Festa della Repubblica'],
    [7, 15, 'Ferragosto'],
    [10, 1, 'Ognissanti'],
    [11, 8, 'Immacolata Concezione'],
    [11, 25, 'Natale'],
    [11, 26, 'Santo Stefano'],
  ];

  const ICON = {
    chevL: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    chevR: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    chevDown: '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    bell: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 3a6 6 0 0 0-6 6v4l-2 3h16l-2-3V9a6 6 0 0 0-6-6zM10 19a2 2 0 0 0 4 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  };

  /* ---------- Date (UTC, per evitare sfasamenti di fuso) ---------- */

  const dow = t => new Date(t).getUTCDay();
  const isWeekend = t => dow(t) === 0 || dow(t) === 6;
  const isOff = (t, H) => isWeekend(t) || H.has(t);
  const pl = (n, one, many) => `${n} ${n === 1 ? one : many}`;
  const pad = n => String(n).padStart(2, '0');

  const now = new Date();
  const THIS_YEAR = now.getFullYear();
  const TODAY = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());

  // Pasqua gregoriana (Meeus/Jones/Butcher) → Lunedì dell'Angelo
  function pasquetta(y) {
    const a = y % 19, b = Math.floor(y / 100), c = y % 100;
    const d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
    const g = Math.floor((b - f + 1) / 3);
    const h = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4), k = c % 4;
    const l = (32 + 2 * e + 2 * i - h - k) % 7;
    const m = Math.floor((a + 11 * h + 22 * l) / 451);
    const month = Math.floor((h + l - 7 * m + 114) / 31);
    const day = ((h + l - 7 * m + 114) % 31) + 1;
    return Date.UTC(y, month - 1, day + 1);
  }

  function calendar(years) {
    const map = new Map();
    for (const y of years) {
      for (const [m, d, name] of FIXED) map.set(Date.UTC(y, m, d), name);
      map.set(pasquetta(y), "Lunedì dell'Angelo");
    }
    return map;
  }

  /* ---------- Logica dei ponti ---------- */

  // Per ogni festività di martedì, mercoledì o giovedì cerca le finestre
  // più lunghe raggiungibili con 1, 2 o 3 giorni di ferie.
  function bridgesOf(year, H) {
    const out = [];
    for (const [t, name] of H) {
      if (new Date(t).getUTCFullYear() !== year) continue;
      const w = dow(t);
      if (w < 2 || w > 4) continue;

      const options = [];
      let bestLen = 0;
      for (let cost = 1; cost <= 3; cost++) {
        let best = null;
        for (let s = -6; s <= 0; s++) {
          for (let e = 0; e <= 6; e++) {
            let vacation = 0;
            for (let o = s; o <= e; o++) {
              if (!isOff(t + o * DAY, H)) vacation++;
            }
            if (vacation !== cost) continue;
            const len = e - s + 1;
            if (!best || len > best.len) {
              best = { cost, len, start: t + s * DAY, end: t + e * DAY };
            }
          }
        }
        if (best && best.len > bestLen && best.len >= cost + 2) {
          options.push(best);
          bestLen = best.len;
        }
      }
      if (options.length) out.push({ date: t, name, options });
    }
    return out.sort((a, b) => a.date - b.date);
  }

  /* ---------- Testi ---------- */

  const fmtShort = t => {
    const d = new Date(t);
    return `${WD3[d.getUTCDay()]} ${d.getUTCDate()} ${MO3[d.getUTCMonth()]}`;
  };
  const shortDay = t => {
    const d = new Date(t);
    return `${d.getUTCDate()} ${MO3[d.getUTCMonth()]}`;
  };

  const optionText = o =>
    `Prendi ${pl(o.cost, 'giorno di ferie', 'giorni di ferie')} e stai a casa ${o.len} giorni`;

  /* ---------- Dati (caricati per anno, su richiesta) ---------- */

  const H = new Map();          // festività di tutti gli anni caricati
  const loadedYears = new Set();
  const cache = new Map();      // anno → ponti
  const registry = new Map();   // data del ponte → ponte

  function bridgesForYear(y) {
    if (!cache.has(y)) {
      if (!loadedYears.has(y)) {
        loadedYears.add(y);
        for (const [t, name] of calendar([y - 1, y, y + 1])) H.set(t, name);
      }
      const list = bridgesOf(y, H);
      list.forEach(b => registry.set(b.date, b));
      cache.set(y, list);
    }
    return cache.get(y);
  }

  // Primo ponte da oggi in poi, anno dopo anno
  function nextBridge() {
    for (let y = THIS_YEAR; y < THIS_YEAR + 50; y++) {
      const found = bridgesForYear(y).find(b => b.date >= TODAY);
      if (found) return found;
    }
    return null;
  }

  /* ---------- Promemoria (file .ics, si apre nel Calendario di iPhone/Mac) ---------- */

  function reminderTime(opt) {
    return Math.max(opt.start - LEAD_DAYS * DAY, TODAY);
  }

  function icsFor(b, opt) {
    const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const d0 = reminderTime(opt);
    const ymd = t => {
      const d = new Date(t);
      return `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}`;
    };
    const esc = s => s.replace(/[\\;,]/g, m => '\\' + m);
    const desc = `Ponte ${b.name}: ${optionText(opt)} (${fmtShort(opt.start)} - ${fmtShort(opt.end)}).`;
    return [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Ponti//IT',
      'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      `UID:ponte-${b.date}-${opt.start}@ponti`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${ymd(d0)}`,
      `DTEND;VALUE=DATE:${ymd(d0 + DAY)}`,
      `SUMMARY:${esc('Chiedi ferie: ' + b.name)}`,
      `DESCRIPTION:${esc(desc)}`,
      'BEGIN:VALARM',
      'ACTION:DISPLAY',
      `DESCRIPTION:${esc('Chiedi ferie per il ponte')}`,
      'TRIGGER:PT9H',
      'END:VALARM',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n') + '\r\n';
  }

  function downloadICS(b, opt) {
    const blob = new Blob([icsFor(b, opt)], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ponte-${b.date}.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  /* ---------- Markup ---------- */

  function stripHTML(o) {
    let html = '';
    for (let t = o.start; t <= o.end; t += DAY) {
      const d = new Date(t);
      const hol = H.has(t);
      const cls = hol ? 'hol' : isWeekend(t) ? 'off' : 'vac';
      const title = hol ? `${fmtShort(t)} · ${H.get(t)}` : fmtShort(t);
      html += `<div class="day ${cls}" title="${title}"><span>${WD3[d.getUTCDay()]}</span><b>${d.getUTCDate()}</b></div>`;
    }
    return `<div class="strip">${html}</div>`;
  }

  function remindButton(b) {
    const opt = b.options[0];
    return `
      <div class="actions">
        <button class="remind" data-remind="${b.date}">
          ${ICON.bell}<span>Promemoria · ${shortDay(reminderTime(opt))}</span>
        </button>
      </div>`;
  }

  function heroHTML(b) {
    const diff = Math.round((b.date - TODAY) / DAY);
    const count = diff === 0 ? 'Oggi' : diff === 1 ? 'Domani' : diff;
    const unit = diff <= 1 ? '' : 'giorni';
    const opt = b.options[0];
    const d = new Date(b.date);
    return `
      <div class="hero-top">
        <div>
          <h2>${b.name}</h2>
          <p class="when">${WD[d.getUTCDay()]} ${d.getUTCDate()} ${MO[d.getUTCMonth()]}</p>
        </div>
        <div class="count"><b>${count}</b>${unit ? `<span>${unit}</span>` : ''}</div>
      </div>
      <p class="advice">${optionText(opt).replace(/(\d+ giorn[oi] di ferie)/, '<strong>$1</strong>')}.</p>
      ${stripHTML(opt)}
      ${remindButton(b)}`;
  }

  function cardHTML(b) {
    const past = b.date < TODAY;
    const d = new Date(b.date);
    const opt = b.options[0];
    const id = `d${b.date}`;
    return `
      <article class="bridge${past ? ' past' : ''}">
        <button class="head" aria-expanded="false" aria-controls="${id}">
          <div class="date"><b>${d.getUTCDate()}</b><span>${MO3[d.getUTCMonth()]}</span></div>
          <div class="meta">
            <h3>${b.name}</h3>
            <p>${WD[d.getUTCDay()]} · ${optionText(opt)}</p>
          </div>
          <span class="chev">${ICON.chevDown}</span>
        </button>
        ${stripHTML(opt)}
        ${past ? '' : remindButton(b)}
        <div class="details" id="${id}" hidden>
          ${b.options.map(o => `
            <div class="opt">
              <p>${optionText(o)}</p>
              <small>${fmtShort(o.start)} → ${fmtShort(o.end)}</small>
              ${stripHTML(o)}
            </div>`).join('')}
        </div>
      </article>`;
  }

  /* ---------- Rendering ---------- */

  const $ = sel => document.querySelector(sel);
  const state = { year: THIS_YEAR };

  function renderYearNav() {
    const prevDisabled = state.year <= THIS_YEAR;
    $('#yearnav').innerHTML = `
      <button data-step="-1" aria-label="Anno precedente" ${prevDisabled ? 'disabled' : ''}>${ICON.chevL}</button>
      <span class="yr" aria-live="polite">${state.year}</span>
      <button data-step="1" aria-label="Anno successivo">${ICON.chevR}</button>`;
  }

  function renderHero() {
    const next = nextBridge();
    $('#hero').innerHTML = next
      ? heroHTML(next)
      : '<p class="empty">Nessun ponte in programma.</p>';
    $('#hero').className = next ? 'hero' : '';
  }

  function renderList() {
    const list = bridgesForYear(state.year);
    const quick = list.filter(b => b.options[0].cost === 1).length;
    $('#stats').textContent =
      `${pl(list.length, 'ponte', 'ponti')} nel ${state.year}` +
      (quick ? ` · ${quick} con un solo giorno di ferie` : '');
    $('#list').innerHTML = list.length
      ? list.map(cardHTML).join('')
      : '<p class="empty">Nessun ponte per quest’anno.</p>';
  }

  function render() {
    renderYearNav();
    renderHero();
    renderList();
  }

  /* ---------- Eventi ---------- */

  document.addEventListener('click', e => {
    const step = e.target.closest('[data-step]');
    if (step && !step.disabled) {
      state.year = Math.max(THIS_YEAR, state.year + Number(step.dataset.step));
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const remind = e.target.closest('[data-remind]');
    if (remind) {
      const b = registry.get(Number(remind.dataset.remind));
      if (b) {
        downloadICS(b, b.options[0]);
        const label = remind.querySelector('span');
        if (!remind.dataset.label) remind.dataset.label = label.textContent;
        label.textContent = 'Aggiunto al calendario';
        remind.classList.add('done');
        clearTimeout(remind._t);
        remind._t = setTimeout(() => {
          label.textContent = remind.dataset.label;
          remind.classList.remove('done');
        }, 2200);
      }
      return;
    }

    const head = e.target.closest('.head');
    if (head) {
      const card = head.closest('.bridge');
      const open = head.getAttribute('aria-expanded') === 'true';
      head.setAttribute('aria-expanded', String(!open));
      document.getElementById(head.getAttribute('aria-controls')).hidden = open;
      card.classList.toggle('open', !open);
    }
  });

  render();
})();
