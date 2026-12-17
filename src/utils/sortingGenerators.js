// Generatore deterministico di step per la visualizzazione degli algoritmi di ordinamento.
// Ogni step ha la forma:
// { array, comparing, swapping, pivot, sorted, comparisons, swaps, description }

function clone(arr) {
  return arr.slice();
}

function baseStep(state, overrides = {}) {
  return {
    array: clone(state.array),
    comparing: [],
    swapping: [],
    pivot: null,
    sorted: Array.from(state.sortedSet),
    comparisons: state.comparisons,
    swaps: state.swaps,
    description: '',
    ...overrides,
  };
}

function pushStep(steps, state, overrides) {
  steps.push(baseStep(state, overrides));
}

function markAllSorted(state) {
  state.sortedSet = new Set(state.array.map((_, i) => i));
}

function sortedRange(start, end) {
  const out = [];
  for (let i = start; i <= end; i++) out.push(i);
  return out;
}

// ---------- Bubble Sort ----------
function bubbleSortSteps(input) {
  const state = { array: clone(input), comparisons: 0, swaps: 0, sortedSet: new Set() };
  const steps = [];
  const n = state.array.length;
  pushStep(steps, state, { description: 'Array iniziale. Iniziamo il Bubble Sort.' });

  for (let i = 0; i < n; i++) {
    let swapped = false;
    for (let j = 0; j < n - i - 1; j++) {
      state.comparisons++;
      pushStep(steps, state, {
        comparing: [j, j + 1],
        description: `Confronto ${state.array[j]} e ${state.array[j + 1]}.`,
      });
      if (state.array[j] > state.array[j + 1]) {
        const a = state.array[j];
        const b = state.array[j + 1];
        [state.array[j], state.array[j + 1]] = [state.array[j + 1], state.array[j]];
        state.swaps++;
        swapped = true;
        pushStep(steps, state, {
          swapping: [j, j + 1],
          description: `${a} > ${b}: scambio le due posizioni.`,
        });
      }
    }
    state.sortedSet.add(n - i - 1);
    pushStep(steps, state, {
      sorted: Array.from(state.sortedSet),
      description: `Fine passata ${i + 1}: l'elemento in posizione ${n - i - 1} è al posto giusto.`,
    });
    if (!swapped) {
      for (let k = 0; k < n - i - 1; k++) state.sortedSet.add(k);
      pushStep(steps, state, {
        sorted: Array.from(state.sortedSet),
        description: 'Nessuno scambio in questa passata: l\'array è già ordinato.',
      });
      break;
    }
  }
  markAllSorted(state);
  pushStep(steps, state, { description: 'Ordinamento completato.' });
  return steps;
}

// ---------- Selection Sort ----------
function selectionSortSteps(input) {
  const state = { array: clone(input), comparisons: 0, swaps: 0, sortedSet: new Set() };
  const steps = [];
  const n = state.array.length;
  pushStep(steps, state, { description: 'Array iniziale. Iniziamo il Selection Sort.' });

  for (let i = 0; i < n; i++) {
    let minIdx = i;
    pushStep(steps, state, {
      pivot: minIdx,
      description: `Cerco il minimo nella parte non ordinata (da indice ${i} a ${n - 1}). Minimo attuale: ${state.array[minIdx]}.`,
    });
    for (let j = i + 1; j < n; j++) {
      state.comparisons++;
      pushStep(steps, state, {
        comparing: [minIdx, j],
        pivot: minIdx,
        description: `Confronto il minimo attuale (${state.array[minIdx]}) con ${state.array[j]}.`,
      });
      if (state.array[j] < state.array[minIdx]) {
        minIdx = j;
        pushStep(steps, state, {
          pivot: minIdx,
          description: `Nuovo minimo trovato: ${state.array[minIdx]} (indice ${minIdx}).`,
        });
      }
    }
    if (minIdx !== i) {
      const a = state.array[i];
      const b = state.array[minIdx];
      [state.array[i], state.array[minIdx]] = [state.array[minIdx], state.array[i]];
      state.swaps++;
      pushStep(steps, state, {
        swapping: [i, minIdx],
        description: `Scambio ${a} (pos ${i}) con il minimo ${b} (pos ${minIdx}).`,
      });
    } else {
      pushStep(steps, state, {
        pivot: i,
        description: `L'elemento in posizione ${i} è già il minimo: nessuno scambio.`,
      });
    }
    state.sortedSet.add(i);
    pushStep(steps, state, {
      sorted: Array.from(state.sortedSet),
      description: `Posizione ${i} fissata: ${state.array[i]} è al posto giusto.`,
    });
  }
  markAllSorted(state);
  pushStep(steps, state, { description: 'Ordinamento completato.' });
  return steps;
}

