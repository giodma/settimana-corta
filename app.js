(() => {
  'use strict';

  /* ---------- Costanti ---------- */

  const DAY = 86400000;
  const LEAD_DAYS = 14;
  const STORAGE_KEY = 'settimana_corta_v2';

  const WD = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'];
  const WD3 = ['dom', 'lun', 'mar', 'mer', 'gio', 'ven', 'sab'];
  const MO = [
    'gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno',
    'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre',
  ];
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

  const PATRON_PRESETS = [
    { id: 'milano', city: 'Milano', name: "Sant'Ambrogio", month: 11, day: 7 },
    { id: 'roma', city: 'Roma', name: 'SS. Pietro e Paolo', month: 5, day: 29 },
    { id: 'torino', city: 'Torino', name: 'San Giovanni Battista', month: 5, day: 24 },
    { id: 'firenze', city: 'Firenze', name: 'San Giovanni Battista', month: 5, day: 24 },
    { id: 'genova', city: 'Genova', name: 'San Giovanni Battista', month: 5, day: 24 },
    { id: 'napoli', city: 'Napoli', name: 'San Gennaro', month: 8, day: 19 },
    { id: 'bologna', city: 'Bologna', name: 'San Petronio', month: 9, day: 4 },
    { id: 'palermo', city: 'Palermo', name: 'Santa Rosalia', month: 6, day: 15 },
    { id: 'bari', city: 'Bari', name: 'San Nicola', month: 11, day: 6 },
    { id: 'catania', city: 'Catania', name: "Sant'Agata", month: 1, day: 5 },
    { id: 'padova', city: 'Padova', name: "Sant'Antonio", month: 5, day: 13 },
    { id: 'verona', city: 'Verona', name: 'San Zeno', month: 4, day: 21 },
    { id: 'trieste', city: 'Trieste', name: 'San Giusto', month: 10, day: 3 },
    { id: 'brescia', city: 'Brescia', name: 'SS. Faustino e Giovita', month: 1, day: 15 },
    { id: 'bergamo', city: 'Bergamo', name: "Sant'Alessandro", month: 7, day: 26 },
    { id: 'modena', city: 'Modena', name: 'San Geminiano', month: 0, day: 31 },
    { id: 'parma', city: 'Parma', name: "Sant'Ilario", month: 0, day: 13 },
    { id: 'cagliari', city: 'Cagliari', name: 'San Saturnino', month: 9, day: 30 },
    { id: 'venezia', city: 'Venezia', name: 'San Marco', month: 3, day: 25 },
  ];

  const ICON = {
    chevL: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    chevR: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    bell: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M12 3a6 6 0 0 0-6 6v4l-2 3h16l-2-3V9a6 6 0 0 0-6-6zM10 19a2 2 0 0 0 4 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    cal: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><rect x="3" y="4.5" width="18" height="16.5" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 2.5v4M16 2.5v4M3 9.5h18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    check: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    plus: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
    pin: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M12 21s7-5.7 7-11a7 7 0 1 0-14 0c0 5.3 7 11 7 11z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="10" r="2.2" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
    spark: '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M12 3l2.2 6.2L20.5 11l-6.3 1.8L12 19l-2.2-6.2L3.5 11l6.3-1.8L12 3z" fill="currentColor"/></svg>',
    sun: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="4.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 2.5v2.2M12 19.3v2.2M4.7 4.7l1.6 1.6M17.7 17.7l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.7 19.3l1.6-1.6M17.7 6.3l1.6-1.6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    moon: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M20 14.2A8 8 0 0 1 9.8 4a8.2 8.2 0 1 0 10.2 10.2z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    bag: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="4" y="7" width="16" height="13" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M4 12h16" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
    download: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M12 4v11m0 0l-4-4m4 4l4-4M4 19h16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  };

  /* ---------- Date (UTC) ---------- */

  const dow = t => new Date(t).getUTCDay();
  const isWeekend = t => dow(t) === 0 || dow(t) === 6;
  const isOff = (t, H) => isWeekend(t) || H.has(t);
  const pl = (n, one, many) => `${n} ${n === 1 ? one : many}`;
  const pad = n => String(n).padStart(2, '0');
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const escHTML = s => String(s).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));

  const now = new Date();
  const THIS_YEAR = now.getFullYear();
  const TODAY = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());

  // Pasqua gregoriana (Meeus/Jones/Butcher)
  function easterSunday(y) {
    const a = y % 19;
    const b = Math.floor(y / 100);
    const c = y % 100;
    const d = Math.floor(b / 4);
    const e = b % 4;
    const f = Math.floor((b + 8) / 25);
    const g = Math.floor((b - f + 1) / 3);
    const h = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4);
    const k = c % 4;
    const l = (32 + 2 * e + 2 * i - h - k) % 7;
    const m = Math.floor((a + 11 * h + 22 * l) / 451);
    const month = Math.floor((h + l - 7 * m + 114) / 31);
    const day = ((h + l - 7 * m + 114) % 31) + 1;
    return Date.UTC(y, month - 1, day);
  }

  function buildHolidayMap(years, patron) {
    const map = new Map();
    const add = (t, name) => {
      if (map.has(t)) {
        const existing = map.get(t);
        if (!existing.includes(name)) map.set(t, `${existing} · ${name}`);
      } else {
        map.set(t, name);
      }
    };

    for (const y of years) {
      for (const [m, d, name] of FIXED) add(Date.UTC(y, m, d), name);
      const easter = easterSunday(y);
      add(easter, 'Pasqua');
      add(easter + DAY, "Lunedì dell'Angelo");
      if (patron && Number.isInteger(patron.month) && Number.isInteger(patron.day)) {
        const dt = Date.UTC(y, patron.month, patron.day);
        if (new Date(dt).getUTCMonth() === patron.month) {
          add(dt, patron.name);
        }
      }
    }
    return map;
  }

  /* ---------- Stato persistente ---------- */

  function loadStorage() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  const saved = loadStorage();

  const state = {
    year: THIS_YEAR,
    maxCost: [3, 4, 5].includes(saved.maxCost) ? saved.maxCost : 4,
    includeLongWeekends: saved.includeLongWeekends !== false,
    patron: saved.patron || null, // { id?, city?, name, month, day }
    theme: saved.theme || 'auto', // 'auto' | 'light' | 'dark'
    budget: Number.isFinite(saved.budget) && saved.budget > 0 ? saved.budget : 10,
    planned: saved.planned && typeof saved.planned === 'object' ? saved.planned : {},
    // selectedOptById: runtime map clusterId -> optionKey
    selectedOpt: {},
  };

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        maxCost: state.maxCost,
        includeLongWeekends: state.includeLongWeekends,
        patron: state.patron,
        theme: state.theme,
        budget: state.budget,
        planned: state.planned,
      }));
    } catch {
      // ignore storage quota / private mode
    }
  }

  /* ---------- Formattazione date ---------- */

  const fmtShort = t => {
    const d = new Date(t);
    return `${WD3[d.getUTCDay()]} ${d.getUTCDate()} ${MO3[d.getUTCMonth()]}`;
  };

  const fmtDayMonth = t => {
    const d = new Date(t);
    return `${d.getUTCDate()} ${MO3[d.getUTCMonth()]}`;
  };

  const fmtFull = (t, withYear = false) => {
    const d = new Date(t);
    return `${cap(WD[d.getUTCDay()])} ${d.getUTCDate()} ${MO[d.getUTCMonth()]}` +
      (withYear ? ` ${d.getUTCFullYear()}` : '');
  };

  function fmtVacationList(days) {
    if (!days.length) return 'Nessun giorno di ferie richiesto';
    if (days.length <= 3) return days.map(fmtShort).join(', ');
    // Verifica se sono consecutivi
    let contiguous = true;
    for (let i = 1; i < days.length; i++) {
      if (days[i] - days[i - 1] !== DAY) {
        contiguous = false;
        break;
      }
    }
    if (contiguous) {
      return `dal ${fmtShort(days[0])} al ${fmtShort(days[days.length - 1])}`;
    }
    return days.map(fmtShort).join(', ');
  }

  function optionHeadline(o) {
    if (o.cost === 0) return `Weekend lungo: ${o.len} giorni senza ferie`;
    return `Prendi ${pl(o.cost, 'giorno di ferie', 'giorni di ferie')} e stai a casa ${o.len} giorni`;
  }

  /* ---------- Motore di calcolo dei ponti ---------- */

  function workingDaysBetween(t1, t2, H) {
    let count = 0;
    for (let t = t1 + DAY; t < t2; t += DAY) {
      if (!isOff(t, H)) count++;
    }
    return count;
  }

  function clusterTitle(holidays) {
    if (holidays.length === 1) return holidays[0].name;
    const names = holidays.map(h => h.name);
    if (names.length === 2) {
      const second = names[1];
      const conj = /^[Ee]/.test(second) ? ' ed ' : ' e ';
      return `${names[0]}${conj}${second}`;
    }
    return `${names[0]}, ${names[1]} e ${names[names.length - 1]}`;
  }

  function optionKey(o) {
    return `${o.start}_${o.end}_${o.cost}`;
  }

  function optionHint(o, allSameCost) {
    if (allSameCost.length <= 1) return '';
    if (!o.vacDays.length) return '';
    if (o.vacDays.length === 1) return fmtShort(o.vacDays[0]);
    const first = o.vacDays[0];
    const last = o.vacDays[o.vacDays.length - 1];
    const monthsDifferAcrossGroup = new Set(allSameCost.map(x => new Date(x.vacDays[0]).getUTCMonth())).size > 1;
    if (monthsDifferAcrossGroup) {
      const d1 = new Date(first);
      const d2 = new Date(last);
      return d1.getUTCMonth() === d2.getUTCMonth()
        ? `${d1.getUTCDate()}–${d2.getUTCDate()} ${MO3[d1.getUTCMonth()]}`
        : `${fmtDayMonth(first)}–${fmtDayMonth(last)}`;
    }
    return `${WD3[dow(first)]}–${WD3[dow(last)]}`;
  }

  function pickDefaultOption(options) {
    // 1. Se esiste un super-weekend gratuito da 4+ giorni (es. S. Ambrogio + Immacolata), è il consiglio principale
    const freeLong = options.find(o => o.cost === 0 && o.len >= 4);
    if (freeLong) return freeLong;

    // 2. Se esiste un ponte classico con 1 o 2 giorni di ferie, scegli il più efficiente (len/cost, poi cost minore)
    const classic = options.filter(o => o.cost >= 1 && o.cost <= 2);
    if (classic.length) {
      return classic.slice().sort((a, b) => (b.len / b.cost) - (a.len / a.cost) || a.cost - b.cost)[0];
    }

    // 3. Se esiste un weekend lungo naturale (cost=0), mostralo subito (con le opzioni da 3-4g subito cliccabili)
    const free3 = options.find(o => o.cost === 0);
    if (free3) return free3;

    // 4. Altrimenti il primo ponte disponibile
    return options[0];
  }

  function computeBridges(year, H, maxCost, includeLongWeekends) {
    // Festività infrasettimanali (lun-ven) dell'anno selezionato
    const weekdayHolidays = [];
    for (const [t, name] of H) {
      if (new Date(t).getUTCFullYear() !== year) continue;
      if (isWeekend(t)) continue;
      weekdayHolidays.push({ date: t, name });
    }
    weekdayHolidays.sort((a, b) => a.date - b.date);

    // Raggruppa festività vicine (evita card duplicate per Capodanno+Epifania, Natale+S.Stefano, ecc.)
    const clusters = [];
    for (const h of weekdayHolidays) {
      const prev = clusters[clusters.length - 1];
      if (prev) {
        const lastH = prev[prev.length - 1];
        const gapDays = (h.date - lastH.date) / DAY;
        const workGap = workingDaysBetween(lastH.date, h.date, H);
        if (gapDays <= 6 && workGap <= 4) {
          prev.push(h);
          continue;
        }
      }
      clusters.push([h]);
    }

    const out = [];

    for (const holidays of clusters) {
      const firstDate = holidays[0].date;
      const lastDate = holidays[holidays.length - 1].date;
      const searchStart = firstDate - 10 * DAY;
      const searchEnd = lastDate + 10 * DAY;
      const holidaySet = new Set(holidays.map(h => h.date));

      const rawOptions = [];
      let bestLen = 0;

      for (let cost = 0; cost <= maxCost; cost++) {
        if (cost === 0 && !includeLongWeekends) continue;

        let maxLenForCost = 0;
        let candidates = [];

        for (let s = searchStart; s <= lastDate; s += DAY) {
          // Deve iniziare in un giorno non lavorativo ed essere massimale a sinistra
          if (!isOff(s, H) || isOff(s - DAY, H)) continue;

          let vac = 0;
          let containsClusterHoliday = false;
          const vacDays = [];

          for (let e = s; e <= searchEnd; e += DAY) {
            if (!isOff(e, H)) {
              vac++;
              if (vac > cost) break;
              vacDays.push(e);
            }
            if (holidaySet.has(e)) containsClusterHoliday = true;

            if (vac === cost && containsClusterHoliday && isOff(e, H) && !isOff(e + DAY, H)) {
              const len = Math.round((e - s) / DAY) + 1;
              const minLen = cost === 0 ? 3 : cost + 3;
              if (len >= minLen) {
                if (len > maxLenForCost) {
                  maxLenForCost = len;
                  candidates = [{
                    cost,
                    len,
                    start: s,
                    end: e,
                    vacDays: vacDays.slice(),
                    ratio: cost > 0 ? len / cost : Infinity,
                  }];
                } else if (len === maxLenForCost) {
                  candidates.push({
                    cost,
                    len,
                    start: s,
                    end: e,
                    vacDays: vacDays.slice(),
                    ratio: cost > 0 ? len / cost : Infinity,
                  });
                }
              }
            }
          }
        }

        if (maxLenForCost > bestLen && candidates.length) {
          // Deduplica eventuali finestre identiche e limita a max 2 scelte simmetriche
          const seen = new Set();
          const unique = [];
          for (const c of candidates) {
            const k = optionKey(c);
            if (!seen.has(k)) {
              seen.add(k);
              unique.push(c);
            }
          }
          // Se più di 2 pareggi, prendi prima e ultima (le 2 estreme più leggibili)
          const picked = unique.length > 2 ? [unique[0], unique[unique.length - 1]] : unique;
          rawOptions.push(...picked);
          bestLen = maxLenForCost;
        }
      }

      if (!rawOptions.length) continue;

      // Etichette per le opzioni (aggiunge hint se esistono due opzioni con stesso costo)
      for (const o of rawOptions) {
        const sameCost = rawOptions.filter(x => x.cost === o.cost);
        o.key = optionKey(o);
        o.hint = optionHint(o, sameCost);
      }

      const defaultOpt = pickDefaultOption(rawOptions);
      const id = `${year}-${firstDate}`;
      const endDate = lastDate;
      const isPast = endDate < TODAY && rawOptions.every(o => o.end < TODAY);

      out.push({
        id,
        year,
        date: firstDate,
        endDate,
        holidays,
        name: clusterTitle(holidays),
        options: rawOptions,
        defaultKey: defaultOpt.key,
        isPast,
      });
    }

    return out;
  }

  /* ---------- Cache dati ---------- */

  let holidayMap = new Map();
  const loadedYears = new Set();
  const bridgeCache = new Map();
  const clusterRegistry = new Map();

  function resetDataCache() {
    holidayMap = new Map();
    loadedYears.clear();
    bridgeCache.clear();
    clusterRegistry.clear();
  }

  function ensureYearsLoaded(y) {
    if (!loadedYears.has(y)) {
      loadedYears.add(y);
      const partial = buildHolidayMap([y - 1, y, y + 1], state.patron);
      for (const [t, name] of partial) {
        holidayMap.set(t, name);
      }
    }
  }

  function bridgesForYear(y) {
    const cacheKey = `${y}|${state.maxCost}|${state.includeLongWeekends}`;
    if (!bridgeCache.has(cacheKey)) {
      ensureYearsLoaded(y);
      const list = computeBridges(y, holidayMap, state.maxCost, state.includeLongWeekends);
      list.forEach(c => clusterRegistry.set(c.id, c));
      bridgeCache.set(cacheKey, list);
    }
    return bridgeCache.get(cacheKey);
  }

  function getActiveOption(cluster) {
    const plannedKey = state.planned[cluster.year]?.[cluster.id];
    const desiredKey = state.selectedOpt[cluster.id] || plannedKey || cluster.defaultKey;
    return cluster.options.find(o => o.key === desiredKey) ||
      cluster.options.find(o => o.key === cluster.defaultKey) ||
      cluster.options[0];
  }

  function nextUpcomingBridge() {
    for (let y = THIS_YEAR; y < THIS_YEAR + 15; y++) {
      const list = bridgesForYear(y);
      // Cerca il prossimo ponte che non è ancora finito (preferibilmente da iniziare)
      const found = list.find(b => {
        const opt = getActiveOption(b);
        return opt.end >= TODAY;
      });
      if (found) return found;
    }
    return null;
  }

  function bestBridgeOfYear(y) {
    const list = bridgesForYear(y);
    if (!list.length) return null;
    let best = null;
    let bestScore = -1;
    for (const c of list) {
      for (const o of c.options) {
        const inYearBonus = o.vacDays.every(d => new Date(d).getUTCFullYear() === y) ? 0.1 : 0;
        const score = (o.cost === 0 ? o.len * 1.4 : (o.len / o.cost) * 2 + o.len * 0.45) + inYearBonus;
        if (score > bestScore) {
          bestScore = score;
          best = { cluster: c, opt: o };
        }
      }
    }
    return best;
  }

  /* ---------- Esportazione Calendario (.ics) ---------- */

  function reminderTime(opt) {
    const target = opt.vacDays.length ? opt.vacDays[0] : opt.start;
    return Math.max(target - LEAD_DAYS * DAY, TODAY);
  }

  const ymd = t => {
    const d = new Date(t);
    return `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}`;
  };

  const escICS = s => String(s).replace(/[\\;,]/g, m => '\\' + m).replace(/\n/g, '\\n');

  function makeVEvent({ uid, start, endExclusive, summary, description, alarm }) {
    const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const lines = [
      'BEGIN:VEVENT',
      `UID:${uid}`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${ymd(start)}`,
      `DTEND;VALUE=DATE:${ymd(endExclusive)}`,
      `SUMMARY:${escICS(summary)}`,
      `DESCRIPTION:${escICS(description)}`,
    ];
    if (alarm) {
      lines.push(
        'BEGIN:VALARM',
        'ACTION:DISPLAY',
        `DESCRIPTION:${escICS(alarm)}`,
        'TRIGGER:PT9H',
        'END:VALARM',
      );
    }
    lines.push('END:VEVENT');
    return lines.join('\r\n');
  }

  function wrapICS(events) {
    return [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Settimana Corta//IT',
      'CALSCALE:GREGORIAN',
      ...events,
      'END:VCALENDAR',
    ].join('\r\n') + '\r\n';
  }

  function downloadICSFile(filename, content) {
    const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  function exportReminderICS(cluster, opt) {
    const d0 = reminderTime(opt);
    const vacText = opt.vacDays.length ? `Ferie da richiedere: ${fmtVacationList(opt.vacDays)}.` : 'Nessun giorno di ferie richiesto.';
    const desc = `${cluster.name}: ${optionHeadline(opt)} (${fmtShort(opt.start)} → ${fmtShort(opt.end)}).\n${vacText}`;
    const event = makeVEvent({
      uid: `rem-${cluster.id}-${opt.key}@settimanacorta`,
      start: d0,
      endExclusive: d0 + DAY,
      summary: opt.cost > 0 ? `Chiedi ferie: ${cluster.name}` : `Promemoria ponte: ${cluster.name}`,
      description: desc,
      alarm: `Promemoria ferie per ${cluster.name}`,
    });
    downloadICSFile(`promemoria-${cluster.id}.ics`, wrapICS([event]));
    showSnackbar(`Promemoria per ${cluster.name} scaricato (.ics)`);
  }

  function exportVacationICS(cluster, opt) {
    const vacText = opt.vacDays.length ? `Ferie: ${fmtVacationList(opt.vacDays)}.` : 'Weekend lungo senza ferie.';
    const desc = `${optionHeadline(opt)}.\n${vacText}`;
    const event = makeVEvent({
      uid: `vac-${cluster.id}-${opt.key}@settimanacorta`,
      start: opt.start,
      endExclusive: opt.end + DAY,
      summary: `Ponte ${cluster.name} (${opt.len} gg)`,
      description: desc,
      alarm: null,
    });
    downloadICSFile(`ponte-${cluster.id}.ics`, wrapICS([event]));
    showSnackbar(`Evento ferie (${fmtDayMonth(opt.start)} – ${fmtDayMonth(opt.end)}) scaricato`);
  }

  function exportYearPlanICS() {
    const list = bridgesForYear(state.year);
    const yearPlan = state.planned[state.year] || {};
    const events = [];
    for (const c of list) {
      const k = yearPlan[c.id];
      if (!k) continue;
      const opt = c.options.find(o => o.key === k) || getActiveOption(c);
      const vacText = opt.vacDays.length ? `Ferie: ${fmtVacationList(opt.vacDays)}.` : 'Weekend lungo senza ferie.';
      events.push(makeVEvent({
        uid: `plan-vac-${c.id}-${opt.key}@settimanacorta`,
        start: opt.start,
        endExclusive: opt.end + DAY,
        summary: `Ponte ${c.name} (${opt.len} gg)`,
        description: `${optionHeadline(opt)}.\n${vacText}`,
      }));
      if (opt.cost > 0) {
        const d0 = reminderTime(opt);
        events.push(makeVEvent({
          uid: `plan-rem-${c.id}-${opt.key}@settimanacorta`,
          start: d0,
          endExclusive: d0 + DAY,
          summary: `Chiedi ferie: ${c.name}`,
          description: `${optionHeadline(opt)} (${fmtShort(opt.start)} → ${fmtShort(opt.end)}).\n${vacText}`,
          alarm: `Chiedi ferie per ${c.name}`,
        }));
      }
    }
    if (!events.length) return;
    downloadICSFile(`piano-ponti-${state.year}.ics`, wrapICS(events));
    showSnackbar(`Piano ponti ${state.year} esportato (${events.length} eventi)`);
  }

  /* ---------- Markup helpers ---------- */

  function stripHTML(opt) {
    let html = '';
    let prevMonth = -1;
    const spansMonths = new Date(opt.start).getUTCMonth() !== new Date(opt.end).getUTCMonth();

    for (let t = opt.start; t <= opt.end; t += DAY) {
      const d = new Date(t);
      const month = d.getUTCMonth();
      const hol = holidayMap.has(t);
      const cls = hol ? 'hol' : isWeekend(t) ? 'off' : 'vac';
      const title = hol
        ? `${fmtShort(t)} · ${holidayMap.get(t)}`
        : isWeekend(t)
          ? `${fmtShort(t)} · Weekend`
          : `${fmtShort(t)} · Giorno di ferie`;
      const showMo = spansMonths && (month !== prevMonth);
      prevMonth = month;
      html += `
        <div class="day ${cls}" title="${escHTML(title)}">
          <span>${WD3[d.getUTCDay()]}</span>
          <b>${d.getUTCDate()}</b>
          ${showMo ? `<em>${MO3[month]}</em>` : ''}
        </div>`;
    }
    return `<div class="strip-scroll"><div class="strip">${html}</div></div>`;
  }

  function ratioBadgeHTML(opt) {
    if (opt.cost === 0) {
      return `<span class="ratio-badge free">Gratis · ${opt.len} gg</span>`;
    }
    const mult = (opt.len / opt.cost).toFixed(1).replace('.0', '');
    return `<span class="ratio-badge" title="Rapporto giorni liberi su giorni di ferie">×${mult} · ${opt.len} gg</span>`;
  }

  function cardActionsHTML(cluster, opt, { isPlanned, hideActions }) {
    if (hideActions) return '';
    const remDate = fmtDayMonth(reminderTime(opt));
    return `
      <div class="card-actions">
        <button class="m3-btn tonal ${isPlanned ? 'active-plan' : ''}" type="button" data-plan="${cluster.id}">
          ${isPlanned ? ICON.check : ICON.plus}
          <span>${isPlanned ? 'Pianificato' : 'Pianifica'}</span>
        </button>
        <span class="spacer"></span>
        ${opt.cost > 0 ? `
          <button class="m3-btn outlined" type="button" data-remind="${cluster.id}" title="Scarica promemoria 14 giorni prima">
            ${ICON.bell}<span>Promemoria · ${remDate}</span>
          </button>` : ''}
        <button class="m3-btn outlined" type="button" data-save-cal="${cluster.id}" title="Aggiungi i giorni di ponte al calendario">
          ${ICON.cal}<span>Salva ponte</span>
        </button>
      </div>`;
  }

  /* ---------- Rendering ---------- */

  const $ = sel => document.querySelector(sel);

  function renderTheme() {
    const root = document.documentElement;
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDark = state.theme === 'dark' || (state.theme === 'auto' && prefersDark);

    if (state.theme === 'auto') {
      root.removeAttribute('data-theme');
    } else {
      root.setAttribute('data-theme', state.theme);
    }

    const btn = $('#themeToggle');
    btn.innerHTML = isDark ? ICON.sun : ICON.moon;
    btn.setAttribute('aria-label', isDark ? 'Passa al tema chiaro' : 'Passa al tema scuro');
    btn.title = isDark ? 'Passa al tema chiaro' : 'Passa al tema scuro';
  }

  function renderTopAndControls() {
    const prevDisabled = state.year <= THIS_YEAR;
    $('#yearnav').innerHTML = `
      <button type="button" data-step="-1" aria-label="Anno precedente" ${prevDisabled ? 'disabled' : ''}>${ICON.chevL}</button>
      <span class="yr" aria-live="polite">${state.year}</span>
      <button type="button" data-step="1" aria-label="Anno successivo">${ICON.chevR}</button>`;

    $('#pageTitle').textContent = `Ponti del ${state.year}`;
    const jump = $('#jumpToday');
    jump.textContent = `Torna al ${THIS_YEAR}`;
    jump.classList.toggle('hidden', state.year === THIS_YEAR);

    // Patrono chip
    const pBtn = $('#patronBtn');
    pBtn.querySelector('.chip-icon').innerHTML = ICON.pin;
    if (state.patron) {
      const label = state.patron.city
        ? `${state.patron.city} · ${state.patron.day} ${MO3[state.patron.month]}`
        : `${state.patron.name} · ${state.patron.day} ${MO3[state.patron.month]}`;
      $('#patronLabel').textContent = label;
      pBtn.classList.add('active');
    } else {
      $('#patronLabel').textContent = 'Santo Patrono';
      pBtn.classList.remove('active');
    }

    // Weekend lunghi toggle
    const lwBtn = $('#longWeekendToggle');
    lwBtn.classList.toggle('active', state.includeLongWeekends);
    lwBtn.setAttribute('aria-pressed', String(state.includeLongWeekends));
    lwBtn.querySelector('.chip-check').innerHTML = state.includeLongWeekends ? ICON.check : '';

    // Segmented maxCost
    document.querySelectorAll('#maxCostGroup button').forEach(btn => {
      const val = Number(btn.dataset.maxCost);
      btn.classList.toggle('active', val === state.maxCost);
      btn.setAttribute('aria-pressed', String(val === state.maxCost));
    });
  }

  function renderPlanner() {
    const list = bridgesForYear(state.year);
    const yearPlan = state.planned[state.year] || {};
    const chosen = [];

    for (const c of list) {
      const k = yearPlan[c.id];
      if (!k) continue;
      const opt = c.options.find(o => o.key === k) || getActiveOption(c);
      chosen.push({ cluster: c, opt });
    }

    if (!chosen.length) {
      $('#planner').innerHTML = '';
      return;
    }

    // Deduplica giorni nel caso due ponti pianificati si tocchino
    const vacSet = new Set();
    const offSet = new Set();
    for (const { opt } of chosen) {
      opt.vacDays.forEach(d => vacSet.add(d));
      for (let t = opt.start; t <= opt.end; t += DAY) offSet.add(t);
    }

    const totalVac = vacSet.size;
    const totalOff = offSet.size;
    const ratio = totalVac > 0 ? `${(totalOff / totalVac).toFixed(1).replace('.0', '')}×` : '∞';
    const pct = Math.min(100, Math.round((totalVac / Math.max(1, state.budget)) * 100));
    const over = totalVac > state.budget;

    $('#planner').innerHTML = `
      <div class="planner-surface">
        <div class="planner-top">
          <div class="planner-title-wrap">
            <div class="planner-badge">${ICON.bag}</div>
            <div>
              <h2 class="planner-title">Il tuo piano ferie ${state.year}</h2>
              <p class="planner-sub">${pl(chosen.length, 'ponte selezionato', 'ponti selezionati')}${over ? ` · oltre budget di ${pl(totalVac - state.budget, 'giorno', 'giorni')}` : ` · ${pl(Math.max(0, state.budget - totalVac), 'giorno residuo', 'giorni residui')}`}</p>
            </div>
          </div>
          <div class="planner-actions">
            <button class="m3-btn filled" type="button" id="exportPlanBtn">
              ${ICON.download}<span>Esporta piano (.ics)</span>
            </button>
            <button class="m3-btn text" type="button" id="clearPlanBtn">Azzera</button>
          </div>
        </div>

        <div class="planner-metrics">
          <div class="metric-box accent-vac">
            <span>Ferie usate</span>
            <strong>${totalVac} gg</strong>
          </div>
          <div class="metric-box accent-off">
            <span>Giorni a casa</span>
            <strong>${totalOff} gg</strong>
          </div>
          <div class="metric-box accent-ratio">
            <span>Rendimento</span>
            <strong>${ratio}</strong>
          </div>
        </div>

        <div class="budget-bar-wrap">
          <div class="budget-track" aria-label="Utilizzo budget ferie">
            <div class="budget-fill ${over ? 'over' : ''}" style="width: ${pct}%"></div>
          </div>
          <label class="budget-control">
            <span>Budget</span>
            <input id="budgetInput" type="number" min="1" max="60" value="${state.budget}" aria-label="Budget giorni di ferie" />
            <span>gg</span>
          </label>
        </div>
      </div>`;
  }

  function renderHero() {
    const heroEl = $('#hero');
    const isCurrentYear = state.year === THIS_YEAR;

    if (isCurrentYear) {
      const next = nextUpcomingBridge();
      if (!next) {
        heroEl.innerHTML = '';
        return;
      }
      const opt = getActiveOption(next);
      const diff = Math.round((opt.start - TODAY) / DAY);
      let countdown = '';
      if (diff <= 0) countdown = 'In corso';
      else if (diff === 1) countdown = 'Domani';
      else countdown = `Tra ${diff} giorni`;

      const showYear = new Date(next.date).getUTCFullYear() !== THIS_YEAR;
      const dateLabel = next.holidays.length > 1
        ? `${fmtFull(next.date, showYear)} – ${fmtFull(next.endDate, showYear)}`
        : fmtFull(next.date, showYear);

      heroEl.innerHTML = `
        <div class="hero-surface">
          <div class="hero-eyebrow-row">
            <span class="eyebrow-badge">${ICON.spark} Prossima occasione</span>
            <span class="countdown-pill">${countdown}</span>
          </div>
          <div class="hero-main">
            <div>
              <h2 class="hero-title">${escHTML(next.name)}</h2>
              <p class="hero-date">${dateLabel}</p>
            </div>
            <div class="hero-stat-pill">
              <b>${opt.len}</b>
              <span>giorni liberi</span>
            </div>
          </div>
          <p class="hero-advice">
            ${opt.cost === 0
              ? 'Weekend lungo naturale: <strong>nessun giorno di ferie</strong> necessario.'
              : `Prendi <strong>${pl(opt.cost, 'giorno di ferie', 'giorni di ferie')}</strong> (${fmtVacationList(opt.vacDays)}).`}
          </p>
          ${stripHTML(opt)}
          <div class="card-actions">
            ${opt.cost > 0 ? `
              <button class="m3-btn filled" type="button" data-remind="${next.id}">
                ${ICON.bell}<span>Promemoria · ${fmtDayMonth(reminderTime(opt))}</span>
              </button>` : ''}
            <button class="m3-btn tonal" type="button" data-save-cal="${next.id}">
              ${ICON.cal}<span>Salva nel calendario</span>
            </button>
          </div>
        </div>`;
      return;
    }

    // Per anni futuri: evidenzia la migliore occasione di quell'anno
    const best = bestBridgeOfYear(state.year);
    if (!best) {
      heroEl.innerHTML = '';
      return;
    }
    const { cluster, opt } = best;
    const dateLabel = cluster.holidays.length > 1
      ? `${fmtFull(cluster.date)} – ${fmtFull(cluster.endDate)}`
      : fmtFull(cluster.date);

    heroEl.innerHTML = `
      <div class="hero-surface">
        <div class="hero-eyebrow-row">
          <span class="eyebrow-badge">${ICON.spark} Miglior occasione del ${state.year}</span>
          ${ratioBadgeHTML(opt)}
        </div>
        <div class="hero-main">
          <div>
            <h2 class="hero-title">${escHTML(cluster.name)}</h2>
            <p class="hero-date">${dateLabel}</p>
          </div>
          <div class="hero-stat-pill">
            <b>${opt.len}</b>
            <span>giorni liberi</span>
          </div>
        </div>
        <p class="hero-advice">
          ${opt.cost === 0
            ? '<strong>0 giorni di ferie</strong> per una pausa lunga.'
            : `Con <strong>${pl(opt.cost, 'giorno di ferie', 'giorni di ferie')}</strong> (${fmtVacationList(opt.vacDays)}) fai ${opt.len} giorni consecutivi.`}
        </p>
        ${stripHTML(opt)}
      </div>`;
  }

  function cardHTML(cluster) {
    const opt = getActiveOption(cluster);
    const d = new Date(cluster.date);
    const isPlanned = Boolean(state.planned[state.year]?.[cluster.id]);
    const dateSub = cluster.holidays.length > 1
      ? cluster.holidays.map(h => `${WD3[dow(h.date)]} ${new Date(h.date).getUTCDate()} ${MO3[new Date(h.date).getUTCMonth()]}`).join(' + ')
      : cap(WD[d.getUTCDay()]);

    const chipsHTML = cluster.options.length > 1
      ? `<div class="option-chips" role="radiogroup" aria-label="Opzioni di ferie per ${escHTML(cluster.name)}">
          ${cluster.options.map(o => {
            const selected = o.key === opt.key;
            const main = o.cost === 0 ? `0 ferie → ${o.len}g` : `${o.cost}g ferie → ${o.len}g`;
            return `
              <button
                type="button"
                class="opt-chip ${selected ? 'selected' : ''}"
                role="radio"
                aria-checked="${selected}"
                data-pick-cluster="${cluster.id}"
                data-pick-opt="${o.key}"
              >
                <span>${main}</span>
                ${o.hint ? `<span class="opt-hint">(${o.hint})</span>` : ''}
              </button>`;
          }).join('')}
        </div>`
      : '';

    return `
      <article class="bridge-card${cluster.isPast ? ' past' : ''}${isPlanned ? ' planned' : ''}" data-card="${cluster.id}">
        <div class="card-head">
          <div class="date-tile">
            <b>${d.getUTCDate()}</b>
            <span>${MO3[d.getUTCMonth()]}</span>
          </div>
          <div class="card-meta">
            <div class="card-title-row">
              <h3>${escHTML(cluster.name)}</h3>
              ${ratioBadgeHTML(opt)}
            </div>
            <p class="card-sub">${escHTML(dateSub)}</p>
          </div>
        </div>

        ${chipsHTML}

        <p class="vac-days-note">
          <span>${opt.cost === 0 ? 'Nessuna ferie richiesta' : `Ferie: <strong>${escHTML(fmtVacationList(opt.vacDays))}</strong>`}</span>
          <span class="range-span">${fmtShort(opt.start)} → ${fmtShort(opt.end)}</span>
        </p>

        ${stripHTML(opt)}
        ${cardActionsHTML(cluster, opt, { isPlanned, hideActions: cluster.isPast })}
      </article>`;
  }

  function renderList() {
    const list = bridgesForYear(state.year);
    const shortBridges = list.filter(b => b.options.some(o => o.cost === 1)).length;
    const longBreaks = list.filter(b => b.options.some(o => o.len >= 9)).length;

    const parts = [`${pl(list.length, 'occasione', 'occasioni')} nel ${state.year}`];
    if (shortBridges) parts.push(`${shortBridges} con 1 giorno di ferie`);
    if (longBreaks) parts.push(`${longBreaks} vacanze da 9+ giorni`);
    $('#stats').textContent = parts.join(' · ');

    $('#list').innerHTML = list.length
      ? list.map(cardHTML).join('')
      : '<div class="empty-state">Nessun ponte trovato con i filtri attuali. Prova ad aumentare i giorni di ferie o includere i weekend lunghi.</div>';
  }

  function render() {
    renderTheme();
    renderTopAndControls();
    renderPlanner();
    renderHero();
    renderList();
  }

  /* ---------- Dialog Santo Patrono ---------- */

  function renderPatronPresets(query = '') {
    const q = query.trim().toLowerCase();
    const filtered = PATRON_PRESETS.filter(p =>
      !q || p.city.toLowerCase().includes(q) || p.name.toLowerCase().includes(q)
    );
    const listEl = $('#patronPresetList');
    if (!filtered.length) {
      listEl.innerHTML = '<p style="padding:12px;color:var(--md-on-surface-variant);margin:0;font-size:13.5px;">Nessuna città trovata. Puoi inserire la data qui sotto.</p>';
      return;
    }
    listEl.innerHTML = filtered.map(p => {
      const selected = state.patron && state.patron.id === p.id;
      return `
        <button type="button" class="patron-item ${selected ? 'selected' : ''}" data-patron-id="${p.id}" role="option" aria-selected="${selected}">
          <span>
            <strong>${escHTML(p.city)}</strong>
            <small>${escHTML(p.name)}</small>
          </span>
          <span class="patron-date-tag">${p.day} ${MO3[p.month]}</span>
        </button>`;
    }).join('');
  }

  function openPatronDialog() {
    const backdrop = $('#patronBackdrop');
    backdrop.hidden = false;
    $('#patronSearch').value = '';
    renderPatronPresets('');
    if (state.patron && !state.patron.id) {
      $('#customPatronName').value = state.patron.name;
      $('#customPatronDay').value = state.patron.day;
      $('#customPatronMonth').value = state.patron.month;
      $('#customPatronDetails').open = true;
    } else {
      $('#customPatronDetails').open = false;
    }
    setTimeout(() => $('#patronSearch').focus(), 40);
  }

  function closePatronDialog() {
    $('#patronBackdrop').hidden = true;
  }

  function applyPatron(patron) {
    state.patron = patron;
    persist();
    resetDataCache();
    render();
    closePatronDialog();
    showSnackbar(patron
      ? `Patrono impostato: ${patron.city ? `${patron.city} (${patron.name})` : patron.name}`
      : 'Santo Patrono rimosso');
  }

  /* ---------- Snackbar ---------- */

  let snackTimer = null;
  function showSnackbar(msg) {
    const el = $('#snackbar');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(snackTimer);
    snackTimer = setTimeout(() => { el.hidden = true; }, 2800);
  }

  /* ---------- Eventi ---------- */

  window.addEventListener('scroll', () => {
    $('#topBar').classList.toggle('scrolled', window.scrollY > 8);
  }, { passive: true });

  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    if (state.theme === 'auto') renderTheme();
  });

  document.addEventListener('click', e => {
    // Navigazione anno
    const step = e.target.closest('[data-step]');
    if (step && !step.disabled) {
      state.year = Math.max(THIS_YEAR, state.year + Number(step.dataset.step));
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // Torna all'anno corrente
    if (e.target.closest('#jumpToday')) {
      state.year = THIS_YEAR;
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // Toggle tema
    if (e.target.closest('#themeToggle')) {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const currentlyDark = state.theme === 'dark' || (state.theme === 'auto' && prefersDark);
      state.theme = currentlyDark ? 'light' : 'dark';
      persist();
      renderTheme();
      return;
    }

    // Toggle weekend lunghi
    if (e.target.closest('#longWeekendToggle')) {
      state.includeLongWeekends = !state.includeLongWeekends;
      persist();
      render();
      return;
    }

    // Segmented maxCost
    const maxBtn = e.target.closest('[data-max-cost]');
    if (maxBtn) {
      const val = Number(maxBtn.dataset.maxCost);
      if (val !== state.maxCost) {
        state.maxCost = val;
        persist();
        render();
      }
      return;
    }

    // Scelta opzione su una card
    const optChip = e.target.closest('[data-pick-opt]');
    if (optChip) {
      const cid = optChip.dataset.pickCluster;
      const optKey = optChip.dataset.pickOpt;
      state.selectedOpt[cid] = optKey;
      // Se già pianificato, aggiorna anche l'opzione pianificata
      if (state.planned[state.year]?.[cid]) {
        state.planned[state.year][cid] = optKey;
        persist();
      }
      render();
      return;
    }

    // Pianifica / rimuovi ponte
    const planBtn = e.target.closest('[data-plan]');
    if (planBtn) {
      const cid = planBtn.dataset.plan;
      const cluster = clusterRegistry.get(cid);
      if (!cluster) return;
      const opt = getActiveOption(cluster);
      if (!state.planned[state.year]) state.planned[state.year] = {};
      if (state.planned[state.year][cid]) {
        delete state.planned[state.year][cid];
        showSnackbar(`${cluster.name} rimosso dal piano`);
      } else {
        state.planned[state.year][cid] = opt.key;
        showSnackbar(`${cluster.name} aggiunto al piano ${state.year}`);
      }
      persist();
      render();
      return;
    }

    // Promemoria .ics
    const remindBtn = e.target.closest('[data-remind]');
    if (remindBtn) {
      const cluster = clusterRegistry.get(remindBtn.dataset.remind);
      if (cluster) exportReminderICS(cluster, getActiveOption(cluster));
      return;
    }

    // Salva ponte .ics
    const calBtn = e.target.closest('[data-save-cal]');
    if (calBtn) {
      const cluster = clusterRegistry.get(calBtn.dataset.saveCal);
      if (cluster) exportVacationICS(cluster, getActiveOption(cluster));
      return;
    }

    // Esporta piano annuale
    if (e.target.closest('#exportPlanBtn')) {
      exportYearPlanICS();
      return;
    }

    // Azzera piano annuale
    if (e.target.closest('#clearPlanBtn')) {
      delete state.planned[state.year];
      persist();
      render();
      showSnackbar(`Piano ${state.year} azzerato`);
      return;
    }

    // Apri dialog patrono
    if (e.target.closest('#patronBtn')) {
      openPatronDialog();
      return;
    }

    // Seleziona preset patrono
    const presetBtn = e.target.closest('[data-patron-id]');
    if (presetBtn) {
      const found = PATRON_PRESETS.find(p => p.id === presetBtn.dataset.patronId);
      if (found) applyPatron(found);
      return;
    }

    // Chiudi/pulisci dialog patrono
    if (e.target.closest('#patronClose') || e.target.closest('#patronDone') || e.target === $('#patronBackdrop')) {
      closePatronDialog();
      return;
    }
    if (e.target.closest('#patronClear')) {
      applyPatron(null);
      return;
    }
  });

  document.addEventListener('input', e => {
    if (e.target.id === 'patronSearch') {
      renderPatronPresets(e.target.value);
    } else if (e.target.id === 'budgetInput') {
      const v = parseInt(e.target.value, 10);
      if (Number.isFinite(v) && v >= 1 && v <= 60) {
        state.budget = v;
        persist();
        const fill = document.querySelector('#planner .budget-fill');
        const sub = document.querySelector('#planner .planner-sub');
        const vacEl = document.querySelector('#planner .accent-vac strong');
        if (fill && sub && vacEl) {
          const totalVac = parseInt(vacEl.textContent, 10) || 0;
          const pct = Math.min(100, Math.round((totalVac / Math.max(1, v)) * 100));
          const over = totalVac > v;
          fill.style.width = `${pct}%`;
          fill.classList.toggle('over', over);
          const countMatch = sub.textContent.match(/^[^·]+/);
          const prefix = countMatch ? countMatch[0].trim() : '';
          sub.textContent = `${prefix}${over ? ` · oltre budget di ${pl(totalVac - v, 'giorno', 'giorni')}` : ` · ${pl(Math.max(0, v - totalVac), 'giorno residuo', 'giorni residui')}`}`;
        }
      }
    }
  });

  document.addEventListener('submit', e => {
    if (e.target.id === 'customPatronForm') {
      e.preventDefault();
      const name = $('#customPatronName').value.trim();
      const day = parseInt($('#customPatronDay').value, 10);
      const month = parseInt($('#customPatronMonth').value, 10);
      if (!name || !Number.isInteger(day) || day < 1 || day > 31) return;
      // Verifica validità giorno nel mese (anno bisestile 2024 come riferimento massimo)
      const check = new Date(Date.UTC(2024, month, day));
      if (check.getUTCMonth() !== month) {
        showSnackbar('Data non valida per il mese scelto');
        return;
      }
      applyPatron({ name, month, day });
    }
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !$('#patronBackdrop').hidden) {
      closePatronDialog();
    }
  });

  /* ---------- Service Worker (PWA offline) ---------- */

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  render();
})();
