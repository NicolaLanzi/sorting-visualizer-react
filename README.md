# Sorting Visualizer

Applicazione web didattica e interattiva per **visualizzare passo dopo passo** gli algoritmi di ordinamento più famosi.  
L'interfaccia è in italiano, con tema dark moderno e componenti pensati per rendere chiaro cosa succede a ogni confronto, scambio e scrittura.

![Anteprima dell'applicazione](docs/preview.svg)

## Cosa fa

**Sorting Visualizer** prende un array di numeri, genera una sequenza di "fotogrammi" (step) dell'algoritmo scelto e li mostra come barre verticali animate.

Per ogni step puoi vedere:
- quali elementi vengono **confrontati** (giallo)
- quali vengono **scambiati/scritti** (rosso)
- il **pivot / chiave** corrente (viola)
- gli elementi già nella **posizione finale** (verde)
- una **spiegazione testuale in italiano** di ciò che sta accadendo
- contatori in tempo reale di **confronti**, **scambi/scritture** e **step corrente / totale**

L'obiettivo è aiutare a capire *come* e *perché* un algoritmo ordina i dati, non solo a vedere il risultato finale.

## Funzionalità principali

- **12 algoritmi di ordinamento** con scheda didattica dedicata
- **Visualizzazione animata** con barre verticali e legenda colori
- **Controlli completi**: Play/Pausa, Step avanti, Step indietro, Reset, Nuovo array
- **Configurabile**: dimensione array (8-60), velocità (0.5x - 10x), distribuzione iniziale
- **Distribuzioni iniziali**: Casuale, Quasi ordinato, Ordine inverso, Pochi valori unici
- **Audio opzionale**: tono sintetizzato (Web Audio API) proporzionale al valore dell'elemento (nessun file audio esterno)
- **Sezione didattica per algoritmo**:
  - descrizione in italiano
  - complessità (migliore / medio / peggiore / spazio) e stabilità
  - "Quando usarlo" e "Quando evitarlo"
  - codice sorgente in **Python, JavaScript, Java, C++ e Pseudocodice** con pulsante copia
- **Numeri visibili sulle barre** quando l'array ha <= 30 elementi (per seguirlo meglio)
- **UI responsive** con stile pulito e tema scuro

## Algoritmi supportati

| Algoritmo | Migliore | Medio | Peggiore | Spazio | Stabile |
|---|---:|---:|---:|---:|:---:|
| Bubble Sort | O(n) | O(n²) | O(n²) | O(1) | Sì |
| Selection Sort | O(n²) | O(n²) | O(n²) | O(1) | No |
| Insertion Sort | O(n) | O(n²) | O(n²) | O(1) | Sì |
| Merge Sort | O(n log n) | O(n log n) | O(n log n) | O(n) | Sì |
| Quick Sort | O(n log n) | O(n log n) | O(n²) | O(log n) | No |
| Heap Sort | O(n log n) | O(n log n) | O(n log n) | O(1) | No |
| Shell Sort | O(n log n) | O(n^(3/2)) | O(n²) | O(1) | No |
| Cocktail Shaker Sort | O(n) | O(n²) | O(n²) | O(1) | Sì |
| Comb Sort | O(n log n) | O(n² / 2^p) | O(n²) | O(1) | No |
| Gnome Sort | O(n) | O(n²) | O(n²) | O(1) | Sì |
| Cycle Sort | O(n²) | O(n²) | O(n²) | O(1) | No |
| Radix Sort (LSD) | O(nk) | O(nk) | O(nk) | O(n + k) | Sì |

> Nota: per Radix Sort, `k` indica il numero di cifre/il range della chiave.

## Come funziona

L'app separa la **logica di ordinamento** dalla **visualizzazione**:

1. **Generazione dell'array**  
   In base a dimensione e distribuzione scelta viene creato un array di partenza (`src/utils/sortingGenerators.js`, funzione `generateArray`).

2. **Pre-calcolo degli step**  
   L'algoritmo selezionato viene eseguito su una *copia* dell'array e ogni operazione significativa produce uno "snapshot" (step) con questa struttura:
   - `array`: stato dell'array in quel momento
   - `comparing`: indici confrontati
   - `swapping`: indici scambiati/scritti
   - `pivot`: indice pivot/chiave
   - `sorted`: indici già definitivi
   - `comparisons` / `swaps`: contatori cumulativi
   - `description`: spiegazione in italiano

3. **Riproduzione**  
   `App.jsx` mantiene l'indice dello step corrente e lo avanza con un timer (velocità regolabile). I controlli Play/Pausa/Step/Reset agiscono sull'indice, rendendo la riproduzione deterministica e facilmente reversibile (anche step indietro).

4. **Rendering**  
   `VisualizerCanvas.jsx` disegna le barre in base allo step corrente. La priorità dei colori è: **scambio > pivot > confronto > ordinato > default**.

5. **Audio (opzionale)**  
   `src/utils/sound.js` genera un beep con Web Audio API: la frequenza è proporzionale al valore dell'elemento, così valori più grandi producono suoni più acuti.

Questo approccio "a step pre-calcolati" rende l'animazione fluida, permette di andare avanti/indietro in modo affidabile e mantiene l'UI reattiva.

## Controlli dell'interfaccia

- **Selettore algoritmo** (in alto): cambia l'algoritmo da visualizzare
- **Play / Pausa**: avvia o mette in pausa l'animazione
- **Step indietro / avanti**: muove di un singolo passo (utile per studiare con calma)
- **Reset**: torna allo step 0 dell'array corrente
- **Nuovo array**: genera un nuovo array con la distribuzione selezionata
- **Audio ON/OFF**: abilita/disabilita i toni
- **Dimensione array**: numero di elementi (8-60)
- **Velocità**: velocità di riproduzione (0.5x - 10x)
- **Distribuzione iniziale**: Casuale, Quasi ordinato, Ordine inverso, Pochi valori unici

## Tecnologie utilizzate

- [React](https://react.dev/) (JavaScript, senza TypeScript)
- [Vite](https://vitejs.dev/) (dev server e build)
- [Tailwind CSS v4](https://tailwindcss.com/) (stili, tramite plugin `@tailwindcss/vite`)
- [lucide-react](https://lucide.dev/) (icone)
- Web Audio API (audio sintetizzato, nessuna dipendenza esterna)

## Struttura del progetto

```text
.
├── docs/
│   └── preview.svg                 # Anteprima usata nel README
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx                    # Entry point React
    ├── index.css                   # Tailwind + stili globali (tema dark)
    ├── App.jsx                     # Stato globale e orchestrazione
    ├── components/
    │   ├── Navbar.jsx              # Header e selezione algoritmo
    │   ├── VisualizerCanvas.jsx    # Barre animate + legenda + descrizione step
    │   ├── ControlBar.jsx          # Controlli, slider, contatori
    │   └── AlgoDetails.jsx         # Scheda didattica + codice sorgente
    ├── data/
    │   └── algorithmsData.js       # Metadati e codice per ogni algoritmo
    └── utils/
        ├── sortingGenerators.js    # Generazione array e step degli algoritmi
        └── sound.js                # Audio (Web Audio API)
```

## Installazione e avvio

### Prerequisiti

- **Node.js** 18+ (consigliato 20+)
- **npm** (incluso con Node.js)

Verifica le versioni installate:

```bash
node -v
npm -v
```

### 1. Clona il repository

```bash
git clone https://github.com/NicolaLanzi/sorting-visualizer-react.git
cd sorting-visualizer-react
```

### 2. Installa le dipendenze

```bash
npm install
```

### 3. Avvia l'app in modalità sviluppo

```bash
npm run dev
```

Apri nel browser l'URL mostrato nel terminale (di solito `http://localhost:5173`).

## Build e anteprima produzione

Genera la build ottimizzata:

```bash
npm run build
```

Anteprima locale della build di produzione:

```bash
npm run preview
```

## Personalizzazione

- **Aggiungere/modificare un algoritmo**:
  1. aggiungi i metadati in `src/data/algorithmsData.js` (nome, descrizione, complessità, codice, ecc.)
  2. implementa la funzione che genera gli step in `src/utils/sortingGenerators.js`
  3. registra l'algoritmo nello `switch` di `generateSteps`
- **Cambiare colori/tema**: modifica le classi Tailwind nei componenti e gli stili base in `src/index.css`
- **Velocità/dimensioni**: regola i limiti degli slider in `src/components/ControlBar.jsx`

## Note

- I contatori mostrano **confronti** e **scambi/scritture** cumulativi dello step corrente (per algoritmi come Merge/Radix vengono conteggiate anche le scritture nell'array).
- L'audio richiede un'interazione dell'utente (policy del browser): se non si sente, premi **Audio ON** e poi **Play**.
- Il progetto è pensato a scopo didattico; le implementazioni mostrate nelle schede sono versioni leggibili, non sempre le più ottimizzate per la produzione.

## Licenza

Nessuna licenza specificata al momento. Se vuoi riutilizzare o distribuire il progetto, valuta l'aggiunta di una licenza (ad esempio MIT).