// ---------- Insertion Sort ----------
function insertionSortSteps(input) {
  const state = { array: clone(input), comparisons: 0, swaps: 0, sortedSet: new Set([0]) };
  const steps = [];
  const n = state.array.length;
  pushStep(steps, state, {
    sorted: [0],
    description: 'Array iniziale. Il primo elemento è considerato già ordinato.',
  });

  for (let i = 1; i < n; i++) {
    const key = state.array[i];
    let j = i - 1;
    pushStep(steps, state, {
      pivot: i,
      sorted: sortedRange(0, i - 1),
      description: `Prendo la chiave ${key} (indice ${i}) e la inserisco nella parte ordinata.`,
    });
    while (j >= 0) {
      state.comparisons++;
      pushStep(steps, state, {
        comparing: [j, j + 1],
        pivot: j + 1,
        sorted: sortedRange(0, i).filter((idx) => idx !== j + 1),
        description: `Confronto ${state.array[j]} con la chiave ${key}.`,
      });
      if (state.array[j] > key) {
        state.array[j + 1] = state.array[j];
        state.swaps++;
        pushStep(steps, state, {
          swapping: [j, j + 1],
          pivot: j,
          description: `${state.array[j]} > ${key}: sposto ${state.array[j]} a destra.`,
        });
        j--;
      } else {
        break;
      }
    }
    state.array[j + 1] = key;
    // count the final placement as a write when it moved
    pushStep(steps, state, {
      swapping: [j + 1],
      sorted: sortedRange(0, i),
      description: `Inserisco la chiave ${key} nella posizione ${j + 1}.`,
    });
  }
  markAllSorted(state);
  pushStep(steps, state, { description: 'Ordinamento completato.' });
  return steps;
}
// ---------- Merge Sort (visualizzato come scritture sull'array) ----------
function mergeSortSteps(input) {
  const state = { array: clone(input), comparisons: 0, swaps: 0, sortedSet: new Set() };
  const steps = [];
  pushStep(steps, state, { description: 'Array iniziale. Iniziamo il Merge Sort (divide et impera).' });

  function merge(l, m, r) {
    const left = state.array.slice(l, m + 1);
    const right = state.array.slice(m + 1, r + 1);
    let i = 0, j = 0, k = l;
    while (i < left.length && j < right.length) {
      state.comparisons++;
      pushStep(steps, state, {
        comparing: [l + i, m + 1 + j],
        description: "Confronto " + left[i] + " (sinistra) con " + right[j] + " (destra).",
      });
      if (left[i] <= right[j]) {
        state.array[k] = left[i];
        state.swaps++;
        pushStep(steps, state, { swapping: [k], description: "Scrivo " + left[i] + " in posizione " + k + "." });
        i++;
      } else {
        state.array[k] = right[j];
        state.swaps++;
        pushStep(steps, state, { swapping: [k], description: "Scrivo " + right[j] + " in posizione " + k + "." });
        j++;
      }
      k++;
    }
    while (i < left.length) {
      state.array[k] = left[i];
      state.swaps++;
      pushStep(steps, state, { swapping: [k], description: "Copio il restante " + left[i] + " in posizione " + k + "." });
      i++; k++;
    }
    while (j < right.length) {
      state.array[k] = right[j];
      state.swaps++;
      pushStep(steps, state, { swapping: [k], description: "Copio il restante " + right[j] + " in posizione " + k + "." });
      j++; k++;
    }
    // if this merge completed the whole array, mark sorted
    if (l === 0 && r === state.array.length - 1) {
      markAllSorted(state);
      pushStep(steps, state, { sorted: Array.from(state.sortedSet), description: "Fusione finale completata: array ordinato." });
    } else {
      pushStep(steps, state, { description: "Sottoarray [" + l + "..." + r + "] fuso e ordinato." });
    }
  }

  function mergeSort(l, r) {
    if (l >= r) return;
    const m = Math.floor((l + r) / 2);
    pushStep(steps, state, { pivot: m, description: "Divido l'intervallo [" + l + "..." + r + "] a metà (indice " + m + ")." });
    mergeSort(l, m);
    mergeSort(m + 1, r);
    merge(l, m, r);
  }

  mergeSort(0, state.array.length - 1);
  markAllSorted(state);
  pushStep(steps, state, { description: 'Ordinamento completato.' });
  return steps;
}

