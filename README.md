# Ponti

App minimal che elenca tutti i ponti dell'anno in corso e del prossimo, con i modi per massimizzarli.

Esempio: se il giovedì è festa, prendendo venerdì di ferie stai a casa 4 giorni.

## Struttura

```
ponti/
├── index.html   # struttura della pagina
├── style.css    # stile, tema chiaro/scuro automatico
├── app.js       # calcolo dei ponti e interfaccia
└── README.md
```

Nessuna dipendenza e nessun passaggio di build: sono tre file statici.

## Provarla in locale

Basta aprire `index.html` nel browser, oppure avviare un piccolo server:

```bash
cd ponti
python3 -m http.server 8000
```

poi visitare `http://localhost:8000`.

## Pubblicarla su GitHub Pages

1. Crea un repository su GitHub (es. `ponti`) e carica i file della cartella.
2. Vai su **Settings → Pages**.
3. In **Build and deployment** scegli *Deploy from a branch*, branch `main`, cartella `/ (root)`.
4. Dopo un minuto l'app è online su `https://<tuo-utente>.github.io/ponti/`.

Aprendo il link dal telefono puoi usarla come un'app: su iPhone *Condividi → Aggiungi a Home*, su Android *Menu → Installa app* o *Aggiungi a schermata Home*.

## Come funziona il calcolo

- Le festività sono quelle nazionali italiane fisse più la Pasquetta, calcolata con l'algoritmo gregoriano per la Pasqua.
- Un ponte esiste solo per festività di martedì, mercoledì o giovedì: di lunedì e venerdì il weekend c'è già.
- Per ogni festività l'app cerca la finestra di riposo più lunga ottenibile con 1, 2 o 3 giorni di ferie, e mostra solo le opzioni che aggiungono davvero giorni liberi.

## Personalizzazioni possibili

- **Festa del Santo patrono**: aggiungi una riga in `FIXED` in `app.js` (mese 0-based, giorno, nome).
- **Più giorni di ferie**: cambia il `3` nel ciclo `for (let cost = 1; cost <= 3; cost++)`.
- **Anni visualizzati**: modifica `YEARS` in `app.js`.
