# Settimana Corta

Web app progressiva (PWA) in stile **Google Material Design 3** per trovare tutti i ponti italiani, ottimizzare le ferie e pianificare l'intero anno in pochi tap.

Esempio: se il giovedì è festa, prendendo venerdì di ferie stai a casa 4 giorni; oppure con 4 giorni di ferie attorno a una festività infrasettimanale puoi ottenere fino a 9–10 giorni consecutivi di vacanza.

## Funzionalità principali

- **Calcolo intelligente dei ponti**: unisce automaticamente festività vicine (es. Capodanno + Epifania, Natale + Santo Stefano, Sant'Ambrogio + Immacolata), include opzionalmente i weekend lunghi (Pasquetta, lunedì/venerdì festivi) e mostra anche le alternative simmetriche (es. lun–mar oppure gio–ven per i mercoledì festivi).
- **Santo Patrono configurabile**: scegli una delle principali città italiane o inserisci una data personalizzata direttamente dall'app.
- **Ferie flessibili (3, 4 o 5 giorni)**: filtra in un clic tra ponti brevi e vacanze lunghe da 9+ giorni.
- **Pianificatore annuale con budget**: seleziona i ponti che vuoi fare, monitora il consumo rispetto al tuo budget di ferie ed esporta l'intero piano dell'anno in un unico file `.ics`.
- **Esportazione calendario (.ics)**: per ogni opzione scelta puoi scaricare sia il promemoria 14 giorni prima sia l'evento vero e proprio del ponte.
- **PWA offline e tema chiaro/scuro**: funziona offline tramite Service Worker e supporta tema automatico o manuale.

## Struttura

```
settimana-corta/
├── index.html            # struttura Material 3 e dialog Santo Patrono
├── style.css             # design system Material 3 (light & dark)
├── app.js                # motore di calcolo ponti, pianificatore ed export .ics
├── sw.js                 # Service Worker per supporto offline
├── manifest.webmanifest  # configurazione PWA
└── icon-*.png            # icone app
```

Nessuna dipendenza e nessun passaggio di build: solo file statici pronti per GitHub Pages.

## Provarla in locale

```bash
python3 -m http.server 8000
```

Poi apri `http://localhost:8000`.

## Pubblicarla su GitHub Pages

1. Vai su **Settings → Pages** nel repository.
2. In **Build and deployment** scegli *Deploy from a branch*, branch `main`, cartella `/ (root)`.
3. Una volta online, dal telefono puoi aggiungerla alla schermata Home come app nativa.