// ---------- Quick Sort ----------
function quickSortSteps(input) {
  const state = { array: clone(input), comparisons: 0, swaps: 0, sortedSet: new Set() };
  const steps = [];
  pushStep(steps, state, { description: 'Array iniziale. Iniziamo il Quick Sort.' });

  function partition(low, high) {
    const pivotVal = state.array[high];
    pushStep(steps, state, { pivot: high, description: "Scelgo come pivot " + pivotVal + " (indice " + high + ")." });
    let i = low - 1;
    for (let j = low; j < high; j++) {
      state.comparisons++;
      pushStep(steps, state, {
        comparing: [j, high],
        pivot: high,
        description: "Confronto " + state.array[j] + " con il pivot " + pivotVal + ".",
      });
      if (state.array[j] <= pivotVal) {
        i++;
        if (i !== j) {
          const a = state.array[i], b = state.array[j];
          [state.array[i], state.array[j]] = [state.array[j], state.array[i]];
          state.swaps++;
          pushStep(steps, state, {
            swapping: [i, j],
            pivot: high,
            description: a + " <= " + pivotVal + ": scambio " + a + " con " + b + ".",
          });
        } else {
          pushStep(steps, state, { pivot: high, description: state.array[i] + " <= " + pivotVal + ": è già nella parte sinistra." });
        }
      }
    }
    const pivotPos = i + 1;
    if (pivotPos !== high) {
      const a = state.array[pivotPos], b = state.array[high];
      [state.array[pivotPos], state.array[high]] = [state.array[high], state.array[pivotPos]];
      state.swaps++;
      pushStep(steps, state, {
        swapping: [pivotPos, high],
        pivot: pivotPos,
        description: "Metto il pivot " + b + " nella sua posizione corretta (" + pivotPos + ").",
      });
    }
    state.sortedSet.add(pivotPos);
    pushStep(steps, state, {
      sorted: Array.from(state.sortedSet),
      pivot: pivotPos,
      description: "Il pivot " + state.array[pivotPos] + " è ora al posto giusto (indice " + pivotPos + ").",
    });
    return pivotPos;
  }

  function qs(low, high) {
    if (low < high) {
      const p = partition(low, high);
      qs(low, p - 1);
      qs(p + 1, high);
    } else if (low === high && !state.sortedSet.has(low)) {
      state.sortedSet.add(low);
      pushStep(steps, state, { sorted: Array.from(state.sortedSet), description: "L'elemento " + state.array[low] + " (indice " + low + ") è già al posto giusto." });
    }
  }

  if (state.array.length > 0) qs(0, state.array.length - 1);
  markAllSorted(state);
  pushStep(steps, state, { description: 'Ordinamento completato.' });
  return steps;
}
// ---------- Heap Sort ----------
function heapSortSteps(input) {
  const state = { array: clone(input), comparisons: 0, swaps: 0, sortedSet: new Set() };
  const steps = [];
  const n = state.array.length;
  pushStep(steps, state, { description: 'Array iniziale. Costruisco un max-heap.' });

  function heapify(size, i) {
    let largest = i;
    const left = 2 * i + 1;
    const right = 2 * i + 2;
    if (left < size) {
      state.comparisons++;
      pushStep(steps, state, { comparing: [left, largest], description: "Confronto figlio sinistro " + state.array[left] + " con " + state.array[largest] + "." });
      if (state.array[left] > state.array[largest]) largest = left;
    }
    if (right < size) {
      state.comparisons++;
      pushStep(steps, state, { comparing: [right, largest], description: "Confronto figlio destro " + state.array[right] + " con " + state.array[largest] + "." });
      if (state.array[right] > state.array[largest]) largest = right;
    }
    if (largest !== i) {
      const a = state.array[i], b = state.array[largest];
      [state.array[i], state.array[largest]] = [state.array[largest], state.array[i]];
      state.swaps++;
      pushStep(steps, state, { swapping: [i, largest], description: "Ripristino heap: scambio " + a + " con " + b + "." });
      heapify(size, largest);
    }
  }

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) heapify(n, i);
  pushStep(steps, state, { description: 'Max-heap costruito. Ora estraggo il massimo ripetutamente.' });

  for (let i = n - 1; i > 0; i--) {
    const max = state.array[0];
    [state.array[0], state.array[i]] = [state.array[i], state.array[0]];
    state.swaps++;
    pushStep(steps, state, { swapping: [0, i], description: "Estraggo il massimo " + max + " e lo metto in posizione " + i + "." });
    state.sortedSet.add(i);
    pushStep(steps, state, { sorted: Array.from(state.sortedSet), description: "Posizione " + i + " è definitiva." });
    heapify(i, 0);
  }
  markAllSorted(state);
  pushStep(steps, state, { description: 'Ordinamento completato.' });
  return steps;
}

