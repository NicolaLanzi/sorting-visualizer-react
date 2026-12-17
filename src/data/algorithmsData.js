export const ALGORITHMS = [
  {
    id: 'bubble',
    name: 'Bubble Sort',
    short: "Confronta coppie adiacenti e le scambia finché l'array è ordinato.",
    description:
      "Bubble Sort scorre ripetutamente l'array confrontando coppie di elementi adiacenti e scambiandoli se sono nell'ordine sbagliato. A ogni passata, l'elemento più grande \"risale\" verso la fine come una bolla. È semplice da capire e implementare, ma inefficiente su array grandi.",
    complexity: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)', space: 'O(1)', stable: 'Sì' },
    whenToUse: [
      'Per scopi didattici: è il più facile da visualizzare e capire.',
      'Array molto piccoli o quasi ordinati (la variante con flag termina presto).',
      'Quando serve un algoritmo in-place con codice minimale.',
    ],
    whenToAvoid: [
      'Su array medi o grandi: le prestazioni degradano rapidamente.',
      'Quando il numero di confronti/scambi è critico.',
      'In produzione: esistono alternative migliori in quasi ogni scenario.',
    ],
    code: {
      python: `def bubble_sort(arr):
    n = len(arr)
    for i in range(n):
        swapped = False
        for j in range(0, n - i - 1):
            # Confronta elementi adiacenti
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                swapped = True
        # Se non ci sono stati scambi, l'array è ordinato
        if not swapped:
            break
    return arr`,
      javascript: `function bubbleSort(arr) {
  const n = arr.length;
  for (let i = 0; i < n; i++) {
    let swapped = false;
    for (let j = 0; j < n - i - 1; j++) {
      // Confronta elementi adiacenti
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swapped = true;
      }
    }
    // Se non ci sono stati scambi, l'array è ordinato
    if (!swapped) break;
  }
  return arr;
}`,
      java: `public static void bubbleSort(int[] arr) {
    int n = arr.length;
    for (int i = 0; i < n; i++) {
        boolean swapped = false;
        for (int j = 0; j < n - i - 1; j++) {
            // Confronta elementi adiacenti
            if (arr[j] > arr[j + 1]) {
                int temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
                swapped = true;
            }
        }
        // Se non ci sono stati scambi, l'array è ordinato
        if (!swapped) break;
    }
}`,
      cpp: `void bubbleSort(std::vector<int>& arr) {
    int n = arr.size();
    for (int i = 0; i < n; i++) {
        bool swapped = false;
        for (int j = 0; j < n - i - 1; j++) {
            // Confronta elementi adiacenti
            if (arr[j] > arr[j + 1]) {
                std::swap(arr[j], arr[j + 1]);
                swapped = true;
            }
        }
        // Se non ci sono stati scambi, l'array è ordinato
        if (!swapped) break;
    }
}`,
      pseudocode: `FUNZIONE BubbleSort(array)
  n ← lunghezza(array)
  PER i DA 0 A n-1
    scambiato ← FALSO
    PER j DA 0 A n - i - 2
      SE array[j] > array[j+1] ALLORA
        scambia array[j] e array[j+1]
        scambiato ← VERO
      FINE SE
    FINE PER
    SE scambiato = FALSO ALLORA
      ESCI (array già ordinato)
    FINE SE
  FINE PER
FINE FUNZIONE`,
    },
  },
  {
    id: 'selection',
    name: 'Selection Sort',
    short: 'Trova il minimo nella parte non ordinata e lo mette al posto giusto.',
    description:
      "Selection Sort divide l'array in una parte ordinata (a sinistra) e una non ordinata (a destra). A ogni passata cerca il valore minimo nella parte non ordinata e lo scambia con il primo elemento non ordinato. È semplice e fa pochi scambi, ma effettua sempre O(n²) confronti.",
    complexity: { best: 'O(n²)', average: 'O(n²)', worst: 'O(n²)', space: 'O(1)', stable: 'No' },
    whenToUse: [
      'Quando il numero di scritture/scambi in memoria è molto costoso (fa al massimo n scambi).',
      'Array piccoli e semplicità di implementazione.',
      'Quando la memoria è estremamente limitata (in-place).',
    ],
    whenToAvoid: [
      "Quando i dati sono quasi ordinati: non sfrutta l'ordine esistente.",
      'Su array grandi: O(n²) confronti sono troppi.',
      "Quando è richiesta la stabilità (l'ordine relativo degli uguali).",
    ],
    code: {
      python: `def selection_sort(arr):
    n = len(arr)
    for i in range(n):
        min_idx = i
        # Cerca il minimo nella parte non ordinata
        for j in range(i + 1, n):
            if arr[j] < arr[min_idx]:
                min_idx = j
        # Scambia il minimo trovato con il primo elemento
        arr[i], arr[min_idx] = arr[min_idx], arr[i]
    return arr`,
      javascript: `function selectionSort(arr) {
  const n = arr.length;
  for (let i = 0; i < n; i++) {
    let minIdx = i;
    // Cerca il minimo nella parte non ordinata
    for (let j = i + 1; j < n; j++) {
      if (arr[j] < arr[minIdx]) {
        minIdx = j;
      }
    }
    // Scambia il minimo trovato con il primo elemento
    [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
  }
  return arr;
}`,
      java: `public static void selectionSort(int[] arr) {
    int n = arr.length;
    for (int i = 0; i < n; i++) {
        int minIdx = i;
        // Cerca il minimo nella parte non ordinata
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIdx]) {
                minIdx = j;
            }
        }
        // Scambia il minimo trovato con il primo elemento
        int temp = arr[minIdx];
        arr[minIdx] = arr[i];
        arr[i] = temp;
    }
}`,
      cpp: `void selectionSort(std::vector<int>& arr) {
    int n = arr.size();
    for (int i = 0; i < n; i++) {
        int minIdx = i;
        // Cerca il minimo nella parte non ordinata
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIdx]) {
                minIdx = j;
            }
        }
        // Scambia il minimo trovato con il primo elemento
        std::swap(arr[i], arr[minIdx]);
    }
}`,
      pseudocode: `FUNZIONE SelectionSort(array)
  n ← lunghezza(array)
  PER i DA 0 A n-1
    minIdx ← i
    PER j DA i+1 A n-1
      SE array[j] < array[minIdx] ALLORA
        minIdx ← j
      FINE SE
    FINE PER
    scambia array[i] e array[minIdx]
  FINE PER
FINE FUNZIONE`,
    },
  },
  {
    id: 'insertion',
    name: 'Insertion Sort',
    short: 'Inserisce ogni elemento nella posizione corretta nella parte già ordinata.',
    description:
      "Insertion Sort costruisce l'array ordinato un elemento alla volta: prende l'elemento corrente e lo \"inserisce\" nella posizione giusta tra gli elementi già ordinati a sinistra, spostandoli verso destra. È molto efficiente su array piccoli o quasi ordinati.",
    complexity: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)', space: 'O(1)', stable: 'Sì' },
    whenToUse: [
      'Array piccoli o quasi ordinati (è spesso il più veloce in questi casi).',
      'Come routine di base per algoritmi ibridi (es. TimSort, IntroSort).',
      'Quando i dati arrivano in streaming e vanno ordinati man mano (online).',
    ],
    whenToAvoid: [
      'Array grandi e disordinati: troppi spostamenti.',
      'Quando servono prestazioni garantite O(n log n).',
    ],
    code: {
      python: `def insertion_sort(arr):
    for i in range(1, len(arr)):
        key = arr[i]
        j = i - 1
        # Sposta gli elementi maggiori di key verso destra
        while j >= 0 and arr[j] > key:
            arr[j + 1] = arr[j]
            j -= 1
        # Inserisce key nella posizione corretta
        arr[j + 1] = key
    return arr`,
      javascript: `function insertionSort(arr) {
  for (let i = 1; i < arr.length; i++) {
    const key = arr[i];
    let j = i - 1;
    // Sposta gli elementi maggiori di key verso destra
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }
    // Inserisce key nella posizione corretta
    arr[j + 1] = key;
  }
  return arr;
}`,
      java: `public static void insertionSort(int[] arr) {
    for (int i = 1; i < arr.length; i++) {
        int key = arr[i];
        int j = i - 1;
        // Sposta gli elementi maggiori di key verso destra
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        // Inserisce key nella posizione corretta
        arr[j + 1] = key;
    }
}`,
      cpp: `void insertionSort(std::vector<int>& arr) {
    for (int i = 1; i < arr.size(); i++) {
        int key = arr[i];
        int j = i - 1;
        // Sposta gli elementi maggiori di key verso destra
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        // Inserisce key nella posizione corretta
        arr[j + 1] = key;
    }
}`,
      pseudocode: `FUNZIONE InsertionSort(array)
  PER i DA 1 A lunghezza(array)-1
    chiave ← array[i]
    j ← i - 1
    MENTRE j >= 0 E array[j] > chiave
      array[j+1] ← array[j]
      j ← j - 1
    FINE MENTRE
    array[j+1] ← chiave
  FINE PER
FINE FUNZIONE`,
    },
  },
  {
    id: 'merge',
    name: 'Merge Sort',
    short: "Divide l'array a metà, ordina le metà e le fonde (merge).",
    description:
      "Merge Sort è un algoritmo \"divide et impera\": divide ricorsivamente l'array in due metà fino a ottenere singoli elementi, poi li fonde (merge) in modo ordinato. Garantisce sempre O(n log n) ed è stabile, ma richiede memoria extra per l'array di supporto.",
    complexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)', space: 'O(n)', stable: 'Sì' },
    whenToUse: [
      'Quando serve una complessità garantita O(n log n) in ogni caso.',
      'Per ordinare liste collegate (funziona bene senza accesso casuale).',
      'Quando la stabilità è importante (es. ordinamenti multipli per chiave).',
    ],
    whenToAvoid: [
      'Quando la memoria è limitata: richiede O(n) spazio extra.',
      "Per array piccoli: l'overhead della ricorsione non conviene.",
      'Quando si vuole ordinare in-place senza memoria aggiuntiva.',
    ],
    code: {
      python: `def merge_sort(arr):
    if len(arr) <= 1:
        return arr
    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    return merge(left, right)

def merge(left, right):
    result = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            result.append(left[i]); i += 1
        else:
            result.append(right[j]); j += 1
    result.extend(left[i:])
    result.extend(right[j:])
    return result`,
      javascript: `function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));
  return merge(left, right);
}

function merge(left, right) {
  const result = [];
  let i = 0, j = 0;
  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) result.push(left[i++]);
    else result.push(right[j++]);
  }
  return result.concat(left.slice(i)).concat(right.slice(j));
}`,
      java: `public static void mergeSort(int[] arr, int l, int r) {
    if (l >= r) return;
    int m = l + (r - l) / 2;
    mergeSort(arr, l, m);
    mergeSort(arr, m + 1, r);
    merge(arr, l, m, r);
}

private static void merge(int[] arr, int l, int m, int r) {
    int[] left = Arrays.copyOfRange(arr, l, m + 1);
    int[] right = Arrays.copyOfRange(arr, m + 1, r + 1);
    int i = 0, j = 0, k = l;
    while (i < left.length && j < right.length) {
        if (left[i] <= right[j]) arr[k++] = left[i++];
        else arr[k++] = right[j++];
    }
    while (i < left.length) arr[k++] = left[i++];
    while (j < right.length) arr[k++] = right[j++];
}`,
      cpp: `void merge(std::vector<int>& arr, int l, int m, int r) {
    std::vector<int> left(arr.begin() + l, arr.begin() + m + 1);
    std::vector<int> right(arr.begin() + m + 1, arr.begin() + r + 1);
    int i = 0, j = 0, k = l;
    while (i < left.size() && j < right.size()) {
        if (left[i] <= right[j]) arr[k++] = left[i++];
        else arr[k++] = right[j++];
    }
    while (i < left.size()) arr[k++] = left[i++];
    while (j < right.size()) arr[k++] = right[j++];
}
void mergeSort(std::vector<int>& arr, int l, int r) {
    if (l >= r) return;
    int m = l + (r - l) / 2;
    mergeSort(arr, l, m);
    mergeSort(arr, m + 1, r);
    merge(arr, l, m, r);
}`,
      pseudocode: `FUNZIONE MergeSort(array)
  SE lunghezza(array) <= 1 ALLORA RITORNA array
  metà ← lunghezza(array) / 2
  sinistra ← MergeSort(array[0 : metà])
  destra ← MergeSort(array[metà : fine])
  RITORNA Merge(sinistra, destra)
FINE FUNZIONE

FUNZIONE Merge(sinistra, destra)
  risultato ← lista vuota
  MENTRE sinistra e destra non vuote
    SE sinistra[0] <= destra[0] ALLORA estrai da sinistra
    ALTRIMENTI estrai da destra
  FINE MENTRE
  aggiungi elementi rimanenti
  RITORNA risultato
FINE FUNZIONE`,
    },
  },
  {
    id: 'quick',
    name: 'Quick Sort',
    short: 'Sceglie un pivot e partiziona gli elementi minori a sinistra e maggiori a destra.',
    description:
      "Quick Sort è un algoritmo \"divide et impera\" che sceglie un elemento come pivot, partiziona l'array in elementi minori e maggiori del pivot, poi ordina ricorsivamente le due parti. È molto veloce in pratica e in-place, ma il caso peggiore è O(n²) (pivot scelto male).",
    complexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n²)', space: 'O(log n)', stable: 'No' },
    whenToUse: [
      'Uso generale: spesso il più veloce in pratica per array in memoria.',
      'Quando la memoria extra deve essere minima (in-place).',
      'Array grandi con dati distribuiti in modo casuale.',
    ],
    whenToAvoid: [
      'Quando serve garanzia di O(n log n) nel caso peggiore (preferire Heap/Merge).',
      'Dati già ordinati con pivot naive (può degradare a O(n²)).',
      'Quando la stabilità è richiesta.',
    ],
    code: {
      python: `def quick_sort(arr, low=0, high=None):
    if high is None:
        high = len(arr) - 1
    if low < high:
        p = partition(arr, low, high)
        quick_sort(arr, low, p - 1)
        quick_sort(arr, p + 1, high)

def partition(arr, low, high):
    pivot = arr[high]
    i = low - 1
    for j in range(low, high):
        if arr[j] <= pivot:
            i += 1
            arr[i], arr[j] = arr[j], arr[i]
    arr[i + 1], arr[high] = arr[high], arr[i + 1]
    return i + 1`,
      javascript: `function quickSort(arr, low = 0, high = arr.length - 1) {
  if (low < high) {
    const p = partition(arr, low, high);
    quickSort(arr, low, p - 1);
    quickSort(arr, p + 1, high);
  }
}

function partition(arr, low, high) {
  const pivot = arr[high];
  let i = low - 1;
  for (let j = low; j < high; j++) {
    if (arr[j] <= pivot) {
      i++;
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }
  [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
  return i + 1;
}`,
      java: `public static void quickSort(int[] arr, int low, int high) {
    if (low < high) {
        int p = partition(arr, low, high);
        quickSort(arr, low, p - 1);
        quickSort(arr, p + 1, high);
    }
}
private static int partition(int[] arr, int low, int high) {
    int pivot = arr[high];
    int i = low - 1;
    for (int j = low; j < high; j++) {
        if (arr[j] <= pivot) {
            i++;
            int temp = arr[i]; arr[i] = arr[j]; arr[j] = temp;
        }
    }
    int temp = arr[i + 1]; arr[i + 1] = arr[high]; arr[high] = temp;
    return i + 1;
}`,
      cpp: `int partition(std::vector<int>& arr, int low, int high) {
    int pivot = arr[high];
    int i = low - 1;
    for (int j = low; j < high; j++) {
        if (arr[j] <= pivot) { i++; std::swap(arr[i], arr[j]); }
    }
    std::swap(arr[i + 1], arr[high]);
    return i + 1;
}
void quickSort(std::vector<int>& arr, int low, int high) {
    if (low < high) {
        int p = partition(arr, low, high);
        quickSort(arr, low, p - 1);
        quickSort(arr, p + 1, high);
    }
}`,
      pseudocode: `FUNZIONE QuickSort(array, basso, alto)
  SE basso < alto ALLORA
    p ← Partizione(array, basso, alto)
    QuickSort(array, basso, p - 1)
    QuickSort(array, p + 1, alto)
  FINE SE
FINE FUNZIONE

FUNZIONE Partizione(array, basso, alto)
  pivot ← array[alto]; i ← basso - 1
  PER j DA basso A alto-1
    SE array[j] <= pivot ALLORA i ← i + 1; scambia array[i], array[j]
  FINE PER
  scambia array[i+1] e array[alto]
  RITORNA i + 1
FINE FUNZIONE`,
    },
  },
  {
    id: 'heap',
    name: 'Heap Sort',
    short: 'Costruisce un max-heap e estrae il massimo ripetutamente.',
    description:
      "Heap Sort costruisce un max-heap dall'array, poi estrae ripetutamente l'elemento massimo (la radice) mettendolo in fondo all'array e ripristinando la proprietà di heap. Garantisce O(n log n) in ogni caso e lavora in-place, ma non è stabile.",
    complexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)', space: 'O(1)', stable: 'No' },
    whenToUse: [
      'Quando serve O(n log n) garantito con memoria O(1).',
      'Sistemi con memoria limitata che non possono permettersi Merge Sort.',
      'Implementazione di code di priorità (heap).',
    ],
    whenToAvoid: [
      'Quando la stabilità è necessaria.',
      'Quando conta la performance pratica media: Quick Sort è spesso più veloce.',
      'Quando i dati sono quasi ordinati (Insertion Sort è migliore).',
    ],
    code: {
      python: `def heap_sort(arr):
    n = len(arr)
    # Costruisce il max-heap
    for i in range(n // 2 - 1, -1, -1):
        heapify(arr, n, i)
    # Estrae elementi uno alla volta
    for i in range(n - 1, 0, -1):
        arr[0], arr[i] = arr[i], arr[0]
        heapify(arr, i, 0)

def heapify(arr, n, i):
    largest = i
    left = 2 * i + 1
    right = 2 * i + 2
    if left < n and arr[left] > arr[largest]:
        largest = left
    if right < n and arr[right] > arr[largest]:
        largest = right
    if largest != i:
        arr[i], arr[largest] = arr[largest], arr[i]
        heapify(arr, n, largest)`,
      javascript: `function heapSort(arr) {
  const n = arr.length;
  // Costruisce il max-heap
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) heapify(arr, n, i);
  // Estrae elementi uno alla volta
  for (let i = n - 1; i > 0; i--) {
    [arr[0], arr[i]] = [arr[i], arr[0]];
    heapify(arr, i, 0);
  }
}
function heapify(arr, n, i) {
  let largest = i;
  const left = 2 * i + 1;
  const right = 2 * i + 2;
  if (left < n && arr[left] > arr[largest]) largest = left;
  if (right < n && arr[right] > arr[largest]) largest = right;
  if (largest !== i) {
    [arr[i], arr[largest]] = [arr[largest], arr[i]];
    heapify(arr, n, largest);
  }
}`,
      java: `public static void heapSort(int[] arr) {
    int n = arr.length;
    for (int i = n / 2 - 1; i >= 0; i--) heapify(arr, n, i);
    for (int i = n - 1; i > 0; i--) {
        int temp = arr[0]; arr[0] = arr[i]; arr[i] = temp;
        heapify(arr, i, 0);
    }
}
private static void heapify(int[] arr, int n, int i) {
    int largest = i, left = 2 * i + 1, right = 2 * i + 2;
    if (left < n && arr[left] > arr[largest]) largest = left;
    if (right < n && arr[right] > arr[largest]) largest = right;
    if (largest != i) {
        int swap = arr[i]; arr[i] = arr[largest]; arr[largest] = swap;
        heapify(arr, n, largest);
    }
}`,
      cpp: `void heapify(std::vector<int>& arr, int n, int i) {
    int largest = i, left = 2 * i + 1, right = 2 * i + 2;
    if (left < n && arr[left] > arr[largest]) largest = left;
    if (right < n && arr[right] > arr[largest]) largest = right;
    if (largest != i) { std::swap(arr[i], arr[largest]); heapify(arr, n, largest); }
}
void heapSort(std::vector<int>& arr) {
    int n = arr.size();
    for (int i = n / 2 - 1; i >= 0; i--) heapify(arr, n, i);
    for (int i = n - 1; i > 0; i--) { std::swap(arr[0], arr[i]); heapify(arr, i, 0); }
}`,
      pseudocode: `FUNZIONE HeapSort(array)
  n ← lunghezza(array)
  PER i DA n/2-1 A 0: Heapify(array, n, i)
  PER i DA n-1 A 1:
    scambia array[0] e array[i]
    Heapify(array, i, 0)
FINE FUNZIONE

FUNZIONE Heapify(array, n, i)
  massimo ← i; sx ← 2*i+1; dx ← 2*i+2
  SE sx < n E array[sx] > array[massimo]: massimo ← sx
  SE dx < n E array[dx] > array[massimo]: massimo ← dx
  SE massimo != i: scambia array[i], array[massimo]; Heapify(array, n, massimo)
FINE FUNZIONE`,
    },
  },
  {
    id: 'shell',
    name: 'Shell Sort',
    short: "Generalizza l'Insertion Sort confrontando elementi distanti (gap).",
    description:
      "Shell Sort è una generalizzazione dell'Insertion Sort che permette scambi tra elementi distanti. Usa una sequenza di \"gap\" decrescenti: prima ordina elementi lontani tra loro, poi riduce il gap fino a 1 (diventando un normale Insertion Sort su un array quasi ordinato).",
    complexity: { best: 'O(n log n)', average: 'O(n^(3/2))', worst: 'O(n²)', space: 'O(1)', stable: 'No' },
    whenToUse: [
      'Array di dimensione media quando si vuole un algoritmo in-place semplice.',
      'Quando Insertion Sort è troppo lento ma non si vuole implementare Quick/Merge.',
      'Sistemi embedded con memoria limitata.',
    ],
    whenToAvoid: [
      'Quando serve stabilità.',
      'Quando servono garanzie teoriche strette (la complessità dipende dalla sequenza di gap).',
      'Per array molto grandi: Quick/Merge/Heap sono preferibili.',
    ],
    code: {
      python: `def shell_sort(arr):
    n = len(arr)
    gap = n // 2
    while gap > 0:
        for i in range(gap, n):
            temp = arr[i]
            j = i
            # Sposta gli elementi del gap-sort verso destra
            while j >= gap and arr[j - gap] > temp:
                arr[j] = arr[j - gap]
                j -= gap
            arr[j] = temp
        gap //= 2
    return arr`,
      javascript: `function shellSort(arr) {
  const n = arr.length;
  for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
    for (let i = gap; i < n; i++) {
      const temp = arr[i];
      let j = i;
      while (j >= gap && arr[j - gap] > temp) {
        arr[j] = arr[j - gap];
        j -= gap;
      }
      arr[j] = temp;
    }
  }
  return arr;
}`,
      java: `public static void shellSort(int[] arr) {
    int n = arr.length;
    for (int gap = n / 2; gap > 0; gap /= 2) {
        for (int i = gap; i < n; i++) {
            int temp = arr[i];
            int j = i;
            while (j >= gap && arr[j - gap] > temp) {
                arr[j] = arr[j - gap];
                j -= gap;
            }
            arr[j] = temp;
        }
    }
}`,
      cpp: `void shellSort(std::vector<int>& arr) {
    int n = arr.size();
    for (int gap = n / 2; gap > 0; gap /= 2) {
        for (int i = gap; i < n; i++) {
            int temp = arr[i];
            int j = i;
            while (j >= gap && arr[j - gap] > temp) {
                arr[j] = arr[j - gap];
                j -= gap;
            }
            arr[j] = temp;
        }
    }
}`,
      pseudocode: `FUNZIONE ShellSort(array)
  gap ← n / 2
  MENTRE gap > 0
    PER i DA gap A n-1
      temp ← array[i]; j ← i
      MENTRE j >= gap E array[j-gap] > temp
        array[j] ← array[j-gap]; j ← j - gap
      FINE MENTRE
      array[j] ← temp
    FINE PER
    gap ← gap / 2
  FINE MENTRE
FINE FUNZIONE`,
    },
  },
  {
    id: 'cocktail',
    name: 'Cocktail Shaker Sort',
    short: 'Bubble Sort bidirezionale: alterna passate da sinistra a destra e viceversa.',
    description:
      "Cocktail Shaker Sort è una variante del Bubble Sort che attraversa l'array in entrambe le direzioni alternatamente. Questo risolve il problema delle \"tartarughe\" (valori piccoli alla fine che nel Bubble Sort si spostano lentamente verso sinistra).",
    complexity: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)', space: 'O(1)', stable: 'Sì' },
    whenToUse: [
      'Scopi didattici per mostrare un miglioramento del Bubble Sort.',
      'Array piccoli con elementi fuori posto a entrambe le estremità.',
      'Quando serve codice semplice e stabile in-place.',
    ],
    whenToAvoid: [
      'Array grandi: resta O(n²).',
      'Quando esistono alternative O(n log n) disponibili.',
      'In produzione: preferire algoritmi più efficienti.',
    ],
    code: {
      python: `def cocktail_shaker_sort(arr):
    n = len(arr)
    start, end = 0, n - 1
    swapped = True
    while swapped:
        swapped = False
        # Passata da sinistra a destra
        for i in range(start, end):
            if arr[i] > arr[i + 1]:
                arr[i], arr[i + 1] = arr[i + 1], arr[i]
                swapped = True
        if not swapped:
            break
        end -= 1
        swapped = False
        # Passata da destra a sinistra
        for i in range(end - 1, start - 1, -1):
            if arr[i] > arr[i + 1]:
                arr[i], arr[i + 1] = arr[i + 1], arr[i]
                swapped = True
        start += 1
    return arr`,
      javascript: `function cocktailShakerSort(arr) {
  let start = 0, end = arr.length - 1, swapped = true;
  while (swapped) {
    swapped = false;
    // Passata da sinistra a destra
    for (let i = start; i < end; i++) {
      if (arr[i] > arr[i + 1]) {
        [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
        swapped = true;
      }
    }
    if (!swapped) break;
    end--; swapped = false;
    // Passata da destra a sinistra
    for (let i = end - 1; i >= start; i--) {
      if (arr[i] > arr[i + 1]) {
        [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
        swapped = true;
      }
    }
    start++;
  }
  return arr;
}`,
      java: `public static void cocktailShakerSort(int[] arr) {
    int start = 0, end = arr.length - 1;
    boolean swapped = true;
    while (swapped) {
        swapped = false;
        for (int i = start; i < end; i++) {
            if (arr[i] > arr[i + 1]) {
                int t = arr[i]; arr[i] = arr[i+1]; arr[i+1] = t;
                swapped = true;
            }
        }
        if (!swapped) break;
        end--; swapped = false;
        for (int i = end - 1; i >= start; i--) {
            if (arr[i] > arr[i + 1]) {
                int t = arr[i]; arr[i] = arr[i+1]; arr[i+1] = t;
                swapped = true;
            }
        }
        start++;
    }
}`,
      cpp: `void cocktailShakerSort(std::vector<int>& arr) {
    int start = 0, end = arr.size() - 1;
    bool swapped = true;
    while (swapped) {
        swapped = false;
        for (int i = start; i < end; i++)
            if (arr[i] > arr[i + 1]) { std::swap(arr[i], arr[i + 1]); swapped = true; }
        if (!swapped) break;
        end--; swapped = false;
        for (int i = end - 1; i >= start; i--)
            if (arr[i] > arr[i + 1]) { std::swap(arr[i], arr[i + 1]); swapped = true; }
        start++;
    }
}`,
      pseudocode: `FUNZIONE CocktailShakerSort(array)
  inizio ← 0; fine ← n-1; scambiato ← VERO
  MENTRE scambiato
    scambiato ← FALSO
    PER i DA inizio A fine-1: se fuori ordine scambia e scambiato←VERO
    SE NON scambiato: ESCI
    fine ← fine - 1; scambiato ← FALSO
    PER i DA fine-1 A inizio (giù): se fuori ordine scambia e scambiato←VERO
    inizio ← inizio + 1
  FINE MENTRE
FINE FUNZIONE`,
    },
  },
  {
    id: 'comb',
    name: 'Comb Sort',
    short: 'Migliora il Bubble Sort usando un gap che si riduce (fattore shrink).',
    description:
      'Comb Sort migliora il Bubble Sort eliminando le "tartarughe" (valori piccoli vicino alla fine) confrontando elementi a distanza (gap) che si riduce progressivamente con un fattore di shrink (tipicamente 1.3) fino a diventare 1.',
    complexity: { best: 'O(n log n)', average: 'O(n² / 2^p)', worst: 'O(n²)', space: 'O(1)', stable: 'No' },
    whenToUse: [
      'Quando si vuole un miglioramento semplice del Bubble Sort.',
      'Array medi dove la semplicità conta più della performance ottimale.',
      "Didattica: mostra l'idea di gap decrescente (ponte verso Shell Sort).",
    ],
    whenToAvoid: [
      'Quando serve stabilità.',
      'Quando servono garanzie O(n log n) nel caso peggiore.',
      'Su array molto grandi (preferire Quick/Merge/Heap).',
    ],
    code: {
      python: `def comb_sort(arr):
    n = len(arr)
    gap = n
    shrink = 1.3
    sorted_ = False
    while not sorted_:
        gap = int(gap / shrink)
        if gap <= 1:
            gap = 1
            sorted_ = True
        i = 0
        while i + gap < n:
            if arr[i] > arr[i + gap]:
                arr[i], arr[i + gap] = arr[i + gap], arr[i]
                sorted_ = False
            i += 1
    return arr`,
      javascript: `function combSort(arr) {
  const n = arr.length;
  let gap = n;
  const shrink = 1.3;
  let sorted = false;
  while (!sorted) {
    gap = Math.floor(gap / shrink);
    if (gap <= 1) { gap = 1; sorted = true; }
    for (let i = 0; i + gap < n; i++) {
      if (arr[i] > arr[i + gap]) {
        [arr[i], arr[i + gap]] = [arr[i + gap], arr[i]];
        sorted = false;
      }
    }
  }
  return arr;
}`,
      java: `public static void combSort(int[] arr) {
    int n = arr.length, gap = n;
    double shrink = 1.3;
    boolean sorted = false;
    while (!sorted) {
        gap = (int) (gap / shrink);
        if (gap <= 1) { gap = 1; sorted = true; }
        for (int i = 0; i + gap < n; i++) {
            if (arr[i] > arr[i + gap]) {
                int t = arr[i]; arr[i] = arr[i+gap]; arr[i+gap] = t;
                sorted = false;
            }
        }
    }
}`,
      cpp: `void combSort(std::vector<int>& arr) {
    int n = arr.size(), gap = n;
    double shrink = 1.3;
    bool sorted = false;
    while (!sorted) {
        gap = (int)(gap / shrink);
        if (gap <= 1) { gap = 1; sorted = true; }
        for (int i = 0; i + gap < n; i++) {
            if (arr[i] > arr[i + gap]) { std::swap(arr[i], arr[i + gap]); sorted = false; }
        }
    }
}`,
      pseudocode: `FUNZIONE CombSort(array)
  gap ← n; shrink ← 1.3; ordinato ← FALSO
  MENTRE NON ordinato
    gap ← pavimento(gap / shrink)
    SE gap <= 1: gap ← 1; ordinato ← VERO
    PER i DA 0 A n-gap-1
      SE array[i] > array[i+gap]: scambia; ordinato ← FALSO
    FINE PER
  FINE MENTRE
FINE FUNZIONE`,
    },
  },
  {
    id: 'gnome',
    name: 'Gnome Sort',
    short: "Simile all'Insertion Sort ma si muove avanti e indietro come uno gnomo.",
    description:
      "Gnome Sort (o \"Stupid Sort\") confronta l'elemento corrente con il precedente: se sono in ordine avanza, altrimenti li scambia e torna indietro. È concettualmente semplice (una sola posizione indice) ma inefficiente per array grandi.",
    complexity: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)', space: 'O(1)', stable: 'Sì' },
    whenToUse: [
      'Scopi didattici: logica minimale con un solo indice.',
      'Array molto piccoli o quasi ordinati.',
      'Quando si vuole il codice più corto possibile.',
    ],
    whenToAvoid: [
      'Array grandi o molto disordinati.',
      'Quando le prestazioni contano.',
      'In produzione: usare Insertion Sort che è simile ma più efficiente.',
    ],
    code: {
      python: `def gnome_sort(arr):
    i = 0
    n = len(arr)
    while i < n:
        if i == 0 or arr[i] >= arr[i - 1]:
            i += 1
        else:
            arr[i], arr[i - 1] = arr[i - 1], arr[i]
            i -= 1
    return arr`,
      javascript: `function gnomeSort(arr) {
  let i = 0;
  const n = arr.length;
  while (i < n) {
    if (i === 0 || arr[i] >= arr[i - 1]) {
      i++;
    } else {
      [arr[i], arr[i - 1]] = [arr[i - 1], arr[i]];
      i--;
    }
  }
  return arr;
}`,
      java: `public static void gnomeSort(int[] arr) {
    int i = 0, n = arr.length;
    while (i < n) {
        if (i == 0 || arr[i] >= arr[i - 1]) {
            i++;
        } else {
            int temp = arr[i]; arr[i] = arr[i-1]; arr[i-1] = temp;
            i--;
        }
    }
}`,
      cpp: `void gnomeSort(std::vector<int>& arr) {
    int i = 0, n = arr.size();
    while (i < n) {
        if (i == 0 || arr[i] >= arr[i - 1]) {
            i++;
        } else {
            std::swap(arr[i], arr[i - 1]);
            i--;
        }
    }
}`,
      pseudocode: `FUNZIONE GnomeSort(array)
  i ← 0
  MENTRE i < n
    SE i = 0 O array[i] >= array[i-1] ALLORA i ← i + 1
    ALTRIMENTI scambia array[i] e array[i-1]; i ← i - 1
  FINE MENTRE
FINE FUNZIONE`,
    },
  },
  {
    id: 'cycle',
    name: 'Cycle Sort',
    short: 'Minimizza il numero di scritture mettendo ogni elemento al suo posto finale.',
    description:
      "Cycle Sort è un algoritmo in-place e non stabile che minimizza il numero di scritture in memoria. Per ogni elemento calcola la sua posizione corretta contando quanti elementi sono più piccoli, poi lo posiziona direttamente (o segue il ciclo). Utile quando le scritture sono costose.",
    complexity: { best: 'O(n²)', average: 'O(n²)', worst: 'O(n²)', space: 'O(1)', stable: 'No' },
    whenToUse: [
      'Quando le scritture in memoria sono estremamente costose (es. flash memory, EEPROM).',
      'Quando si vuole minimizzare il numero di movimenti degli elementi.',
      'Scopi didattici per capire il posizionamento diretto.',
    ],
    whenToAvoid: [
      'Nella maggior parte dei casi pratici: O(n²) confronti.',
      'Quando la stabilità è necessaria.',
      'Array grandi: preferire algoritmi O(n log n).',
    ],
    code: {
      python: `def cycle_sort(arr):
    n = len(arr)
    for cycle_start in range(0, n - 1):
        item = arr[cycle_start]
        pos = cycle_start
        for i in range(cycle_start + 1, n):
            if arr[i] < item:
                pos += 1
        if pos == cycle_start:
            continue
        while item == arr[pos]:
            pos += 1
        arr[pos], item = item, arr[pos]
        while pos != cycle_start:
            pos = cycle_start
            for i in range(cycle_start + 1, n):
                if arr[i] < item:
                    pos += 1
            while item == arr[pos]:
                pos += 1
            arr[pos], item = item, arr[pos]
    return arr`,
      javascript: `function cycleSort(arr) {
  const n = arr.length;
  for (let cycleStart = 0; cycleStart < n - 1; cycleStart++) {
    let item = arr[cycleStart];
    let pos = cycleStart;
    for (let i = cycleStart + 1; i < n; i++) if (arr[i] < item) pos++;
    if (pos === cycleStart) continue;
    while (item === arr[pos]) pos++;
    [arr[pos], item] = [item, arr[pos]];
    while (pos !== cycleStart) {
      pos = cycleStart;
      for (let i = cycleStart + 1; i < n; i++) if (arr[i] < item) pos++;
      while (item === arr[pos]) pos++;
      [arr[pos], item] = [item, arr[pos]];
    }
  }
  return arr;
}`,
      java: `public static void cycleSort(int[] arr) {
    int n = arr.length;
    for (int cycleStart = 0; cycleStart < n - 1; cycleStart++) {
        int item = arr[cycleStart];
        int pos = cycleStart;
        for (int i = cycleStart + 1; i < n; i++) if (arr[i] < item) pos++;
        if (pos == cycleStart) continue;
        while (item == arr[pos]) pos++;
        int temp = item; item = arr[pos]; arr[pos] = temp;
        while (pos != cycleStart) {
            pos = cycleStart;
            for (int i = cycleStart + 1; i < n; i++) if (arr[i] < item) pos++;
            while (item == arr[pos]) pos++;
            temp = item; item = arr[pos]; arr[pos] = temp;
        }
    }
}`,
      cpp: `void cycleSort(std::vector<int>& arr) {
    int n = arr.size();
    for (int cs = 0; cs < n - 1; cs++) {
        int item = arr[cs], pos = cs;
        for (int i = cs + 1; i < n; i++) if (arr[i] < item) pos++;
        if (pos == cs) continue;
        while (item == arr[pos]) pos++;
        std::swap(item, arr[pos]);
        while (pos != cs) {
            pos = cs;
            for (int i = cs + 1; i < n; i++) if (arr[i] < item) pos++;
            while (item == arr[pos]) pos++;
            std::swap(item, arr[pos]);
        }
    }
}`,
      pseudocode: `FUNZIONE CycleSort(array)
  PER cycleStart DA 0 A n-2
    item ← array[cycleStart]; calcola pos (quanti elementi < item)
    SE pos = cycleStart CONTINUA
    salta duplicati; scambia item con array[pos]
    MENTRE pos != cycleStart: ricalcola pos e scambia (completa il ciclo)
  FINE PER
FINE FUNZIONE`,
    },
  },
  {
    id: 'radix',
    name: 'Radix Sort (LSD)',
    short: 'Ordina per cifre (unità, decine, centinaia...) usando un ordinamento stabile.',
    description:
      "Radix Sort (LSD - Least Significant Digit) ordina i numeri interi processando le cifre dalla meno significativa alla più significativa. Usa un ordinamento stabile intermedio (tipicamente Counting Sort) per ogni cifra. Non confronta direttamente gli elementi: è un ordinamento non-comparativo.",
    complexity: { best: 'O(nk)', average: 'O(nk)', worst: 'O(nk)', space: 'O(n + k)', stable: 'Sì' },
    whenToUse: [
      'Numeri interi (o stringhe) con lunghezza di chiave limitata (k piccolo).',
      'Quando n è grande e k è costante/piccolo: può battere O(n log n).',
      'Ordinamento di ID, codici postali, numeri a cifra fissa.',
    ],
    whenToAvoid: [
      'Numeri con molte cifre o range molto ampio (k grande).',
      'Dati generici non interi senza una chiave a cifre naturale.',
      'Quando la memoria O(n+k) è un problema.',
    ],
    code: {
      python: `def radix_sort(arr):
    if not arr:
        return arr
    max_val = max(arr)
    exp = 1
    while max_val // exp > 0:
        counting_sort_by_digit(arr, exp)
        exp *= 10
    return arr

def counting_sort_by_digit(arr, exp):
    n = len(arr)
    output = [0] * n
    count = [0] * 10
    for i in range(n):
        index = (arr[i] // exp) % 10
        count[index] += 1
    for i in range(1, 10):
        count[i] += count[i - 1]
    for i in range(n - 1, -1, -1):
        index = (arr[i] // exp) % 10
        output[count[index] - 1] = arr[i]
        count[index] -= 1
    for i in range(n):
        arr[i] = output[i]`,
      javascript: `function radixSort(arr) {
  if (arr.length === 0) return arr;
  const maxVal = Math.max(...arr);
  for (let exp = 1; Math.floor(maxVal / exp) > 0; exp *= 10) {
    countingSortByDigit(arr, exp);
  }
  return arr;
}

function countingSortByDigit(arr, exp) {
  const n = arr.length;
  const output = Array(n).fill(0);
  const count = Array(10).fill(0);
  for (let i = 0; i < n; i++) count[Math.floor(arr[i] / exp) % 10]++;
  for (let i = 1; i < 10; i++) count[i] += count[i - 1];
  for (let i = n - 1; i >= 0; i--) {
    const idx = Math.floor(arr[i] / exp) % 10;
    output[count[idx] - 1] = arr[i];
    count[idx]--;
  }
  for (let i = 0; i < n; i++) arr[i] = output[i];
}`,
      java: `public static void radixSort(int[] arr) {
    int max = Arrays.stream(arr).max().getAsInt();
    for (int exp = 1; max / exp > 0; exp *= 10)
        countingSortByDigit(arr, exp);
}
private static void countingSortByDigit(int[] arr, int exp) {
    int n = arr.length;
    int[] output = new int[n];
    int[] count = new int[10];
    for (int i = 0; i < n; i++) count[(arr[i] / exp) % 10]++;
    for (int i = 1; i < 10; i++) count[i] += count[i - 1];
    for (int i = n - 1; i >= 0; i--) {
        int idx = (arr[i] / exp) % 10;
        output[count[idx] - 1] = arr[i];
        count[idx]--;
    }
    System.arraycopy(output, 0, arr, 0, n);
}`,
      cpp: `void countingSortByDigit(std::vector<int>& arr, int exp) {
    int n = arr.size();
    std::vector<int> output(n);
    int count[10] = {0};
    for (int i = 0; i < n; i++) count[(arr[i] / exp) % 10]++;
    for (int i = 1; i < 10; i++) count[i] += count[i - 1];
    for (int i = n - 1; i >= 0; i--) {
        int idx = (arr[i] / exp) % 10;
        output[count[idx] - 1] = arr[i];
        count[idx]--;
    }
    for (int i = 0; i < n; i++) arr[i] = output[i];
}
void radixSort(std::vector<int>& arr) {
    int maxVal = *std::max_element(arr.begin(), arr.end());
    for (int exp = 1; maxVal / exp > 0; exp *= 10)
        countingSortByDigit(arr, exp);
}`,
      pseudocode: `FUNZIONE RadixSort(array)
  maxVal ← massimo(array); exp ← 1
  MENTRE maxVal / exp > 0
    CountingSortPerCifra(array, exp)
    exp ← exp * 10
  FINE MENTRE
FINE FUNZIONE
// CountingSortPerCifra: ordina stabile per la cifra corrente (exp)`,
    },
  },
];
