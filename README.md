# Settimana Corta

Web app progressiva (PWA) in stile **Google Material Design 3** per trovare tutti i ponti italiani, ottimizzare il budget di ferie e pianificare l'intero anno in pochi tap.

## Funzionalità principali

- **Calcolo intelligente dei ponti**: unisce automaticamente festività vicine (es. Capodanno + Epifania, Natale + Santo Stefano, Sant'Ambrogio + Immacolata), include opzionalmente i weekend lunghi (Pasquetta, lunedì/venerdì festivi) e mostra anche le alternative simmetriche (es. `lun–mar` oppure `gio–ven` per i mercoledì festivi).
- **Ottimizzatore automatico del budget**: imposta quanti giorni di ferie vuoi spendere e scegli tra *"Più giorni a casa"* o *"Più pause nell'anno"* per calcolare la combinazione ottimale in un clic.
- **Vista Lista e Calendario annuale**: passa dall'elenco dettagliato alla griglia completa dei 12 mesi con festivi, ferie pianificate, chiusure e giorni di riposo evidenziati.
- **Settimana personalizzabile, chiusure aziendali e Santo Patrono**: scegli tra 19 città italiane (o una data personalizzata), imposta i tuoi giorni di riposo reali (es. sabato lavorativo o settimana corta), aggiungi chiusure aziendali e scegli l'anticipo del promemoria (`7 / 14 / 30 / 60 giorni`).
- **Esporta, copia e condividi**: scarica singoli `.ics` (promemoria o evento ponte), esporta l'intero piano dell'anno in un solo `.ics`, copia il testo pronto per HR/WhatsApp o condividi il piano tramite link (senza bisogno di server).
- **Riepilogo festività nei giorni di riposo**: mostra quante feste cadono nei giorni di riposo con indice di fortuna dell'anno.
- **PWA offline con aggiornamenti automatici**: installabile da Chrome su Android come app nativa, con notifica in-app quando è disponibile una nuova versione.

## Struttura

```
settimana-corta/
├── index.html            # struttura Material 3 e dialog (Patrono, Impostazioni)
├── style.css             # design system Material 3 (light & dark)
├── app.js                # motore ponti, ottimizzatore DP, calendario 12 mesi ed export
├── sw.js                 # Service Worker per supporto offline e aggiornamenti
├── manifest.webmanifest  # configurazione PWA
├── privacy.html          # informativa privacy pubblica
├── vercel.json           # configurazione headers e cleanUrls Vercel
├── .well-known/          # Digital Asset Links per TWA Android
└── icons/                # icone PWA e favicon
```

Nessuna dipendenza e nessun passaggio di build: solo file statici pronti per GitHub Pages.

## Provarla in locale

```bash
python3 -m http.server 8000
```

Poi apri `http://localhost:8000`.