// ---------- Shell Sort ----------
function shellSortSteps(input) {
  const state = { array: clone(input), comparisons: 0, swaps: 0, sortedSet: new Set() };
  const steps = [];
  const n = state.array.length;
  pushStep(steps, state, { description: 'Array iniziale. Iniziamo lo Shell Sort.' });

  for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
    pushStep(steps, state, { description: "Nuovo gap = " + gap + ". Confronto elementi distanti " + gap + " posizioni." });
    for (let i = gap; i < n; i++) {
      const temp = state.array[i];
      let j = i;
      pushStep(steps, state, { pivot: i, description: "Considero l'elemento " + temp + " (indice " + i + ") con gap " + gap + "." });
      while (j >= gap) {
        state.comparisons++;
        pushStep(steps, state, { comparing: [j - gap, j], pivot: j, description: "Confronto " + state.array[j - gap] + " con " + temp + " (gap " + gap + ")." });
        if (state.array[j - gap] > temp) {
          state.array[j] = state.array[j - gap];
          state.swaps++;
          pushStep(steps, state, { swapping: [j, j - gap], description: "Sposto " + state.array[j - gap] + " a destra di " + gap + " posizioni." });
          j -= gap;
        } else {
          break;
        }
      }
      state.array[j] = temp;
      pushStep(steps, state, { swapping: [j], description: "Inserisco " + temp + " nella posizione " + j + "." });
    }
  }
  markAllSorted(state);
  pushStep(steps, state, { description: 'Ordinamento completato.' });
  return steps;
}

