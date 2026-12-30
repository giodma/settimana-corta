(() => {
  'use strict';

  /* ---------- Costanti ---------- */

  const DAY = 86400000;
  const STORAGE_KEY = 'settimana_corta_v3';
  const LEGACY_KEY = 'settimana_corta_v2';

  const WD = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'];
  const WD3 = ['dom', 'lun', 'mar', 'mer', 'gio', 'ven', 'sab'];
  const WD_ORDER = [1, 2, 3, 4, 5, 6, 0]; // Lun -> Dom
  const WD1_ORDER = ['L', 'M', 'M', 'G', 'V', 'S', 'D'];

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
    chevD: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    bell: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M12 3a6 6 0 0 0-6 6v4l-2 3h16l-2-3V9a6 6 0 0 0-6-6zM10 19a2 2 0 0 0 4 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    cal: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><rect x="3" y="4.5" width="18" height="16.5" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 2.5v4M16 2.5v4M3 9.5h18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    check: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    plus: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
    pin: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M12 21s7-5.7 7-11a7 7 0 1 0-14 0c0 5.3 7 11 7 11z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="10" r="2.2" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
    spark: '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M12 3l2.2 6.2L20.5 11l-6.3 1.8L12 19l-2.2-6.2L3.5 11l6.3-1.8L12 3z" fill="currentColor"/></svg>',
    sun: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="4.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 2.5v2.2M12 19.3v2.2M4.7 4.7l1.6 1.6M17.7 17.7l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.7 19.3l1.6-1.6M17.7 6.3l1.6-1.6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    moon: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M20 14.2A8 8 0 0 1 9.8 4a8.2 8.2 0 1 0 10.2 10.2z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    bag: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="4" y="7" width="16" height="13" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M4 12h16" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
    download: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M12 4v11m0 0l-4-4m4 4l4-4M4 19h16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    copy: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
    share: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><circle cx="18" cy="5" r="2.5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="6" cy="12" r="2.5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="18" cy="19" r="2.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8.3 10.8l7.4-4.6M8.3 13.2l7.4 4.6" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
    bookmark: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-3.8L6 21V4.5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
    trash: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/></svg>',
  };

  /* ---------- Utilità Date (UTC) ---------- */

  const dow = t => new Date(t).getUTCDay();
  const pl = (n, one, many) => `${n} ${n === 1 ? one : many}`;
  const pad = n => String(n).padStart(2, '0');
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const escHTML = s => String(s).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));

  function parseISODate(iso) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
    if (!m) return null;
    const t = Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    const d = new Date(t);
    if (d.getUTCFullYear() !== Number(m[1]) || d.getUTCMonth() !== Number(m[2]) - 1 || d.getUTCDate() !== Number(m[3])) {
      return null;
    }
    return t;
  }

  function toISODate(t) {
    const d = new Date(t);
    return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
  }

  const now = new Date();
  const THIS_YEAR = now.getFullYear();
  const TODAY = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  let defaultYear = THIS_YEAR;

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

  /* ---------- Stato persistente ---------- */

  function loadStorage() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  const saved = loadStorage();

  const defaultRestDays = [0, 6];
  const validRestDays = Array.isArray(saved.restDays) && saved.restDays.length > 0 && saved.restDays.length < 7
    ? [...new Set(saved.restDays.map(Number).filter(n => n >= 0 && n <= 6))]
    : defaultRestDays;

  const state = {
    year: THIS_YEAR,
    view: ['list', 'calendar', 'plans'].includes(saved.view) ? saved.view : 'list',
    maxCost: [3, 4, 5].includes(saved.maxCost) ? saved.maxCost : 4,
    includeLongWeekends: saved.includeLongWeekends !== false,
    patron: saved.patron || null,
    theme: saved.theme || 'auto',
    budget: Number.isFinite(saved.budget) && saved.budget > 0 ? saved.budget : 10,
    annualLeave: Number.isFinite(saved.annualLeave) && saved.annualLeave > 0 ? saved.annualLeave : 0,
    optStrategy: saved.optStrategy === 'more_breaks' ? 'more_breaks' : 'max_days',
    leadDays: [7, 14, 30, 60].includes(saved.leadDays) ? saved.leadDays : 14,
    calendarProvider: ['ask', 'google', 'outlook', 'ics'].includes(saved.calendarProvider) ? saved.calendarProvider : 'ask',
    restDays: validRestDays.length ? validRestDays : defaultRestDays,
    closures: Array.isArray(saved.closures) ? saved.closures : [],
    planned: saved.planned && typeof saved.planned === 'object' ? saved.planned : {},
    savedPlans: saved.savedPlans && typeof saved.savedPlans === 'object' ? saved.savedPlans : {},
    selectedOpt: {},
    onlyPlanned: false,
  };

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        view: state.view,
        maxCost: state.maxCost,
        includeLongWeekends: state.includeLongWeekends,
        patron: state.patron,
        theme: state.theme,
        budget: state.budget,
        annualLeave: state.annualLeave,
        optStrategy: state.optStrategy,
        leadDays: state.leadDays,
        calendarProvider: state.calendarProvider,
        restDays: state.restDays,
        closures: state.closures,
        planned: state.planned,
        savedPlans: state.savedPlans,
      }));
    } catch {
      // ignore
    }
  }

  /* ---------- Rest days & Closures helpers ---------- */

  const isRestDay = t => state.restDays.includes(dow(t));
  const isDefaultRest = () => state.restDays.length === 2 && state.restDays.includes(0) && state.restDays.includes(6);

  function maxConsecutiveRest(restDays) {
    const set = new Set(restDays);
    let maxRun = 0;
    let run = 0;
    for (let i = 0; i < 14; i++) {
      if (set.has(i % 7)) {
        run++;
        if (run > maxRun) maxRun = run;
      } else {
        run = 0;
      }
    }
    return Math.min(maxRun, 6);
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

  function buildCompanyMap(closures) {
    const map = new Map();
    for (const c of closures) {
      const s = parseISODate(c.start);
      const e = parseISODate(c.end);
      if (s === null || e === null || e < s) continue;
      // Limite prudenziale a 90 giorni per range
      const limit = Math.min(e, s + 90 * DAY);
      for (let t = s; t <= limit; t += DAY) {
        map.set(t, c.label || 'Chiusura aziendale');
      }
    }
    return map;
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

  function isOffDay(t, H, C) {
    return isRestDay(t) || H.has(t) || C.has(t);
  }

  function workingDaysBetween(t1, t2, H, C) {
    let count = 0;
    for (let t = t1 + DAY; t < t2; t += DAY) {
      if (!isOffDay(t, H, C)) count++;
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
    if (allSameCost.length <= 1 || !o.vacDays.length) return '';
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
    const freeLong = options.find(o => o.cost === 0 && o.len >= 4);
    if (freeLong) return freeLong;

    const classic = options.filter(o => o.cost >= 1 && o.cost <= 2);
    if (classic.length) {
      return classic.slice().sort((a, b) => (b.len / b.cost) - (a.len / a.cost) || a.cost - b.cost)[0];
    }

    const free3 = options.find(o => o.cost === 0);
    if (free3) return free3;

    return options[0];
  }

  function computeBridges(year, H, C, maxCost, includeLongWeekends) {
    const weekdayHolidays = [];
    for (const [t, name] of H) {
      if (new Date(t).getUTCFullYear() !== year) continue;
      if (isRestDay(t)) continue;
      weekdayHolidays.push({ date: t, name });
    }
    weekdayHolidays.sort((a, b) => a.date - b.date);

    const clusters = [];
    for (const h of weekdayHolidays) {
      const prev = clusters[clusters.length - 1];
      if (prev) {
        const lastH = prev[prev.length - 1];
        const gapDays = (h.date - lastH.date) / DAY;
        const workGap = workingDaysBetween(lastH.date, h.date, H, C);
        if (gapDays <= 6 && workGap <= 4) {
          prev.push(h);
          continue;
        }
      }
      clusters.push([h]);
    }

    const baseFreeRun = maxConsecutiveRest(state.restDays);
    const minFreeBase = Math.max(2, baseFreeRun + 1);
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
          if (!isOffDay(s, H, C) || isOffDay(s - DAY, H, C)) continue;

          let vac = 0;
          let containsClusterHoliday = false;
          const vacDays = [];

          for (let e = s; e <= searchEnd; e += DAY) {
            if (!isOffDay(e, H, C)) {
              vac++;
              if (vac > cost) break;
              vacDays.push(e);
            }
            if (holidaySet.has(e)) containsClusterHoliday = true;

            if (vac === cost && containsClusterHoliday && isOffDay(e, H, C) && !isOffDay(e + DAY, H, C)) {
              const len = Math.round((e - s) / DAY) + 1;
              const minLen = cost === 0 ? minFreeBase : cost + minFreeBase;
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
          const seen = new Set();
          const unique = [];
          for (const c of candidates) {
            const k = optionKey(c);
            if (!seen.has(k)) {
              seen.add(k);
              unique.push(c);
            }
          }
          const picked = unique.length > 2 ? [unique[0], unique[unique.length - 1]] : unique;
          rawOptions.push(...picked);
          bestLen = maxLenForCost;
        }
      }

      if (!rawOptions.length) continue;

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
  let companyMap = new Map();
  const loadedYears = new Set();
  const bridgeCache = new Map();
  const clusterRegistry = new Map();

  function resetDataCache() {
    holidayMap = new Map();
    companyMap = buildCompanyMap(state.closures);
    loadedYears.clear();
    bridgeCache.clear();
    clusterRegistry.clear();
  }

  companyMap = buildCompanyMap(state.closures);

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
      const list = computeBridges(y, holidayMap, companyMap, state.maxCost, state.includeLongWeekends);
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
      const found = list.find(b => getActiveOption(b).end >= TODAY);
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

  /* ---------- Ottimizzatore automatico (DP zaino) & Piani salvati ---------- */

  function computeOptimalPlan(year, budget, strategy) {
    const list = bridgesForYear(year).filter(c => !c.isPast);
    if (!list.length) return null;

    const B = Math.max(1, Math.min(60, budget));
    let dp = Array.from({ length: B + 1 }, () => ({
      score: 0,
      daysOff: 0,
      vacUsed: 0,
      breaks: 0,
      picks: [],
    }));

    const isBetter = (a, b) => {
      if (a.score !== b.score) return a.score > b.score;
      if (a.daysOff !== b.daysOff) return a.daysOff > b.daysOff;
      if (a.vacUsed !== b.vacUsed) return a.vacUsed < b.vacUsed;
      return a.breaks > b.breaks;
    };

    for (const cluster of list) {
      const usableOpts = cluster.options.filter(o => o.cost > 0 || o.len >= 4);
      const bestByCost = new Map();
      for (const o of usableOpts) {
        const cur = bestByCost.get(o.cost);
        const inYear = o.vacDays.every(d => new Date(d).getUTCFullYear() === year);
        if (!cur || o.len > cur.len || (o.len === cur.len && inYear && !cur.vacDays.every(d => new Date(d).getUTCFullYear() === year))) {
          bestByCost.set(o.cost, o);
        }
      }
      const choices = [...bestByCost.values()];
      if (!choices.length) continue;

      const nextDp = dp.map(s => ({ ...s, picks: s.picks.slice() }));

      for (let b = 0; b <= B; b++) {
        const base = dp[b];
        for (const opt of choices) {
          const nb = b + opt.cost;
          if (nb > B) continue;
          const addScore = strategy === 'more_breaks'
            ? 1000 + opt.len * 10 - opt.cost
            : opt.len * 100 - opt.cost;
          const cand = {
            score: base.score + addScore,
            daysOff: base.daysOff + opt.len,
            vacUsed: base.vacUsed + opt.cost,
            breaks: base.breaks + 1,
            picks: [...base.picks, { id: cluster.id, key: opt.key }],
          };
          if (isBetter(cand, nextDp[nb])) {
            nextDp[nb] = cand;
          }
        }
      }
      dp = nextDp;
    }

    let best = dp[0];
    for (let b = 1; b <= B; b++) {
      if (isBetter(dp[b], best)) best = dp[b];
    }
    return best;
  }

  function optimizeYearPlan() {
    const list = bridgesForYear(state.year).filter(c => !c.isPast);
    if (!list.length) {
      showSnackbar(`Nessun ponte futuro da ottimizzare nel ${state.year}`);
      return;
    }
    const B = Math.max(1, Math.min(60, state.budget));
    const best = computeOptimalPlan(state.year, B, state.optStrategy);
    if (!best || !best.picks.length) {
      showSnackbar(`Con ${pl(B, 'giorno di ferie', 'giorni di ferie')} non ci sono ponti selezionabili nel ${state.year}`);
      return;
    }

    const planObj = {};
    for (const p of best.picks) {
      planObj[p.id] = p.key;
      state.selectedOpt[p.id] = p.key;
    }
    state.planned[state.year] = planObj;
    persist();
    render();
    trackUmamiEvent('optimize_plan', { strategy: state.optStrategy, year: state.year });
    showSnackbar(`Piano ottimizzato: ${pl(best.breaks, 'ponte', 'ponti')} · ${best.vacUsed}g ferie → ${best.daysOff}g a casa`);
  }

  function formatRatio(totalVac, totalOff) {
    if (totalVac <= 0) return 'Gratis';
    return `${(totalOff / totalVac).toFixed(1).replace('.0', '')}×`;
  }

  function resolvePlanItems(year, planMap) {
    if (!planMap || typeof planMap !== 'object') return [];
    const list = bridgesForYear(year);
    const items = [];
    for (const c of list) {
      const k = planMap[c.id];
      if (!k) continue;
      const opt = c.options.find(o => o.key === k) || getActiveOption(c);
      items.push({ cluster: c, opt });
    }
    return items;
  }

  function getSavedPlansForYear(year) {
    const arr = state.savedPlans[year];
    return Array.isArray(arr) ? arr : [];
  }

  function picksSignature(picksObj) {
    const keys = Object.keys(picksObj || {}).sort();
    return keys.map(k => `${k}:${picksObj[k]}`).join('|');
  }

  function savePlanSnapshot(name, picksObj) {
    const cleanName = name.trim();
    if (!cleanName || !Object.keys(picksObj || {}).length) return false;
    if (!Array.isArray(state.savedPlans[state.year])) state.savedPlans[state.year] = [];
    state.savedPlans[state.year].unshift({
      id: `sp_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      name: cleanName,
      createdAt: Date.now(),
      picks: { ...picksObj },
    });
    persist();
    return true;
  }

  function generateStrategyComparison() {
    const B = Math.max(1, Math.min(60, state.budget));
    const planA = computeOptimalPlan(state.year, B, 'max_days');
    const planB = computeOptimalPlan(state.year, B, 'more_breaks');
    if ((!planA || !planA.picks.length) && (!planB || !planB.picks.length)) {
      showSnackbar(`Nessuna combinazione calcolabile nel ${state.year} con ${pl(B, 'giorno', 'giorni')}`);
      return;
    }

    const existing = getSavedPlansForYear(state.year);
    const existingSigs = new Set(existing.map(p => picksSignature(p.picks)));
    let added = 0;

    const addIfNew = (plan, label) => {
      if (!plan || !plan.picks.length) return;
      const picks = {};
      plan.picks.forEach(p => { picks[p.id] = p.key; });
      const sig = picksSignature(picks);
      if (existingSigs.has(sig)) return;
      existingSigs.add(sig);
      savePlanSnapshot(label, picks);
      added++;
    };

    addIfNew(planB, `Più pause (${B}g max)`);
    addIfNew(planA, `Più giorni a casa (${B}g max)`);

    state.view = 'plans';
    persist();
    render();
    trackUmamiEvent('compare_plans', { year: state.year });
    showSnackbar(added
      ? `Generate ${pl(added, 'nuova combinazione', 'nuove combinazioni')} da confrontare`
      : 'Queste due combinazioni sono già salvate nei tuoi piani');
  }

  function openSavePlanDialog() {
    const items = getPlannedItems(state.year);
    if (!items.length) {
      showSnackbar('Seleziona almeno un ponte prima di salvare un piano');
      return;
    }
    const { totalVac, totalOff } = calcPlanTotals(items);
    const count = getSavedPlansForYear(state.year).length + 1;
    $('#savePlanPreview').textContent = `${pl(items.length, 'ponte', 'ponti')} · ${totalVac}g ferie → ${totalOff}g a casa`;
    const input = $('#savePlanName');
    input.value = `Piano ${String.fromCharCode(64 + Math.min(count, 26))} (${totalVac}g → ${totalOff}g)`;
    $('#savePlanBackdrop').hidden = false;
    setTimeout(() => { input.focus(); input.select(); }, 40);
  }

  function closeSavePlanDialog() {
    $('#savePlanBackdrop').hidden = true;
  }

  function jumpToBridgeCard(cid) {
    if (state.view !== 'list') {
      state.view = 'list';
      state.onlyPlanned = false;
      persist();
      renderTopAndControls();
      renderListOrCalendar();
    }
    const card = document.querySelector(`[data-card="${cid}"]`);
    if (!card) return;
    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    card.classList.remove('flash-focus');
    void card.offsetWidth;
    card.classList.add('flash-focus');
  }

  /* ---------- Copia riepilogo HR/WhatsApp & Condivisione URL ---------- */

  function getPlannedItems(year) {
    return resolvePlanItems(year, state.planned[year]);
  }

  function calcPlanTotals(items) {
    const vacSet = new Set();
    const offSet = new Set();
    for (const { opt } of items) {
      opt.vacDays.forEach(d => vacSet.add(d));
      for (let t = opt.start; t <= opt.end; t += DAY) offSet.add(t);
    }
    return { totalVac: vacSet.size, totalOff: offSet.size };
  }

  async function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // fallback below
      }
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch { ok = false; }
    ta.remove();
    return ok;
  }

  async function copyPlanForHR(customItems = null, customTitle = null) {
    const items = customItems || getPlannedItems(state.year);
    if (!items.length) return;
    const { totalVac, totalOff } = calcPlanTotals(items);
    const header = customTitle
      ? `${customTitle} — ${state.year} (Settimana Corta)`
      : `Piano ferie ${state.year} (Settimana Corta)`;
    const lines = [
      header,
      '',
      ...items.map(({ cluster, opt }) => {
        const vacStr = opt.cost === 0 ? '0 ferie (weekend lungo)' : fmtVacationList(opt.vacDays);
        return `• ${cluster.name}: ${vacStr} → ${opt.len} gg (${fmtDayMonth(opt.start)} – ${fmtDayMonth(opt.end)})`;
      }),
      '',
      `Totale: ${pl(totalVac, 'giorno di ferie', 'giorni di ferie')} → ${totalOff} giorni a casa`,
    ];
    const ok = await copyText(lines.join('\n'));
    showSnackbar(ok ? 'Riepilogo ferie copiato negli appunti' : 'Impossibile copiare negli appunti');
  }

  async function sharePlanLink(customItems = null, customTitle = null) {
    const items = customItems || getPlannedItems(state.year);
    const url = new URL(location.href);
    url.search = '';
    url.searchParams.set('y', String(state.year));
    url.searchParams.set('mc', String(state.maxCost));
    url.searchParams.set('lw', state.includeLongWeekends ? '1' : '0');
    if (state.leadDays !== 14) url.searchParams.set('ld', String(state.leadDays));
    if (!isDefaultRest()) url.searchParams.set('rd', state.restDays.join(','));
    if (state.patron) {
      url.searchParams.set('p', state.patron.id
        ? state.patron.id
        : `${state.patron.name}|${state.patron.month}|${state.patron.day}`);
    }
    if (items.length) {
      url.searchParams.set('pl', items.map(({ cluster, opt }) => `${cluster.date}:${opt.key}`).join(','));
    }

    const shareUrl = url.toString();
    if (navigator.share) {
      try {
        await navigator.share({
          title: customTitle ? `${customTitle} (${state.year}) — Settimana Corta` : `Piano ferie ${state.year} — Settimana Corta`,
          text: `Ecco il mio piano ponti ${state.year} su Settimana Corta`,
          url: shareUrl,
        });
        trackUmamiEvent('share_plan', { method: 'web_share', year: state.year });
        return;
      } catch {
        // user cancelled or unsupported, fallback to copy
      }
    }
    const ok = await copyText(shareUrl);
    if (ok) trackUmamiEvent('share_plan', { method: 'clipboard', year: state.year });
    showSnackbar(ok ? 'Link del piano copiato negli appunti' : 'Impossibile copiare il link');
  }

  function hydrateFromURL() {
    const params = new URLSearchParams(location.search);
    const hasShared = params.has('y') || params.has('pl') || params.has('p');
    const hasShortcut = params.has('view') || params.has('next');
    if (!hasShared && !hasShortcut) return false;

    if (params.get('next') === '1') {
      state.year = THIS_YEAR + 1;
    }

    const vParam = params.get('view');
    if (vParam === 'calendar' || vParam === 'list') {
      state.view = vParam;
    }

    const y = parseInt(params.get('y'), 10);
    if (Number.isFinite(y) && y >= THIS_YEAR && y <= THIS_YEAR + 50) state.year = y;

    if (!hasShared) {
      persist();
      try { history.replaceState(null, '', location.pathname); } catch { /* ignore */ }
      return false;
    }

    const mc = parseInt(params.get('mc'), 10);
    if ([3, 4, 5].includes(mc)) state.maxCost = mc;

    if (params.has('lw')) state.includeLongWeekends = params.get('lw') !== '0';

    const ld = parseInt(params.get('ld'), 10);
    if ([7, 14, 30, 60].includes(ld)) state.leadDays = ld;

    if (params.has('rd')) {
      const rd = params.get('rd').split(',').map(Number).filter(n => n >= 0 && n <= 6);
      if (rd.length >= 1 && rd.length < 7) state.restDays = [...new Set(rd)];
    }

    if (params.has('p')) {
      const pVal = params.get('p');
      const preset = PATRON_PRESETS.find(x => x.id === pVal);
      if (preset) {
        state.patron = preset;
      } else {
        const parts = pVal.split('|');
        if (parts.length === 3) {
          const month = parseInt(parts[1], 10);
          const day = parseInt(parts[2], 10);
          if (parts[0] && Number.isInteger(month) && Number.isInteger(day)) {
            state.patron = { name: parts[0], month, day };
          }
        }
      }
    }

    resetDataCache();

    if (params.has('pl')) {
      const list = bridgesForYear(state.year);
      const byDate = new Map(list.map(c => [String(c.date), c]));
      const planObj = {};
      for (const token of params.get('pl').split(',')) {
        const [dateStr, optKey] = token.split(':');
        const cluster = byDate.get(dateStr);
        if (cluster && cluster.options.some(o => o.key === optKey)) {
          planObj[cluster.id] = optKey;
          state.selectedOpt[cluster.id] = optKey;
        }
      }
      if (Object.keys(planObj).length) {
        state.planned[state.year] = planObj;
      }
    }

    persist();
    // Ripulisce la query dalla barra indirizzi per non ricaricare sempre gli stessi parametri
    try { history.replaceState(null, '', location.pathname); } catch { /* ignore */ }
    return true;
  }

  /* ---------- Esportazione Calendario (.ics) ---------- */

  function reminderTime(opt) {
    const target = opt.vacDays.length ? opt.vacDays[0] : opt.start;
    return Math.max(target - state.leadDays * DAY, TODAY);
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

  const uaStr = navigator.userAgent || '';
  const isAppleDevice = /iPad|iPhone|iPod|Macintosh/i.test(uaStr) && !/Android/i.test(uaStr);
  const isAndroidDevice = /Android/i.test(uaStr);
  let pendingCalendarEvent = null;

  function googleCalendarURL(ev) {
    const u = new URL('https://calendar.google.com/calendar/render');
    u.searchParams.set('action', 'TEMPLATE');
    u.searchParams.set('text', ev.summary);
    u.searchParams.set('dates', `${ymd(ev.start)}/${ymd(ev.endExclusive)}`);
    u.searchParams.set('details', ev.description);
    return u.toString();
  }

  function outlookCalendarURL(ev) {
    const u = new URL('https://outlook.live.com/calendar/0/action/compose');
    u.searchParams.set('rru', 'addevent');
    u.searchParams.set('allday', 'true');
    u.searchParams.set('subject', ev.summary);
    u.searchParams.set('startdt', toISODate(ev.start));
    u.searchParams.set('enddt', toISODate(ev.endExclusive));
    u.searchParams.set('body', ev.description);
    return u.toString();
  }

  function openExternalCalendarURL(url, label) {
    const win = window.open(url, '_blank', 'noopener,noreferrer');
    if (!win) window.location.href = url;
    showSnackbar(`Apertura in ${label}...`);
  }

  async function openDeviceICS(ev) {
    const ics = wrapICS([makeVEvent(ev)]);
    // Su Android prova prima la condivisione nativa del file .ics verso le app calendario (Samsung Calendar, ecc.)
    if (isAndroidDevice && typeof File === 'function' && typeof navigator.canShare === 'function') {
      try {
        const file = new File([ics], ev.filename, { type: 'text/calendar' });
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({ files: [file], title: ev.summary });
          return;
        }
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    downloadICSFile(ev.filename, ics);
    showSnackbar(isAppleDevice
      ? 'Apertura nel Calendario Apple...'
      : `${ev.toastLabel} scaricato (.ics)`);
  }

  function openCalendarEventWith(provider, ev) {
    trackUmamiEvent('calendar_add', { provider, kind: ev && ev.alarm ? 'reminder' : 'bridge' });
    if (provider === 'google') {
      openExternalCalendarURL(googleCalendarURL(ev), 'Google Calendar');
    } else if (provider === 'outlook') {
      openExternalCalendarURL(outlookCalendarURL(ev), 'Outlook Calendar');
    } else {
      openDeviceICS(ev);
    }
  }

  function openCalendarDialog(ev) {
    pendingCalendarEvent = ev;
    $('#calEventPreview').textContent = `${ev.summary} · ${ev.rangeLabel}`;
    const rec = isAppleDevice ? 'ics' : 'google';
    document.querySelectorAll('[data-rec]').forEach(el => {
      el.classList.toggle('hidden', el.dataset.rec !== rec);
    });
    const devHint = $('#calDeviceHint');
    if (devHint) {
      devHint.textContent = isAppleDevice
        ? 'Apre direttamente Calendario Apple su iPhone, iPad e Mac'
        : isAndroidDevice
          ? 'Invia a Samsung Calendar o altre app calendario del dispositivo (.ics)'
          : 'Scarica file .ics compatibile con Apple Calendar, Thunderbird e altri';
    }
    const chk = $('#calRememberCheck');
    if (chk) chk.checked = true;
    $('#calendarBackdrop').hidden = false;
  }

  function closeCalendarDialog() {
    $('#calendarBackdrop').hidden = true;
    pendingCalendarEvent = null;
  }

  function dispatchCalendarEvent(ev) {
    if (state.calendarProvider !== 'ask') {
      openCalendarEventWith(state.calendarProvider, ev);
      return;
    }
    openCalendarDialog(ev);
  }

  function exportReminderICS(cluster, opt) {
    const d0 = reminderTime(opt);
    const vacText = opt.vacDays.length ? `Ferie da richiedere: ${fmtVacationList(opt.vacDays)}.` : 'Nessun giorno di ferie richiesto.';
    const desc = `${cluster.name}: ${optionHeadline(opt)} (${fmtShort(opt.start)} → ${fmtShort(opt.end)}).\n${vacText}`;
    dispatchCalendarEvent({
      uid: `rem-${cluster.id}-${opt.key}@settimanacorta`,
      start: d0,
      endExclusive: d0 + DAY,
      summary: opt.cost > 0 ? `Chiedi ferie: ${cluster.name}` : `Promemoria ponte: ${cluster.name}`,
      description: desc,
      alarm: `Promemoria ferie per ${cluster.name}`,
      filename: `promemoria-${cluster.id}.ics`,
      rangeLabel: fmtFull(d0, true),
      toastLabel: `Promemoria (${state.leadDays} gg prima)`,
    });
  }

  function exportVacationICS(cluster, opt) {
    const vacText = opt.vacDays.length ? `Ferie: ${fmtVacationList(opt.vacDays)}.` : 'Weekend lungo senza ferie.';
    const desc = `${optionHeadline(opt)}.\n${vacText}`;
    dispatchCalendarEvent({
      uid: `vac-${cluster.id}-${opt.key}@settimanacorta`,
      start: opt.start,
      endExclusive: opt.end + DAY,
      summary: `Ponte ${cluster.name} (${opt.len} gg)`,
      description: desc,
      alarm: null,
      filename: `ponte-${cluster.id}.ics`,
      rangeLabel: `${fmtShort(opt.start)} → ${fmtShort(opt.end)}`,
      toastLabel: `Evento ponte (${fmtDayMonth(opt.start)} – ${fmtDayMonth(opt.end)})`,
    });
  }

  function exportYearPlanICS() {
    const items = getPlannedItems(state.year);
    const events = [];
    for (const { cluster: c, opt } of items) {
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
    trackUmamiEvent('calendar_add', { provider: 'ics', kind: 'year_plan' });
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
      const comp = !hol && companyMap.has(t);
      const rest = !hol && !comp && isRestDay(t);
      const cls = hol ? 'hol' : comp ? 'company' : rest ? 'off' : 'vac';
      const title = hol
        ? `${fmtShort(t)} · ${holidayMap.get(t)}`
        : comp
          ? `${fmtShort(t)} · ${companyMap.get(t)}`
          : rest
            ? `${fmtShort(t)} · Giorno di riposo`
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
          <button class="m3-btn outlined" type="button" data-remind="${cluster.id}" title="Scarica promemoria ${state.leadDays} giorni prima">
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
    jump.textContent = `Torna al ${defaultYear}`;
    jump.classList.toggle('hidden', state.year === defaultYear);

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

    // Chip riepilogo settimana/chiusure personalizzate
    const customChip = $('#customScheduleChip');
    const customNotes = [];
    if (!isDefaultRest()) {
      customNotes.push(`Riposo: ${WD_ORDER.filter(d => state.restDays.includes(d)).map(d => WD3[d]).join(', ')}`);
    }
    if (state.closures.length) {
      customNotes.push(pl(state.closures.length, 'chiusura', 'chiusure'));
    }
    if (state.leadDays !== 14) {
      customNotes.push(`Avviso ${state.leadDays}g`);
    }
    if (customNotes.length) {
      customChip.textContent = customNotes.join(' · ');
      customChip.classList.remove('hidden');
    } else {
      customChip.classList.add('hidden');
    }

    // View switch (Lista / Calendario / I miei piani)
    const savedCount = getSavedPlansForYear(state.year).length;
    const plansBtn = $('#plansTabBtn');
    if (plansBtn) {
      plansBtn.textContent = savedCount ? `I miei piani (${savedCount})` : 'I miei piani';
    }
    document.querySelectorAll('#viewSwitch button').forEach(btn => {
      const active = btn.dataset.view === state.view;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    // Chip "Solo pianificati" (visibile in vista Lista quando almeno un ponte è pianificato)
    const plannedCount = getPlannedItems(state.year).length;
    if (!plannedCount) state.onlyPlanned = false;
    const onlyBtn = $('#onlyPlannedChip');
    if (onlyBtn) {
      const showOnly = state.view === 'list' && plannedCount > 0;
      onlyBtn.classList.toggle('hidden', !showOnly);
      onlyBtn.classList.toggle('active', state.onlyPlanned);
      onlyBtn.setAttribute('aria-pressed', String(state.onlyPlanned));
    }

    // Nascondi legenda colori nella scheda "I miei piani"
    $('#legendWrap')?.classList.toggle('hidden', state.view === 'plans');
    $('#legendCompany').classList.toggle('hidden', state.closures.length === 0);
  }

  function renderPlanner() {
    const items = getPlannedItems(state.year);
    const hasUpcoming = bridgesForYear(state.year).some(c => !c.isPast);

    // Stato compatto quando non c'è ancora alcun ponte pianificato: mostra subito l'Ottimizzatore
    if (!items.length) {
      if (!hasUpcoming) {
        $('#planner').innerHTML = '';
        return;
      }
      $('#planner').innerHTML = `
        <div class="planner-surface compact">
          <div class="planner-title-wrap">
            <div class="planner-badge primary-tint">${ICON.spark}</div>
            <div>
              <h2 class="planner-title">Ottimizza le tue ferie ${state.year}</h2>
              <p class="planner-sub">Indica quanti giorni di ferie vuoi dedicare ai ponti quest'anno: l'app sceglie i ponti migliori senza superare questo limite.</p>
            </div>
          </div>
          <div class="optimizer-bar">
            <label class="budget-control" title="Numero massimo di giorni di ferie che vuoi dedicare ai ponti in quest'anno">
              <span>Ferie da usare</span>
              <input id="budgetInput" type="number" min="1" max="60" value="${state.budget}" aria-label="Giorni di ferie massimi da dedicare ai ponti" />
              <span>gg</span>
            </label>
            <select id="strategySelect" class="strategy-select" aria-label="Strategia di ottimizzazione">
              <option value="max_days" ${state.optStrategy === 'max_days' ? 'selected' : ''}>Più giorni a casa</option>
              <option value="more_breaks" ${state.optStrategy === 'more_breaks' ? 'selected' : ''}>Più pause nell'anno</option>
            </select>
            <button class="m3-btn filled" type="button" id="optimizeBtn">
              ${ICON.spark}<span>Calcola piano</span>
            </button>
          </div>
        </div>`;
      return;
    }

    const { totalVac, totalOff } = calcPlanTotals(items);
    const ratio = formatRatio(totalVac, totalOff);
    const pct = Math.min(100, Math.round((totalVac / Math.max(1, state.budget)) * 100));
    const over = totalVac > state.budget;

    const pickedListHTML = `
      <div class="planner-picked-list" aria-label="Ponti selezionati nel piano">
        ${items.map(({ cluster, opt }) => {
          const detail = opt.cost === 0
            ? `${fmtDayMonth(opt.start)} – ${fmtDayMonth(opt.end)} · Gratis (${opt.len}g)`
            : `${fmtDayMonth(opt.start)} – ${fmtDayMonth(opt.end)} · ${opt.cost}g ferie → ${opt.len}g`;
          return `
            <div class="planner-picked-item">
              <button type="button" class="planner-picked-jump" data-jump-bridge="${cluster.id}" title="Vai al ponte nella lista">
                <strong>${escHTML(cluster.name)}</strong>
                <small>${escHTML(detail)}</small>
              </button>
              <button type="button" class="mini-icon-btn" data-save-cal="${cluster.id}" aria-label="Aggiungi ${escHTML(cluster.name)} al calendario" title="Aggiungi al calendario">${ICON.cal}</button>
              <button type="button" class="mini-icon-btn danger" data-plan="${cluster.id}" aria-label="Rimuovi ${escHTML(cluster.name)} dal piano" title="Rimuovi dal piano">${ICON.trash}</button>
            </div>`;
        }).join('')}
      </div>`;

    let annualLeaveHTML = '';
    if (state.annualLeave > 0) {
      const rem = state.annualLeave - totalVac;
      if (rem >= 0) {
        annualLeaveHTML = `<div class="annual-leave-note">Ti restano <strong>${pl(rem, 'giorno', 'giorni')}</strong> sui ${state.annualLeave} annuali per estate o altri viaggi.</div>`;
      } else {
        annualLeaveHTML = `<div class="annual-leave-note over">Attenzione: superi il tuo monte ferie annuale (${state.annualLeave} gg) di <strong>${pl(-rem, 'giorno', 'giorni')}</strong>.</div>`;
      }
    }

    $('#planner').innerHTML = `
      <div class="planner-surface">
        <div class="planner-top">
          <div class="planner-title-wrap">
            <div class="planner-badge">${ICON.bag}</div>
            <div>
              <h2 class="planner-title">Il tuo piano ferie ${state.year}</h2>
              <p class="planner-sub">${pl(items.length, 'ponte selezionato', 'ponti selezionati')}${over ? ` · hai superato il limite di ${pl(totalVac - state.budget, 'giorno', 'giorni')}` : ` · ti restano ${pl(Math.max(0, state.budget - totalVac), 'giorno', 'giorni')} sui ${state.budget} da usare`}</p>
            </div>
          </div>
          <div class="planner-actions">
            <button class="m3-btn filled" type="button" id="saveCurrentPlanBtn" title="Salva questa combinazione per confrontarla con altre">
              ${ICON.bookmark}<span>Salva piano</span>
            </button>
            <button class="m3-btn tonal" type="button" id="copyPlanBtn" title="Copia riepilogo pronto per HR o WhatsApp">
              ${ICON.copy}<span>Copia testo</span>
            </button>
            <button class="m3-btn outlined" type="button" id="sharePlanBtn" title="Condividi il link di questo piano">
              ${ICON.share}<span>Condividi</span>
            </button>
            <button class="m3-btn outlined" type="button" id="exportPlanBtn" title="Scarica tutti gli eventi del piano in un file .ics">
              ${ICON.download}<span>Esporta .ics</span>
            </button>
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

        ${annualLeaveHTML}
        ${pickedListHTML}

        <div class="budget-bar-wrap">
          <div class="budget-track" aria-label="Ferie usate rispetto al limite annuale">
            <div class="budget-fill ${over ? 'over' : ''}" style="width: ${pct}%"></div>
          </div>
          <label class="budget-control" title="Numero massimo di giorni di ferie che vuoi dedicare ai ponti in quest'anno">
            <span>Max ferie ponti</span>
            <input id="budgetInput" type="number" min="1" max="60" value="${state.budget}" aria-label="Giorni di ferie massimi da dedicare ai ponti" />
            <span>gg</span>
          </label>
          <select id="strategySelect" class="strategy-select" aria-label="Strategia di ottimizzazione">
            <option value="max_days" ${state.optStrategy === 'max_days' ? 'selected' : ''}>Più giorni</option>
            <option value="more_breaks" ${state.optStrategy === 'more_breaks' ? 'selected' : ''}>Più pause</option>
          </select>
          <button class="m3-btn tonal" type="button" id="optimizeBtn" title="Ricalcola automaticamente i ponti migliori entro questo limite di ferie">
            ${ICON.spark}<span>Ricalcola</span>
          </button>
          <button class="m3-btn text" type="button" id="clearPlanBtn">Azzera</button>
        </div>
      </div>`;
  }

  function renderHero() {
    const heroEl = $('#hero');
    const isCurrentYear = state.year === defaultYear;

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
    const isPlanned = Boolean(state.planned[cluster.year]?.[cluster.id]);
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

  function renderCalendarView() {
    ensureYearsLoaded(state.year);
    const items = getPlannedItems(state.year);
    const plannedVac = new Map(); // t -> cluster name
    const plannedSpan = new Map(); // t -> cluster name
    for (const { cluster, opt } of items) {
      for (const vd of opt.vacDays) plannedVac.set(vd, cluster.name);
      for (let t = opt.start; t <= opt.end; t += DAY) plannedSpan.set(t, cluster.name);
    }

    let monthsHTML = '';
    for (let m = 0; m < 12; m++) {
      const firstOfMonth = Date.UTC(state.year, m, 1);
      const daysInMonth = new Date(Date.UTC(state.year, m + 1, 0)).getUTCDate();
      // Lunedì = 0 ... Domenica = 6
      const leading = (dow(firstOfMonth) + 6) % 7;

      let cells = WD1_ORDER.map(l => `<span class="cal-dow">${l}</span>`).join('');
      for (let i = 0; i < leading; i++) cells += '<span class="cal-cell empty"></span>';

      let monthPlannedCount = 0;
      for (let day = 1; day <= daysInMonth; day++) {
        const t = Date.UTC(state.year, m, day);
        const isHol = holidayMap.has(t);
        const isVac = plannedVac.has(t);
        const isComp = !isHol && !isVac && companyMap.has(t);
        const inPlan = plannedSpan.has(t);
        const isRest = isRestDay(t);
        const isToday = t === TODAY;

        if (isVac) monthPlannedCount++;

        let cls = 'cal-cell';
        let info = '';
        if (isHol) {
          cls += ' hol';
          info = `${fmtShort(t)} · ${holidayMap.get(t)}`;
        } else if (isVac) {
          cls += ' vac';
          info = `${fmtShort(t)} · Ferie pianificate (${plannedVac.get(t)})`;
        } else if (isComp) {
          cls += ' company';
          info = `${fmtShort(t)} · ${companyMap.get(t)}`;
        } else if (inPlan && isRest) {
          cls += ' planned-rest';
          info = `${fmtShort(t)} · Ponte ${plannedSpan.get(t)}`;
        } else if (isRest) {
          cls += ' rest';
        }
        if (isToday) cls += ' today';

        if (info) {
          cells += `<button type="button" class="${cls}" title="${escHTML(info)}" data-cal-info="${escHTML(info)}">${day}</button>`;
        } else {
          cells += `<span class="${cls}">${day}</span>`;
        }
      }

      monthsHTML += `
        <article class="month-card">
          <h3>
            <span>${MO[m]}</span>
            ${monthPlannedCount ? `<span class="month-badge">${monthPlannedCount}g ferie</span>` : ''}
          </h3>
          <div class="cal-grid">${cells}</div>
        </article>`;
    }

    $('#calendarView').innerHTML = monthsHTML;
  }

  function renderWeekendHolidays() {
    ensureYearsLoaded(state.year);
    const easter = easterSunday(state.year);
    const lost = [];
    let weekdayCount = 0;

    for (const [t, name] of holidayMap) {
      if (new Date(t).getUTCFullYear() !== state.year) continue;
      if (t === easter) continue; // Pasqua cade sempre di domenica
      if (isRestDay(t)) {
        lost.push({ date: t, name });
      } else {
        weekdayCount++;
      }
    }
    lost.sort((a, b) => a.date - b.date);

    let luckText = 'Anno nella media';
    let luckCls = '';
    if (weekdayCount >= 9) {
      luckText = 'Anno fortunato';
      luckCls = 'good';
    } else if (weekdayCount <= 6) {
      luckText = 'Pochi ponti quest\'anno';
      luckCls = 'low';
    }

    if (!lost.length) {
      $('#weekendHolidays').innerHTML = `
        <div class="weekend-card">
          <div style="padding:14px 18px;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
            <strong style="font-family:var(--font-display);font-size:14.5px;">Nessuna festività persa nei giorni di riposo nel ${state.year}!</strong>
            <span class="luck-badge good">Anno super fortunato</span>
          </div>
        </div>`;
      return;
    }

    $('#weekendHolidays').innerHTML = `
      <details class="weekend-card">
        <summary>
          <span class="weekend-summary-left">
            <span>${pl(lost.length, 'festività', 'festività')} nei giorni di riposo (${state.year})</span>
            <span class="luck-badge ${luckCls}">${luckText}</span>
          </span>
          ${ICON.chevD}
        </summary>
        <div class="weekend-list">
          ${lost.map(h => `
            <div class="weekend-row">
              <strong>${escHTML(h.name)}</strong>
              <span>${fmtFull(h.date)}</span>
            </div>`).join('')}
        </div>
      </details>`;
  }

  function renderPlansView() {
    const plansEl = $('#plansView');
    const savedList = getSavedPlansForYear(state.year);
    const activeItems = getPlannedItems(state.year);
    const activeSig = picksSignature(state.planned[state.year]);

    const toolbarHTML = `
      <div class="plans-toolbar">
        <p>${savedList.length ? `${pl(savedList.length, 'combinazione salvata', 'combinazioni salvate')} per il ${state.year}` : `Confronta più combinazioni di ponti per il ${state.year}`}</p>
        <div class="plans-toolbar-actions">
          ${activeItems.length ? `
            <button class="m3-btn filled" type="button" id="saveCurrentPlanFromTab">
              ${ICON.bookmark}<span>Salva piano attuale</span>
            </button>` : ''}
          <button class="m3-btn tonal" type="button" id="compareStrategiesBtn">
            ${ICON.spark}<span>Confronta Piano A vs B</span>
          </button>
        </div>
      </div>`;

    if (!savedList.length) {
      plansEl.innerHTML = `
        ${toolbarHTML}
        <div class="plans-empty">
          <h3>Nessuna combinazione salvata per il ${state.year}</h3>
          <p>Seleziona alcuni ponti e clicca <strong>Salva combinazione</strong>, oppure genera subito un confronto automatico tra <em>Più giorni a casa</em> e <em>Più pause nell'anno</em>.</p>
          <button class="m3-btn filled" type="button" id="compareStrategiesEmptyBtn">
            ${ICON.spark}<span>Genera confronto Piano A vs B</span>
          </button>
        </div>`;
      return;
    }

    const enriched = savedList.map(plan => {
      const items = resolvePlanItems(state.year, plan.picks);
      const totals = calcPlanTotals(items);
      const efficiency = totals.totalVac > 0 ? totals.totalOff / totals.totalVac : (totals.totalOff > 0 ? 999 : 0);
      return { plan, items, totals, efficiency, isActive: Boolean(activeSig) && picksSignature(plan.picks) === activeSig };
    });

    const maxDays = enriched.length > 1 ? Math.max(...enriched.map(x => x.totals.totalOff)) : -1;
    const maxEff = enriched.length > 1 ? Math.max(...enriched.map(x => x.efficiency)) : -1;

    plansEl.innerHTML = `
      ${toolbarHTML}
      <div class="plans-grid">
        ${enriched.map(({ plan, items, totals, efficiency, isActive }) => {
          const badges = [];
          if (isActive) badges.push('<span class="plan-tag active">Attivo</span>');
          if (enriched.length > 1 && efficiency === maxEff && totals.totalOff > 0) badges.push('<span class="plan-tag best">Miglior rendimento</span>');
          if (enriched.length > 1 && totals.totalOff === maxDays && totals.totalOff > 0) badges.push('<span class="plan-tag longest">Più giorni a casa</span>');

          return `
            <article class="saved-plan-card ${isActive ? 'active-match' : ''}">
              <div class="saved-plan-head">
                <div>
                  <h3>${escHTML(plan.name)}</h3>
                  ${badges.length ? `<div class="saved-plan-badges">${badges.join('')}</div>` : ''}
                </div>
                <button type="button" class="mini-icon-btn danger" data-delete-saved="${escHTML(plan.id)}" aria-label="Elimina piano ${escHTML(plan.name)}" title="Elimina combinazione">${ICON.trash}</button>
              </div>

              <div class="saved-plan-metrics">
                <div class="metric-box accent-vac">
                  <span>Ferie</span>
                  <strong>${totals.totalVac} gg</strong>
                </div>
                <div class="metric-box accent-off">
                  <span>A casa</span>
                  <strong>${totals.totalOff} gg</strong>
                </div>
                <div class="metric-box accent-ratio">
                  <span>Resa</span>
                  <strong>${formatRatio(totals.totalVac, totals.totalOff)}</strong>
                </div>
              </div>

              <div class="saved-plan-items">
                ${items.length ? items.map(({ cluster, opt }) => `
                  <div class="saved-bridge-row">
                    <div>
                      <strong>${escHTML(cluster.name)}</strong>
                      <small>${opt.cost === 0 ? `Gratis · ${opt.len}g` : `Ferie: ${escHTML(fmtVacationList(opt.vacDays))} → ${opt.len}g`} (${fmtDayMonth(opt.start)} – ${fmtDayMonth(opt.end)})</small>
                    </div>
                    <button type="button" class="mini-icon-btn" data-saved-cal="${escHTML(plan.id)}|${cluster.id}" aria-label="Aggiungi ${escHTML(cluster.name)} al calendario" title="Aggiungi al calendario">${ICON.cal}</button>
                  </div>`).join('') : '<p style="margin:0;font-size:13px;color:var(--md-on-surface-variant);">I ponti di questo piano non rientrano nei filtri attuali.</p>'}
              </div>

              <div class="saved-plan-actions">
                <button type="button" class="m3-btn ${isActive ? 'tonal' : 'filled'}" data-load-saved="${escHTML(plan.id)}">
                  ${isActive ? ICON.check : ICON.plus}<span>${isActive ? 'Attivo' : 'Attiva piano'}</span>
                </button>
                <button type="button" class="m3-btn outlined" data-copy-saved="${escHTML(plan.id)}" title="Copia riepilogo">${ICON.copy}<span>Copia</span></button>
                <button type="button" class="m3-btn outlined" data-share-saved="${escHTML(plan.id)}" title="Condividi link">${ICON.share}<span>Condividi</span></button>
              </div>
            </article>`;
        }).join('')}
      </div>`;
  }

  function renderListOrCalendar() {
    const list = bridgesForYear(state.year);
    const shortBridges = list.filter(b => b.options.some(o => o.cost === 1)).length;
    const longBreaks = list.filter(b => b.options.some(o => o.len >= 9)).length;

    const parts = [`${pl(list.length, 'occasione', 'occasioni')} nel ${state.year}`];
    if (shortBridges) parts.push(`${shortBridges} con 1 giorno di ferie`);
    if (longBreaks) parts.push(`${longBreaks} vacanze da 9+ giorni`);
    $('#stats').textContent = parts.join(' · ');

    const listEl = $('#list');
    const calEl = $('#calendarView');
    const plansEl = $('#plansView');

    listEl.classList.add('hidden');
    calEl.classList.add('hidden');
    plansEl.classList.add('hidden');

    if (state.view === 'calendar') {
      $('#listHeading').textContent = `Calendario ${state.year}`;
      calEl.classList.remove('hidden');
      renderCalendarView();
    } else if (state.view === 'plans') {
      $('#listHeading').textContent = `I miei piani ${state.year}`;
      plansEl.classList.remove('hidden');
      renderPlansView();
    } else {
      const visible = state.onlyPlanned
        ? list.filter(b => Boolean(state.planned[b.year]?.[b.id]))
        : list;
      $('#listHeading').textContent = state.onlyPlanned ? 'Ponti pianificati' : 'Tutte le occasioni';
      listEl.classList.remove('hidden');
      listEl.innerHTML = visible.length
        ? visible.map(cardHTML).join('')
        : '<div class="empty-state">Nessun ponte trovato con i filtri attuali. Prova ad aumentare i giorni di ferie o includere i weekend lunghi.</div>';
    }
  }

  function render() {
    renderTheme();
    renderTopAndControls();
    renderPlanner();
    renderHero();
    renderListOrCalendar();
    renderWeekendHolidays();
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
    $('#patronBackdrop').hidden = false;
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
    trackUmamiEvent('select_patron', { mode: patron ? (patron.id ? 'preset' : 'custom') : 'clear' });
    showSnackbar(patron
      ? `Patrono impostato: ${patron.city ? `${patron.city} (${patron.name})` : patron.name}`
      : 'Santo Patrono rimosso');
  }

  /* ---------- Dialog Impostazioni (Settimana, Promemoria, Chiusure) ---------- */

  function renderSettingsDialog() {
    $('#restDaysGroup').innerHTML = WD_ORDER.map(dayIdx => {
      const active = state.restDays.includes(dayIdx);
      return `<button type="button" class="wd-pill ${active ? 'active' : ''}" data-rest-day="${dayIdx}" aria-pressed="${active}">${cap(WD3[dayIdx])}</button>`;
    }).join('');

    document.querySelectorAll('#calProviderGroup button').forEach(btn => {
      const active = btn.dataset.calProvider === state.calendarProvider;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    document.querySelectorAll('#leadDaysGroup button').forEach(btn => {
      const val = Number(btn.dataset.lead);
      btn.classList.toggle('active', val === state.leadDays);
      btn.setAttribute('aria-pressed', String(val === state.leadDays));
    });

    const alInput = $('#annualLeaveInput');
    if (alInput && document.activeElement !== alInput) {
      alInput.value = state.annualLeave > 0 ? String(state.annualLeave) : '';
    }

    const listEl = $('#closureList');
    if (!state.closures.length) {
      listEl.innerHTML = '<p style="margin:0;font-size:12.5px;color:var(--md-on-surface-variant);">Nessuna chiusura aziendale configurata.</p>';
    } else {
      listEl.innerHTML = state.closures.map(c => {
        const s = parseISODate(c.start);
        const e = parseISODate(c.end);
        const range = s !== null && e !== null
          ? (s === e ? fmtFull(s, true) : `${fmtDayMonth(s)} – ${fmtDayMonth(e)} ${new Date(e).getUTCFullYear()}`)
          : `${c.start} – ${c.end}`;
        return `
          <div class="closure-item">
            <div>
              <strong>${escHTML(c.label)}</strong>
              <small>${escHTML(range)}</small>
            </div>
            <button type="button" class="icon-btn" data-remove-closure="${escHTML(c.id)}" aria-label="Rimuovi chiusura">${ICON.trash}</button>
          </div>`;
      }).join('');
    }
  }

  function openSettingsDialog() {
    $('#settingsBackdrop').hidden = false;
    // Precompila le date di default sull'anno selezionato
    const startInput = $('#closureStart');
    const endInput = $('#closureEnd');
    if (!startInput.value) {
      startInput.value = `${state.year}-08-10`;
      endInput.value = `${state.year}-08-14`;
    }
    renderSettingsDialog();
  }

  function closeSettingsDialog() {
    $('#settingsBackdrop').hidden = true;
  }

  /* ---------- Snackbar (con supporto azione opzionale) ---------- */

  let snackTimer = null;
  let snackActionFn = null;

  function showSnackbar(msg, { actionLabel, onAction, duration = 3000 } = {}) {
    const el = $('#snackbar');
    snackActionFn = onAction || null;
    el.innerHTML = `<span>${escHTML(msg)}</span>` +
      (actionLabel ? `<button type="button" class="snackbar-action" id="snackbarActionBtn">${escHTML(actionLabel)}</button>` : '');
    el.hidden = false;
    clearTimeout(snackTimer);
    if (duration > 0) {
      snackTimer = setTimeout(() => { el.hidden = true; }, duration);
    }
  }

  /* ---------- Analytics (Umami) & PWA Install / Update ---------- */

  const trackedSessionEvents = new Set();

  function hasTrackedInSession(flagKey) {
    if (trackedSessionEvents.has(flagKey)) return true;
    try {
      return sessionStorage.getItem(flagKey) === '1';
    } catch {
      return false;
    }
  }

  function markTrackedInSession(flagKey) {
    trackedSessionEvents.add(flagKey);
    try {
      sessionStorage.setItem(flagKey, '1');
    } catch {
      // ignore storage errors in restricted contexts
    }
  }

  function trackUmamiEvent(eventName, payload, sessionFlagKey) {
    if (typeof window.umami?.track !== 'function') return false;
    if (sessionFlagKey && hasTrackedInSession(sessionFlagKey)) return false;
    window.umami.track(eventName, payload);
    if (sessionFlagKey) markTrackedInSession(sessionFlagKey);
    return true;
  }

  function trackStandaloneOpen() {
    const isStandalone =
      (typeof window.matchMedia === 'function' && window.matchMedia('(display-mode: standalone)').matches) ||
      window.navigator.standalone === true;
    if (!isStandalone) return;
    trackUmamiEvent('pwa_open_standalone', { mode: 'standalone' }, 'umami_pwa_open_standalone');
  }

  if (document.readyState === 'complete') {
    trackStandaloneOpen();
  } else {
    window.addEventListener('load', trackStandaloneOpen, { once: true });
  }

  let deferredInstallPrompt = null;

  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    deferredInstallPrompt = e;
    $('#installBtn').classList.remove('hidden');
  });

  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    $('#installBtn').classList.add('hidden');
    trackUmamiEvent('pwa_install', { source: 'browser_prompt' }, 'umami_pwa_install');
    showSnackbar('Settimana Corta installata sul dispositivo');
  });

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js', { scope: '/' }).then(reg => {
        const notifyUpdate = worker => {
          showSnackbar('Nuova versione disponibile', {
            actionLabel: 'Aggiorna',
            duration: 0,
            onAction: () => {
              worker.postMessage({ type: 'SKIP_WAITING' });
            },
          });
        };

        if (reg.waiting && navigator.serviceWorker.controller) {
          notifyUpdate(reg.waiting);
        }
        reg.addEventListener('updatefound', () => {
          const nw = reg.installing;
          if (!nw) return;
          nw.addEventListener('statechange', () => {
            if (nw.state === 'installed' && navigator.serviceWorker.controller) {
              notifyUpdate(nw);
            }
          });
        });
      }).catch(() => {});

      let reloading = false;
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (reloading) return;
        reloading = true;
        window.location.reload();
      });
    });
  }

  /* ---------- Eventi ---------- */

  window.addEventListener('scroll', () => {
    $('#topBar').classList.toggle('scrolled', window.scrollY > 8);
  }, { passive: true });

  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    if (state.theme === 'auto') renderTheme();
  });

  document.addEventListener('click', e => {
    // Azione snackbar
    if (e.target.closest('#snackbarActionBtn')) {
      $('#snackbar').hidden = true;
      if (snackActionFn) snackActionFn();
      return;
    }

    // Installa PWA
    if (e.target.closest('#installBtn') && deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      deferredInstallPrompt.userChoice.then(() => {
        deferredInstallPrompt = null;
        $('#installBtn').classList.add('hidden');
      });
      return;
    }

    // Navigazione anno
    const step = e.target.closest('[data-step]');
    if (step && !step.disabled) {
      state.year = Math.max(THIS_YEAR, state.year + Number(step.dataset.step));
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (e.target.closest('#jumpToday')) {
      state.year = defaultYear;
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // Stampa / PDF
    if (e.target.closest('#printBtn')) {
      window.print();
      return;
    }

    // Tema
    if (e.target.closest('#themeToggle')) {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const currentlyDark = state.theme === 'dark' || (state.theme === 'auto' && prefersDark);
      state.theme = currentlyDark ? 'light' : 'dark';
      persist();
      renderTheme();
      return;
    }

    // Switch vista Lista / Calendario / I miei piani
    const viewBtn = e.target.closest('[data-view]');
    if (viewBtn) {
      const nextView = viewBtn.dataset.view;
      if (nextView !== state.view) {
        state.view = nextView;
        persist();
        renderTopAndControls();
        renderListOrCalendar();
        trackUmamiEvent('switch_view', { view: nextView });
      }
      return;
    }

    // Filtro "Solo pianificati"
    if (e.target.closest('#onlyPlannedChip')) {
      state.onlyPlanned = !state.onlyPlanned;
      renderTopAndControls();
      renderListOrCalendar();
      return;
    }

    // Vai al ponte dalla lista nel pianificatore
    const jumpBridge = e.target.closest('[data-jump-bridge]');
    if (jumpBridge) {
      jumpToBridgeCard(jumpBridge.dataset.jumpBridge);
      return;
    }

    // Salva combinazione attuale
    if (e.target.closest('#saveCurrentPlanBtn') || e.target.closest('#saveCurrentPlanFromTab')) {
      openSavePlanDialog();
      return;
    }

    if (e.target.closest('#savePlanClose') || e.target.closest('#savePlanCancel') || e.target === $('#savePlanBackdrop')) {
      closeSavePlanDialog();
      return;
    }

    // Confronta Piano A vs B
    if (e.target.closest('#compareStrategiesBtn') || e.target.closest('#compareStrategiesEmptyBtn')) {
      generateStrategyComparison();
      return;
    }

    // Azioni su un piano salvato nella scheda "I miei piani"
    const loadSaved = e.target.closest('[data-load-saved]');
    if (loadSaved) {
      const plan = getSavedPlansForYear(state.year).find(p => p.id === loadSaved.dataset.loadSaved);
      if (plan) {
        state.planned[state.year] = { ...plan.picks };
        Object.entries(plan.picks).forEach(([cid, k]) => { state.selectedOpt[cid] = k; });
        persist();
        render();
        showSnackbar(`Piano "${plan.name}" attivato`);
      }
      return;
    }

    const delSaved = e.target.closest('[data-delete-saved]');
    if (delSaved) {
      const id = delSaved.dataset.deleteSaved;
      state.savedPlans[state.year] = getSavedPlansForYear(state.year).filter(p => p.id !== id);
      persist();
      renderTopAndControls();
      renderPlansView();
      showSnackbar('Combinazione eliminata');
      return;
    }

    const copySaved = e.target.closest('[data-copy-saved]');
    if (copySaved) {
      const plan = getSavedPlansForYear(state.year).find(p => p.id === copySaved.dataset.copySaved);
      if (plan) copyPlanForHR(resolvePlanItems(state.year, plan.picks), plan.name);
      return;
    }

    const shareSaved = e.target.closest('[data-share-saved]');
    if (shareSaved) {
      const plan = getSavedPlansForYear(state.year).find(p => p.id === shareSaved.dataset.shareSaved);
      if (plan) sharePlanLink(resolvePlanItems(state.year, plan.picks), plan.name);
      return;
    }

    const savedCal = e.target.closest('[data-saved-cal]');
    if (savedCal) {
      const [planId, cid] = savedCal.dataset.savedCal.split('|');
      const plan = getSavedPlansForYear(state.year).find(p => p.id === planId);
      const cluster = clusterRegistry.get(cid);
      if (plan && cluster) {
        const opt = cluster.options.find(o => o.key === plan.picks[cid]) || getActiveOption(cluster);
        exportVacationICS(cluster, opt);
      }
      return;
    }

    // Info click su giorno calendario
    const calCell = e.target.closest('[data-cal-info]');
    if (calCell) {
      showSnackbar(calCell.dataset.calInfo);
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

    // Ottimizza piano
    if (e.target.closest('#optimizeBtn')) {
      optimizeYearPlan();
      return;
    }

    // Copia riepilogo HR/WhatsApp
    if (e.target.closest('#copyPlanBtn')) {
      copyPlanForHR();
      return;
    }

    // Condividi link piano
    if (e.target.closest('#sharePlanBtn')) {
      sharePlanLink();
      return;
    }

    // Scelta opzione su una card
    const optChip = e.target.closest('[data-pick-opt]');
    if (optChip) {
      const cid = optChip.dataset.pickCluster;
      const optKey = optChip.dataset.pickOpt;
      state.selectedOpt[cid] = optKey;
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
      if (!state.planned[cluster.year]) state.planned[cluster.year] = {};
      if (state.planned[cluster.year][cid]) {
        delete state.planned[cluster.year][cid];
        showSnackbar(`${cluster.name} rimosso dal piano`);
      } else {
        state.planned[cluster.year][cid] = opt.key;
        showSnackbar(`${cluster.name} aggiunto al piano ${cluster.year}`);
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

    // Dialog Patrono
    if (e.target.closest('#patronBtn')) {
      openPatronDialog();
      return;
    }

    const presetBtn = e.target.closest('[data-patron-id]');
    if (presetBtn) {
      const found = PATRON_PRESETS.find(p => p.id === presetBtn.dataset.patronId);
      if (found) applyPatron(found);
      return;
    }

    if (e.target.closest('#patronClose') || e.target.closest('#patronDone') || e.target === $('#patronBackdrop')) {
      closePatronDialog();
      return;
    }
    if (e.target.closest('#patronClear')) {
      applyPatron(null);
      return;
    }

    // Dialog Impostazioni
    if (e.target.closest('#settingsBtn') || e.target.closest('#customScheduleChip')) {
      openSettingsDialog();
      return;
    }

    if (e.target.closest('#settingsClose') || e.target.closest('#settingsDone') || e.target === $('#settingsBackdrop')) {
      closeSettingsDialog();
      return;
    }

    // Giorni di riposo settimanali
    const restBtn = e.target.closest('[data-rest-day]');
    if (restBtn) {
      const dIdx = Number(restBtn.dataset.restDay);
      if (state.restDays.includes(dIdx)) {
        if (state.restDays.length <= 1) {
          showSnackbar('Serve almeno un giorno di riposo settimanale');
          return;
        }
        state.restDays = state.restDays.filter(x => x !== dIdx);
      } else {
        if (state.restDays.length >= 6) {
          showSnackbar('Deve esserci almeno un giorno lavorativo');
          return;
        }
        state.restDays = [...state.restDays, dIdx];
      }
      persist();
      resetDataCache();
      renderSettingsDialog();
      render();
      return;
    }

    // Calendario predefinito nelle Impostazioni
    const calProvBtn = e.target.closest('[data-cal-provider]');
    if (calProvBtn) {
      state.calendarProvider = calProvBtn.dataset.calProvider;
      persist();
      renderSettingsDialog();
      return;
    }

    // Scelta calendario nel dialog "Aggiungi al calendario"
    const calActionBtn = e.target.closest('[data-cal-action]');
    if (calActionBtn && pendingCalendarEvent) {
      const provider = calActionBtn.dataset.calAction;
      const ev = pendingCalendarEvent;
      if ($('#calRememberCheck')?.checked) {
        state.calendarProvider = provider;
        persist();
      }
      closeCalendarDialog();
      openCalendarEventWith(provider, ev);
      return;
    }

    if (e.target.closest('#calClose') || e.target === $('#calendarBackdrop')) {
      closeCalendarDialog();
      return;
    }

    // Anticipo promemoria
    const leadBtn = e.target.closest('[data-lead]');
    if (leadBtn) {
      state.leadDays = Number(leadBtn.dataset.lead);
      persist();
      renderSettingsDialog();
      render();
      return;
    }

    // Rimuovi chiusura aziendale
    const rmClosure = e.target.closest('[data-remove-closure]');
    if (rmClosure) {
      const id = rmClosure.dataset.removeClosure;
      state.closures = state.closures.filter(c => c.id !== id);
      persist();
      resetDataCache();
      renderSettingsDialog();
      render();
      showSnackbar('Chiusura rimossa');
      return;
    }

    // Ripristina impostazioni predefinite
    if (e.target.closest('#settingsReset')) {
      state.restDays = [0, 6];
      state.leadDays = 14;
      state.calendarProvider = 'ask';
      state.annualLeave = 0;
      state.closures = [];
      persist();
      resetDataCache();
      renderSettingsDialog();
      render();
      showSnackbar('Impostazioni ripristinate');
      return;
    }
  });

  document.addEventListener('change', e => {
    if (e.target.id === 'strategySelect') {
      state.optStrategy = e.target.value === 'more_breaks' ? 'more_breaks' : 'max_days';
      persist();
    }
  });

  document.addEventListener('input', e => {
    if (e.target.id === 'patronSearch') {
      renderPatronPresets(e.target.value);
    } else if (e.target.id === 'annualLeaveInput') {
      const raw = e.target.value.trim();
      const v = raw === '' ? 0 : parseInt(raw, 10);
      if (Number.isFinite(v) && v >= 0 && v <= 90) {
        state.annualLeave = v;
        persist();
        renderPlanner();
      }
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
          sub.textContent = `${prefix}${over ? ` · hai superato il limite di ${pl(totalVac - v, 'giorno', 'giorni')}` : ` · ti restano ${pl(Math.max(0, v - totalVac), 'giorno', 'giorni')} sui ${v} da usare`}`;
        }
      }
    }
  });

  document.addEventListener('submit', e => {
    if (e.target.id === 'savePlanForm') {
      e.preventDefault();
      const name = $('#savePlanName').value.trim();
      const picks = state.planned[state.year] || {};
      if (!name || !Object.keys(picks).length) return;
      savePlanSnapshot(name, picks);
      closeSavePlanDialog();
      renderTopAndControls();
      if (state.view === 'plans') renderPlansView();
      trackUmamiEvent('save_plan', { year: state.year });
      showSnackbar(`"${name}" salvato in I miei piani`);
    } else if (e.target.id === 'customPatronForm') {
      e.preventDefault();
      const name = $('#customPatronName').value.trim();
      const day = parseInt($('#customPatronDay').value, 10);
      const month = parseInt($('#customPatronMonth').value, 10);
      if (!name || !Number.isInteger(day) || day < 1 || day > 31) return;
      const check = new Date(Date.UTC(2024, month, day));
      if (check.getUTCMonth() !== month) {
        showSnackbar('Data non valida per il mese scelto');
        return;
      }
      applyPatron({ name, month, day });
    } else if (e.target.id === 'closureForm') {
      e.preventDefault();
      const label = $('#closureLabel').value.trim();
      const start = $('#closureStart').value;
      const end = $('#closureEnd').value;
      const s = parseISODate(start);
      const en = parseISODate(end);
      if (!label || s === null || en === null || en < s) {
        showSnackbar('Controlla etichetta e intervallo date');
        return;
      }
      if ((en - s) / DAY > 60) {
        showSnackbar('Intervallo troppo lungo (max 60 giorni)');
        return;
      }
      state.closures.push({ id: `c${Date.now()}`, label, start, end });
      persist();
      resetDataCache();
      $('#closureLabel').value = '';
      renderSettingsDialog();
      render();
      showSnackbar(`Chiusura "${label}" aggiunta`);
    }
  });

  document.addEventListener('keydown', e => {
    const patronOpen = !$('#patronBackdrop').hidden;
    const settingsOpen = !$('#settingsBackdrop').hidden;
    const calOpen = !$('#calendarBackdrop').hidden;
    const saveOpen = !$('#savePlanBackdrop').hidden;

    if (e.key === 'Escape') {
      if (patronOpen) closePatronDialog();
      if (settingsOpen) closeSettingsDialog();
      if (calOpen) closeCalendarDialog();
      if (saveOpen) closeSavePlanDialog();
      return;
    }

    if (patronOpen || settingsOpen || calOpen || saveOpen || e.ctrlKey || e.metaKey || e.altKey) return;
    const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
    if (tag === 'input' || tag === 'textarea' || tag === 'select' || e.target?.isContentEditable) return;

    const k = e.key.toLowerCase();
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      state.year += 1;
      render();
    } else if (e.key === 'ArrowLeft' && state.year > THIS_YEAR) {
      e.preventDefault();
      state.year -= 1;
      render();
    } else if (k === 'c') {
      if (state.view !== 'calendar') {
        state.view = 'calendar';
        persist();
        renderTopAndControls();
        renderListOrCalendar();
        trackUmamiEvent('switch_view', { view: 'calendar' });
      }
    } else if (k === 'l') {
      if (state.view !== 'list') {
        state.view = 'list';
        persist();
        renderTopAndControls();
        renderListOrCalendar();
        trackUmamiEvent('switch_view', { view: 'list' });
      }
    } else if (k === 'm') {
      if (state.view !== 'plans') {
        state.view = 'plans';
        persist();
        renderTopAndControls();
        renderListOrCalendar();
        trackUmamiEvent('switch_view', { view: 'plans' });
      }
    } else if (k === 'o') {
      optimizeYearPlan();
    } else if (k === 'p') {
      e.preventDefault();
      openPatronDialog();
    } else if (e.key === ',') {
      e.preventDefault();
      openSettingsDialog();
    } else if (k === 't') {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const currentlyDark = state.theme === 'dark' || (state.theme === 'auto' && prefersDark);
      state.theme = currentlyDark ? 'light' : 'dark';
      persist();
      renderTheme();
    }
  });

  function computeDefaultYear() {
    const list = bridgesForYear(THIS_YEAR);
    const hasUpcoming = list.some(b => b.endDate >= TODAY);
    return hasUpcoming ? THIS_YEAR : THIS_YEAR + 1;
  }

  defaultYear = computeDefaultYear();
  state.year = defaultYear;
  const loadedShared = hydrateFromURL();
  render();
  if (loadedShared) {
    showSnackbar(`Piano condiviso del ${state.year} caricato`);
  }
})();
