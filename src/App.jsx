import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import VisualizerCanvas from './components/VisualizerCanvas.jsx';
import ControlBar from './components/ControlBar.jsx';
import AlgoDetails from './components/AlgoDetails.jsx';
import { ALGORITHMS } from './data/algorithmsData.js';
import { generateArray, generateSteps } from './utils/sortingGenerators.js';
import { ensureAudioReady, playTone } from './utils/sound.js';

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

export default function App() {
  const [selectedAlgoId, setSelectedAlgoId] = useState(ALGORITHMS[0].id);
  const [size, setSize] = useState(24);
  const [speed, setSpeed] = useState(2);
  const [distribution, setDistribution] = useState('random');
  const [array, setArray] = useState(() => generateArray(24, 'random'));
  const [steps, setSteps] = useState(() => generateSteps(ALGORITHMS[0].id, generateArray(24, 'random')));
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);

  const timerRef = useRef(null);
  const stepsRef = useRef(steps);
  const stepIndexRef = useRef(stepIndex);
  const speedRef = useRef(speed);
  const soundRef = useRef(soundEnabled);
  const maxValueRef = useRef(Math.max(...array, 1));

  // Keep refs in sync
  useEffect(() => { stepsRef.current = steps; }, [steps]);
  useEffect(() => { stepIndexRef.current = stepIndex; }, [stepIndex]);
  useEffect(() => { speedRef.current = speed; }, [speed]);
  useEffect(() => { soundRef.current = soundEnabled; }, [soundEnabled]);

  const selectedAlgo = useMemo(
    () => ALGORITHMS.find((a) => a.id === selectedAlgoId) || ALGORITHMS[0],
    [selectedAlgoId]
  );

  const currentStep = steps[stepIndex] || steps[0] || { array: [], comparing: [], swapping: [], pivot: null, sorted: [], comparisons: 0, swaps: 0, description: '' };
  const maxValue = maxValueRef.current;

  const stopTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const rebuildSteps = useCallback((algoId, sourceArray, opts = {}) => {
    const { autoplay = false, keepIndex = false } = opts;
    const newSteps = generateSteps(algoId, sourceArray);
    stopTimer();
    stepsRef.current = newSteps;
    setSteps(newSteps);
    const nextIndex = keepIndex ? clamp(stepIndexRef.current, 0, Math.max(0, newSteps.length - 1)) : 0;
    stepIndexRef.current = nextIndex;
    setStepIndex(nextIndex);
    maxValueRef.current = Math.max(...sourceArray, 1);
    setIsPlaying(autoplay);
  }, [stopTimer]);

  // Rebuild when algorithm changes (keep current array, reset to start)
  useEffect(() => {
    rebuildSteps(selectedAlgoId, array, { autoplay: false, keepIndex: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedAlgoId]);

  // Rebuild when size changes (generate new array of that size)
  useEffect(() => {
    const newArr = generateArray(size, distribution);
    setArray(newArr);
    rebuildSteps(selectedAlgoId, newArr, { autoplay: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [size]);

  const handleShuffle = useCallback(() => {
    const newArr = generateArray(size, distribution);
    setArray(newArr);
    rebuildSteps(selectedAlgoId, newArr, { autoplay: false });
  }, [size, distribution, selectedAlgoId, rebuildSteps]);

  const handleReset = useCallback(() => {
    stopTimer();
    setIsPlaying(false);
    setStepIndex(0);
    stepIndexRef.current = 0;
  }, [stopTimer]);

  const handleStepForward = useCallback(() => {
    stopTimer();
    setIsPlaying(false);
    setStepIndex((prev) => {
      const next = Math.min(prev + 1, stepsRef.current.length - 1);
      stepIndexRef.current = next;
      // sound for manual step
      const st = stepsRef.current[next];
      if (soundRef.current && st) {
        const val = st.swapping?.length ? st.array[st.swapping[0]] : st.comparing?.length ? st.array[st.comparing[0]] : 0;
        const type = st.swapping?.length ? 'swap' : 'compare';
        playTone(val, maxValueRef.current, { type, enabled: true });
      }
      return next;
    });
  }, [stopTimer]);

  const handleStepBack = useCallback(() => {
    stopTimer();
    setIsPlaying(false);
    setStepIndex((prev) => {
      const next = Math.max(prev - 1, 0);
      stepIndexRef.current = next;
      return next;
    });
  }, [stopTimer]);

  const handleToggleSound = useCallback(async () => {
    if (!soundRef.current) {
      await ensureAudioReady();
      setSoundEnabled(true);
      soundRef.current = true;
    } else {
      setSoundEnabled(false);
      soundRef.current = false;
    }
  }, []);

  const handlePlayPause = useCallback(async () => {
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    if (soundRef.current) await ensureAudioReady();
    // if at end, restart
    if (stepIndexRef.current >= stepsRef.current.length - 1) {
      setStepIndex(0);
      stepIndexRef.current = 0;
    }
    setIsPlaying(true);
  }, [isPlaying]);

  // Playback timer
  useEffect(() => {
    stopTimer();
    if (!isPlaying) return;

    const tick = () => {
      const current = stepIndexRef.current;
      const total = stepsRef.current.length;
      if (current >= total - 1) {
        setIsPlaying(false);
        stopTimer();
        return;
      }
      const next = current + 1;
      stepIndexRef.current = next;
      setStepIndex(next);

      const st = stepsRef.current[next];
      if (soundRef.current && st) {
        // pick a representative value to sonify
        let val = 0;
        let type = 'compare';
        if (st.swapping && st.swapping.length > 0) {
          val = st.array[st.swapping[0]] ?? 0;
          type = 'swap';
        } else if (st.comparing && st.comparing.length > 0) {
          val = st.array[st.comparing[0]] ?? 0;
          type = 'compare';
        } else if (st.pivot != null) {
          val = st.array[st.pivot] ?? 0;
          type = 'compare';
        }
        if (val > 0) playTone(val, maxValueRef.current, { type, enabled: true });
      }
    };

    const intervalMs = clamp(Math.round(450 / speedRef.current), 20, 1200);
    timerRef.current = setInterval(tick, intervalMs);

    return () => {
      stopTimer();
    };
  }, [isPlaying, speed, stopTimer]);

  // Safety: stop on unmount
  useEffect(() => () => stopTimer(), [stopTimer]);

  const handleSelectAlgo = useCallback((id) => {
    setSelectedAlgoId(id);
    // step rebuild handled by effect on selectedAlgoId
  }, []);

  const handleDistributionChange = useCallback((value) => {
    setDistribution(value);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar
        algorithms={ALGORITHMS}
        selectedId={selectedAlgoId}
        onSelect={handleSelectAlgo}
      />

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <div className="mb-6">
          <p className="max-w-3xl text-sm leading-relaxed text-slate-400 sm:text-base">
            Esplora come funzionano gli algoritmi di ordinamento passo dopo passo. Scegli un algoritmo,
            premi <span className="font-semibold text-cyan-300">Play</span> e osserva confronti, scambi e
            posizionamenti in tempo reale.
          </p>
        </div>

        <VisualizerCanvas
          step={currentStep}
          maxValue={maxValue}
          algorithmName={selectedAlgo.name}
        />

        <div className="mt-5">
          <ControlBar
            isPlaying={isPlaying}
            onPlayPause={handlePlayPause}
            onStepBack={handleStepBack}
            onStepForward={handleStepForward}
            onReset={handleReset}
            onShuffle={handleShuffle}
            size={size}
            onSizeChange={setSize}
            speed={speed}
            onSpeedChange={setSpeed}
            distribution={distribution}
            onDistributionChange={handleDistributionChange}
            soundEnabled={soundEnabled}
            onToggleSound={handleToggleSound}
            comparisons={currentStep.comparisons ?? 0}
            swaps={currentStep.swaps ?? 0}
            currentStep={stepIndex}
            totalSteps={steps.length}
            canStepBack={stepIndex > 0}
            canStepForward={stepIndex < steps.length - 1}
          />
        </div>

        <AlgoDetails algorithm={selectedAlgo} />

        <footer className="mt-10 border-t border-slate-800 py-6 text-center text-sm text-slate-500">
          <p>
            Progetto didattico per visualizzare gli algoritmi di ordinamento — costruito con React, Vite e Tailwind CSS.
          </p>
        </footer>
      </main>
    </div>
  );
}