// ---------- Cocktail Shaker Sort ----------
function cocktailSortSteps(input) {
  const state = { array: clone(input), comparisons: 0, swaps: 0, sortedSet: new Set() };
  const steps = [];
  let start = 0;
  let end = state.array.length - 1;
  let swapped = true;
  pushStep(steps, state, { description: 'Array iniziale. Iniziamo il Cocktail Shaker Sort (Bubble bidirezionale).' });

  while (swapped) {
    swapped = false;
    for (let i = start; i < end; i++) {
      state.comparisons++;
      pushStep(steps, state, { comparing: [i, i + 1], description: "Passata a destra: confronto " + state.array[i] + " e " + state.array[i + 1] + "." });
      if (state.array[i] > state.array[i + 1]) {
        const a = state.array[i], b = state.array[i + 1];
        [state.array[i], state.array[i + 1]] = [state.array[i + 1], state.array[i]];
        state.swaps++;
        swapped = true;
        pushStep(steps, state, { swapping: [i, i + 1], description: "Scambio " + a + " e " + b + "." });
      }
    }
    state.sortedSet.add(end);
    pushStep(steps, state, { sorted: Array.from(state.sortedSet), description: "L'elemento in posizione " + end + " è al posto giusto." });
    if (!swapped) break;
    end--;
    swapped = false;
    for (let i = end - 1; i >= start; i--) {
      state.comparisons++;
      pushStep(steps, state, { comparing: [i, i + 1], description: "Passata a sinistra: confronto " + state.array[i] + " e " + state.array[i + 1] + "." });
      if (state.array[i] > state.array[i + 1]) {
        const a = state.array[i], b = state.array[i + 1];
        [state.array[i], state.array[i + 1]] = [state.array[i + 1], state.array[i]];
        state.swaps++;
        swapped = true;
        pushStep(steps, state, { swapping: [i, i + 1], description: "Scambio " + a + " e " + b + "." });
      }
    }
    state.sortedSet.add(start);
    pushStep(steps, state, { sorted: Array.from(state.sortedSet), description: "L'elemento in posizione " + start + " è al posto giusto." });
    start++;
  }
  markAllSorted(state);
  pushStep(steps, state, { description: 'Ordinamento completato.' });
  return steps;
}
// ---------- Comb Sort ----------
function combSortSteps(input) {
  const state = { array: clone(input), comparisons: 0, swaps: 0, sortedSet: new Set() };
  const steps = [];
  const n = state.array.length;
  let gap = n;
  const shrink = 1.3;
  let sorted = false;
  pushStep(steps, state, { description: 'Array iniziale. Iniziamo il Comb Sort (gap decrescente).' });

  while (!sorted) {
    gap = Math.floor(gap / shrink);
    if (gap <= 1) { gap = 1; sorted = true; }
    pushStep(steps, state, { description: "Gap attuale: " + gap + "." + (gap === 1 ? " Ultima passata stile Bubble Sort." : "") });
    for (let i = 0; i + gap < n; i++) {
      state.comparisons++;
      pushStep(steps, state, { comparing: [i, i + gap], description: "Confronto " + state.array[i] + " (i=" + i + ") con " + state.array[i + gap] + " (i+" + gap + ")." });
      if (state.array[i] > state.array[i + gap]) {
        const a = state.array[i], b = state.array[i + gap];
        [state.array[i], state.array[i + gap]] = [state.array[i + gap], state.array[i]];
        state.swaps++;
        sorted = false;
        pushStep(steps, state, { swapping: [i, i + gap], description: "Scambio " + a + " e " + b + " (gap " + gap + ")." });
      }
    }
  }
  markAllSorted(state);
  pushStep(steps, state, { description: 'Ordinamento completato.' });
  return steps;
}

