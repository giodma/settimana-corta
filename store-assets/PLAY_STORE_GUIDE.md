# Guida alla pubblicazione su Google Play Console — Settimana Corta

Tutto quello che ti serve (testi copia-incolla, file grafici pronti e risposte ai questionari) per pubblicare **Settimana Corta** (`app.vercel.settimana_corta.twa`) sul Google Play Store.

> **Buona notizia**: essendo una TWA (*Trusted Web Activity*), questa configurazione si fa **una volta sola**. Dopo la pubblicazione, ogni aggiornamento fatto su GitHub/Vercel arriva automaticamente agli utenti senza ricaricare nuovi `.aab`.

---

## 1. Asset grafici pronti (tutti in questa cartella `store-assets/`)

| Sezione Play Console | File da caricare | Dimensioni | Note |
|---|---|---|---|
| **Icona app** | `store-assets/app-icon-512x512.png` | `512 × 512` PNG | Icona ad alta risoluzione |
| **Immagine in primo piano** | `store-assets/feature-graphic.png` | `1024 × 500` PNG RGB | Senza trasparenza (conforme Play) |
| **Screenshot Telefono** (caricane almeno 4) | `store-assets/phone-1-home-2027.png`<br>`store-assets/phone-2-planner.png`<br>`store-assets/phone-3-calendar.png`<br>`store-assets/phone-4-plans.png`<br>`store-assets/phone-5-dark.png` | `1080 × 1920` (9:16) | Home 2027, Pianificatore, Calendario, I miei piani, Tema scuro |
| **Screenshot Tablet 7" e 10"** | `store-assets/tablet-1-workspace.png`<br>`store-assets/tablet-2-plans.png` | `1920 × 1200` (16:10) | Puoi usare gli stessi file sia per Tablet 7" che per Tablet 10" |
| **Screenshot Chromebook** | `store-assets/chromebook-1-desktop.png`<br>`store-assets/chromebook-2-calendar.png` | `1920 × 1080` (16:9) | Workspace desktop 2 colonne + Calendario dark |

---

## 2. Rigenera il pacchetto `.aab` aggiornato

Prima di caricare il pacchetto su Play Console, rigeneralo così include le nuove icone e il manifest aggiornato:

1. Vai su **https://www.pwabuilder.com/** e inserisci `https://settimana-corta.vercel.app/`.
2. Clicca **Package for Stores → Android → Generate Package**.
3. Verifica che **Package ID** sia `app.vercel.settimana_corta.twa` e **Signing key** sia impostato per Google Play (`.aab`).
4. Scarica lo ZIP e conserva al sicuro il file `signing.keystore` e la relativa password (`signing-key-info.txt`). Il file da caricare su Play Console è quello con estensione **`.aab`**.

---

## 3. Crea l'app su Google Play Console

In **Google Play Console → Tutte le app → Crea app**:
- **Nome app**: `Settimana Corta`
- **Lingua predefinita**: `Italiano (Italia)`
- **App o gioco**: `App`
- **Gratuita o a pagamento**: `Gratuita`
- Accetta le dichiarazioni sulle norme del programma per sviluppatori e sulle leggi statunitensi sull'esportazione.

---

## 4. Scheda dello Store principale (copia-incolla)

### Nome app *(max 30 caratteri)*
```text
Settimana Corta
```

### Descrizione breve *(73 / 80 caratteri)*
```text
Scopri i ponti italiani, ottimizza le tue ferie e salvali nel calendario.
```

### Descrizione completa
```text
Pianifica i ponti italiani dell'anno e trasforma pochi giorni di ferie in vacanze molto più lunghe.

Settimana Corta analizza tutte le festività nazionali italiane (inclusa Pasqua e il tuo Santo Patrono), calcola le combinazioni migliori e ti aiuta a costruire il piano ferie perfetto in pochi secondi.

COSA PUOI FARE CON SETTIMANA CORTA:
• Tutti i ponti dell'anno a colpo d'occhio: scopri subito quanti giorni di ferie servono e quanti giorni consecutivi di riposo ottieni per ogni festività, con il rapporto di rendimento (es. 1 giorno → 4 giorni liberi).
• Ottimizzatore automatico delle ferie: imposta il tuo budget di giorni (es. 10 giorni) e lascia che l'app calcoli la combinazione migliore scegliendo tra due strategie — "Più giorni a casa" oppure "Più pause distribuite".
• Confronta più combinazioni ("I miei piani"): salva più bozze di piano ferie, mettile a confronto fianco a fianco e attiva quella che preferisci con un tocco.
• Calendario annuale 12 mesi: visualizza l'intero anno con festività, weekend, chiusure aziendali e giorni di ferie pianificati evidenziati a colori.
• Integrazione diretta con il calendario: aggiungi i singoli ponti o i promemoria per chiedere le ferie su Google Calendar, Outlook, Apple Calendar o file .ics universale.
• Personalizzazione completa: scegli il Santo Patrono tra 19 grandi città italiane (o inserisci una data personalizzata), imposta i tuoi giorni di riposo settimanali, aggiungi eventuali chiusure aziendali e tieni traccia del saldo ferie annuo.
• Condivisione immediata: copia il riepilogo pronto per HR/colleghi o condividi il link del tuo piano senza creare alcun account.
• Design Material 3 adattivo: tema chiaro e scuro, supporto offline e layout ottimizzato per smartphone, dispositivi pieghevoli, tablet e Chromebook.

PRIVACY AL PRIMO POSTO
Nessuna registrazione, nessun login e nessun database remoto: le tue preferenze e i tuoi piani restano salvati esclusivamente sul tuo dispositivo.
```