// ---------- Gnome Sort ----------
function gnomeSortSteps(input) {
  const state = { array: clone(input), comparisons: 0, swaps: 0, sortedSet: new Set() };
  const steps = [];
  const n = state.array.length;
  let i = 0;
  pushStep(steps, state, { description: 'Array iniziale. Iniziamo il Gnome Sort (avanti/indietro).' });

  while (i < n) {
    if (i === 0) {
      i++;
      continue;
    }
    state.comparisons++;
    pushStep(steps, state, { comparing: [i - 1, i], description: "Confronto " + state.array[i - 1] + " e " + state.array[i] + "." });
    if (state.array[i] >= state.array[i - 1]) {
      pushStep(steps, state, { description: "Ordine corretto: lo gnomo avanza (i=" + (i + 1) + ")." });
      i++;
    } else {
      const a = state.array[i - 1], b = state.array[i];
      [state.array[i], state.array[i - 1]] = [state.array[i - 1], state.array[i]];
      state.swaps++;
      pushStep(steps, state, { swapping: [i - 1, i], description: "Fuori ordine: scambio " + a + " e " + b + ", lo gnomo torna indietro." });
      i--;
    }
  }
  markAllSorted(state);
  pushStep(steps, state, { description: 'Ordinamento completato.' });
  return steps;
}

// ---------- Cycle Sort ----------
function cycleSortSteps(input) {
  const state = { array: clone(input), comparisons: 0, swaps: 0, sortedSet: new Set() };
  const steps = [];
  const n = state.array.length;
  pushStep(steps, state, { description: 'Array iniziale. Iniziamo il Cycle Sort (minimizza le scritture).' });

  for (let cycleStart = 0; cycleStart <= n - 2; cycleStart++) {
    let item = state.array[cycleStart];
    let pos = cycleStart;
    pushStep(steps, state, { pivot: cycleStart, description: "Ciclo dal indice " + cycleStart + ". Elemento corrente: " + item + "." });
    for (let i = cycleStart + 1; i < n; i++) {
      state.comparisons++;
      pushStep(steps, state, { comparing: [cycleStart, i], pivot: cycleStart, description: "Conto quanti elementi sono minori di " + item + ": confronto con " + state.array[i] + "." });
      if (state.array[i] < item) pos++;
    }
    if (pos === cycleStart) {
      state.sortedSet.add(cycleStart);
      pushStep(steps, state, { sorted: Array.from(state.sortedSet), description: item + " è già nella posizione corretta." });
      continue;
    }
    while (item === state.array[pos]) pos++;
    const temp = state.array[pos];
    state.array[pos] = item;
    state.swaps++;
    pushStep(steps, state, { swapping: [pos], pivot: cycleStart, description: "Posiziono " + item + " in posizione corretta " + pos + " (scambiato con " + temp + ")." });
    item = temp;

    while (pos !== cycleStart) {
      pos = cycleStart;
      for (let i = cycleStart + 1; i < n; i++) {
        state.comparisons++;
        pushStep(steps, state, { comparing: [i, pos], pivot: cycleStart, description: "Ricalcolo posizione corretta per " + item + " confrontando con " + state.array[i] + "." });
        if (state.array[i] < item) pos++;
      }
      while (item === state.array[pos]) pos++;
      const temp2 = state.array[pos];
      state.array[pos] = item;
      state.swaps++;
      pushStep(steps, state, { swapping: [pos], pivot: cycleStart, description: "Posiziono " + item + " in posizione " + pos + "." });
      item = temp2;
    }
    // mark prefix as placed in a loose sense
    for (let k = 0; k <= cycleStart; k++) state.sortedSet.add(k);
    pushStep(steps, state, { sorted: Array.from(state.sortedSet), description: "Ciclo completato per l'indice " + cycleStart + "." });
  }
  markAllSorted(state);
  pushStep(steps, state, { description: 'Ordinamento completato.' });
  return steps;
}