### Dettagli aggiuntivi (Impostazioni dello Store)
- **Categoria app**: `Produttività`
- **Tag consigliati**: `Calendario`, `Produttività`
- **Indirizzo email**: inserisci la tua email pubblica di assistenza
- **Sito web**: `https://settimana-corta.vercel.app/`
- **Norme sulla privacy**: `https://settimana-corta.vercel.app/privacy`

---

## 5. Questionari obbligatori ("Contenuti dell'app")

Compila queste sezioni nel menu **Monitora e migliora → Norme e programmi → Contenuti dell'app**:

| Sezione | Risposta consigliata |
|---|---|
| **Norme sulla privacy** | `https://settimana-corta.vercel.app/privacy` |
| **Accesso all'app** | **Tutte le funzionalità sono disponibili senza accesso speciale** (nessun account richiesto) |
| **Annunci** | **No, la mia app non contiene annunci** |
| **Classificazione dei contenuti (IARC)** | Categoria: *Utilità, produttività, comunicazione o altro*. Rispondi **No** a tutte le domande su violenza, linguaggio, sessualità, gioco d'azzardo, acquisti, chat/contenuti utenti e posizione. Risultato atteso: **PEGI 3 / Tutti**. |
| **Pubblico target** | Seleziona **18 anni e oltre** (oppure **13–15, 16–17, 18+**). *Evita di includere fasce sotto i 13 anni* perché è uno strumento per ferie lavorative e questo evita le verifiche aggiuntive della policy Famiglie. |
| **App di notizie** | **No** |
| **App governative** | **No** |
| **Funzionalità finanziarie** | **La mia app non fornisce funzionalità finanziarie** |
| **Salute** | **La mia app non dispone di funzionalità relative alla salute** |
| **ID pubblicità** | **No** (l'app non utilizza alcun Advertising ID) |

### Sicurezza dei dati (*Data Safety*) — allineata a `/privacy`
Compila il modulo **Sicurezza dei dati** esattamente così per essere coerente con Umami Cloud e `localStorage`:

1. **La tua app raccoglie o condivide uno dei tipi di dati utente richiesti?** → **Sì**
2. **Tutti i dati utente raccolti dalla tua app sono crittografati in transito?** → **Sì** *(tutto avviene via HTTPS)*
3. **Fornisci agli utenti un metodo per richiedere l'eliminazione dei dati?** → **No** *(non esistono account né dati personali identificabili; i dati locali si cancellano dal dispositivo)*
4. **Tipi di dati**: seleziona **SOLO** `Attività nell'app → Interazioni con le app` (*App interactions*). Lascia **deselezionati** tutti gli altri tipi (Posizione, Dati personali, Finanziari, Foto, Contatti, ID dispositivo/altri ID).
5. Nella schermata di dettaglio di **Interazioni con le app**:
   - **Raccolti**: **Sì** *(Condivisi: No)*
   - **Elaborati in modo temporaneo**: **No**
   - **Raccolta obbligatoria o facoltativa**: **Raccolta obbligatoria** *(statistiche aggregate anonime)*
   - **Finalità**: **Analisi** (*Analytics*)

---

## 6. Passaggio FONDAMENTALE dopo il caricamento del `.aab` (barra del browser)

Appena carichi il file `.aab` nella prima release (Test interno o Test chiuso), Google Play attiverà **Play App Signing** e genererà un **nuovo certificato SHA-256** diverso da quello di upload:

1. In Play Console vai su **Testa e rilascia → Configurazione → Integrità dell'app** (*App Integrity*).
2. Apri la scheda **Firma dell'app di Google Play** (*Play App Signing*).
3. Copia il valore **Impronta digitale del certificato SHA-256** sotto *Certificato della chiave di firma dell'app*.
4. Incollami quello SHA-256 in chat: lo aggiungo subito in `.well-known/assetlinks.json` e faccio `commit & push` su `main`.
5. Senza questo passaggio, l'app scaricata dal Play Store mostrerebbe la barra dell'URL di Chrome in alto; con questo passaggio si apre a schermo intero come un'app nativa!

---

## 7. Nota sul rilascio (account sviluppatore personali)

- Se il tuo è un **account personale** creato dopo novembre 2023, Google Play richiede un **Test chiuso** con almeno **12 tester** che accettano l'invito e tengono l'app per **14 giorni consecutivi** prima di sbloccare il pulsante *Richiedi accesso alla produzione*.
- Puoi iniziare caricando il `.aab` subito in **Test interno** (immediato, per provarlo sul tuo telefono) e poi promuoverlo in **Test chiuso**.