// ---------- Radix Sort (LSD) ----------
function radixSortSteps(input) {
  const state = { array: clone(input), comparisons: 0, swaps: 0, sortedSet: new Set() };
  const steps = [];
  const n = state.array.length;
  if (n === 0) return [baseStep(state, { description: 'Array vuoto.' })];
  const maxVal = Math.max(...state.array);
  pushStep(steps, state, { description: "Array iniziale. Radix Sort LSD: ordino per cifre (max = " + maxVal + ")." });

  for (let exp = 1; Math.floor(maxVal / exp) > 0; exp *= 10) {
        const digitName = exp === 1 ? 'unità' : exp === 10 ? 'decine' : exp === 100 ? 'centinaia' : ('10^' + Math.round(Math.log10(exp)));
    pushStep(steps, state, { description: "Passata sulle cifre delle " + digitName + " (exp=" + exp + ")." });
    const output = Array(n).fill(0);
    const count = Array(10).fill(0);

    for (let i = 0; i < n; i++) {
      const digit = Math.floor(state.array[i] / exp) % 10;
      count[digit]++;
      pushStep(steps, state, { comparing: [i], description: "Leggo " + state.array[i] + ": cifra delle " + digitName + " = " + digit + "." });
    }
    for (let i = 1; i < 10; i++) count[i] += count[i - 1];

    for (let i = n - 1; i >= 0; i--) {
      const digit = Math.floor(state.array[i] / exp) % 10;
      output[count[digit] - 1] = state.array[i];
      count[digit]--;
      pushStep(steps, state, { pivot: i, description: "Posiziono " + state.array[i] + " nel bucket della cifra " + digit + " (ordinamento stabile)." });
    }

    for (let i = 0; i < n; i++) {
      state.array[i] = output[i];
      state.swaps++; // count as write
      pushStep(steps, state, { swapping: [i], description: "Scrivo " + output[i] + " in posizione " + i + " (risultato passata " + digitName + ")." });
    }
    pushStep(steps, state, { description: "Passata per " + digitName + " completata." });
  }
  markAllSorted(state);
  pushStep(steps, state, { description: 'Ordinamento completato.' });
  return steps;
}
// ---------- API pubblica ----------

export function generateArray(size, mode = 'random') {
  const n = Math.max(5, Math.min(100, size));
  let arr = [];
  if (mode === 'random') {
    for (let i = 0; i < n; i++) arr.push(Math.floor(Math.random() * 90) + 10);
  } else if (mode === 'nearly-sorted') {
    for (let i = 0; i < n; i++) arr.push(Math.round(10 + (i / Math.max(1, n - 1)) * 90));
    // a few small swaps
    const swaps = Math.max(1, Math.floor(n * 0.1));
    for (let k = 0; k < swaps; k++) {
      const i = Math.floor(Math.random() * n);
      const j = Math.min(n - 1, Math.max(0, i + (Math.random() < 0.5 ? -2 : 2)));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  } else if (mode === 'reversed') {
    for (let i = 0; i < n; i++) arr.push(Math.round(100 - (i / Math.max(1, n - 1)) * 90));
  } else if (mode === 'few-unique') {
    const values = [15, 30, 45, 60, 75, 90];
    for (let i = 0; i < n; i++) arr.push(values[Math.floor(Math.random() * values.length)]);
  } else {
    for (let i = 0; i < n; i++) arr.push(Math.floor(Math.random() * 90) + 10);
  }
  return arr;
}

export function generateSteps(algorithmId, array) {
  const input = clone(array);
  switch (algorithmId) {
    case 'bubble': return bubbleSortSteps(input);
    case 'selection': return selectionSortSteps(input);
    case 'insertion': return insertionSortSteps(input);
    case 'merge': return mergeSortSteps(input);
    case 'quick': return quickSortSteps(input);
    case 'heap': return heapSortSteps(input);
    case 'shell': return shellSortSteps(input);
    case 'cocktail': return cocktailSortSteps(input);
    case 'comb': return combSortSteps(input);
    case 'gnome': return gnomeSortSteps(input);
    case 'cycle': return cycleSortSteps(input);
    case 'radix': return radixSortSteps(input);
    default: return bubbleSortSteps(input);
  }
}

export function getAlgorithmById(list, id) {
  return list.find((a) => a.id === id) || list[0];
}
