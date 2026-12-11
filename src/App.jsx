import React, { useMemo, useState } from 'react';
import {
  Brain,
  Sparkles,
  Compass,
  Play,
  RotateCcw,
  Pause,
  Network,
  Tag,
  Volume2,
  VolumeX,
  ArrowRight,
  ChevronRight,
  Activity,
  FlaskConical,
  HeartPulse,
  Scale,
  Heart,
  Layers,
} from 'lucide-react';
import BrainScene3D from './components/BrainScene3D.jsx';
import RadarProfile from './components/RadarProfile.jsx';
import {
  EMOTIONS,
  EMOTIONS_BY_ID,
  GAME_SCENARIOS,
  computeNeurochemicalSummary,
} from './data/neuroData.js';
import { playActivationChime } from './utils/neuroSound.js';

const ALL_EMOTIONS_MAP = Object.fromEntries(EMOTIONS.map((e) => [e.id, 1]));

export default function App() {
  // 'home' | 'quiz' | 'results' | 'atlas'
  const [mode, setMode] = useState('home');

  // Test emocional interactivo
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [selectedOptionIdx, setSelectedOptionIdx] = useState(null);
  const [answers, setAnswers] = useState([]); // [{ scenarioId, emotionId }]

  // Estado del cerebro 3D
  const [activeEmotionId, setActiveEmotionId] = useState(null);
  const [showAllMap, setShowAllMap] = useState(false);
  const [atlasTab, setAtlasTab] = useState('quimica'); // 'quimica' | 'impacto' | 'funcional'
  const [autoRotate, setAutoRotate] = useState(true);
  const [showPlexus, setShowPlexus] = useState(true);
  const [showMarkers, setShowMarkers] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [resetSignal, setResetSignal] = useState(0);

  // Frecuencia normalizada (0..1) de emociones activadas durante la partida
  const emotionScores = useMemo(() => {
    const counts = {};
    EMOTIONS.forEach((e) => {
      counts[e.id] = 0;
    });
    answers.forEach((a) => {
      counts[a.emotionId] = (counts[a.emotionId] || 0) + 1;
    });
    const maxCount = Math.max(1, ...Object.values(counts));
    const normalized = {};
    EMOTIONS.forEach((e) => {
      normalized[e.id] = counts[e.id] / maxCount;
    });
    return { counts, normalized };
  }, [answers]);

  const rankedEmotions = useMemo(() => {
    return [...EMOTIONS].sort(
      (a, b) => (emotionScores.counts[b.id] || 0) - (emotionScores.counts[a.id] || 0)
    );
  }, [emotionScores]);

  const neurochemicalSummary = useMemo(() => computeNeurochemicalSummary(answers), [answers]);

  const currentScenario = GAME_SCENARIOS[scenarioIdx];
  const selectedOption =
    selectedOptionIdx !== null && currentScenario
      ? currentScenario.options[selectedOptionIdx]
      : null;

  const activeEmotion = activeEmotionId ? EMOTIONS_BY_ID[activeEmotionId] : null;

  const startQuiz = () => {
    setMode('quiz');
    setScenarioIdx(0);
    setSelectedOptionIdx(null);
    setAnswers([]);
    setActiveEmotionId(null);
    setShowAllMap(false);
  };

  const openAtlasMode = (initialEmotion = 'alegria') => {
    setMode('atlas');
    setShowAllMap(false);
    setAtlasTab('quimica');
    setActiveEmotionId(initialEmotion);
    if (initialEmotion) playActivationChime(initialEmotion, soundEnabled);
  };

  const goHome = () => {
    setMode('home');
    setActiveEmotionId(null);
    setShowAllMap(false);
    setResetSignal((s) => s + 1);
  };

  const handleChooseOption = (optIndex) => {
    if (selectedOptionIdx !== null) return;
    const opt = currentScenario.options[optIndex];
    setSelectedOptionIdx(optIndex);
    setActiveEmotionId(opt.emotionId);
    playActivationChime(opt.emotionId, soundEnabled);
    setAnswers((prev) => [
      ...prev,
      {
        scenarioId: currentScenario.id,
        emotionId: opt.emotionId,
      },
    ]);
  };

  const handleNextScenario = () => {
    if (scenarioIdx + 1 < GAME_SCENARIOS.length) {
      setScenarioIdx((i) => i + 1);
      setSelectedOptionIdx(null);
      setActiveEmotionId(null);
    } else {
      setMode('results');
      setActiveEmotionId(null);
      setAutoRotate(true);
      playActivationChime('alegria', soundEnabled);
    }
  };

  const handleSelectAtlasEmotion = (id) => {
    setShowAllMap(false);
    setActiveEmotionId(id);
    if (id) playActivationChime(id, soundEnabled);
  };

  const handleFullAtlas = () => {
    setActiveEmotionId(null);
    setShowAllMap(true);
    setAutoRotate(true);
    playActivationChime('compasion', soundEnabled);
  };

  const showSidePanel = mode === 'quiz' || mode === 'results' || mode === 'atlas';

  // Qué mapa de calor mostrar cuando no hay una emoción individual enfocada
  const activeHeatmap = (() => {
    if (activeEmotionId) return null;
    if (mode === 'results') return emotionScores.normalized;
    if (mode === 'atlas' && showAllMap) return ALL_EMOTIONS_MAP;
    return null;
  })();

  return (
    <div className="relative flex flex-col md:flex-row w-screen h-screen overflow-hidden bg-[#02050c] text-slate-100">
      {/* =====================================================================
          ESCENARIO 3D 360° (Siempre libre y centrado, sin solapes)
         ===================================================================== */}
      <div className="relative flex-1 min-h-0 h-full overflow-hidden">
        <BrainScene3D
          activeEmotionId={activeEmotionId}
          heatmapScores={activeHeatmap}
          autoRotate={autoRotate}
          showPlexus={showPlexus}
          showMarkers={showMarkers}
          resetSignal={resetSignal}
        />

        {/* Barra superior */}
        <header className="pointer-events-none absolute top-0 left-0 right-0 z-30 flex items-center justify-between gap-2 px-4 py-3">
          <button
            onClick={goHome}
            className="pointer-events-auto flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel hover:border-cyan-400/40 transition-colors cursor-pointer shrink-0"
          >
            <span className="w-6 h-6 rounded-full bg-cyan-500/15 border border-cyan-400/40 flex items-center justify-center text-cyan-300 shrink-0">
              <Brain className="w-3.5 h-3.5" />
            </span>
            <div className="text-left leading-tight whitespace-nowrap">
              <div className="text-xs font-semibold tracking-wide text-white">
                Proyecto Emociones <span className="text-cyan-400">Mao</span>
              </div>
              <div className="text-[10px] text-slate-400 hidden xl:block">
                Habilidades para la Vida · Ser Funcional
              </div>
            </div>
          </button>

          <div className="pointer-events-auto flex items-center gap-1.5">
            {mode !== 'home' && (
              <div className="hidden lg:flex items-center gap-1 mr-1 p-1 rounded-full glass-panel shrink-0">
                <button
                  onClick={startQuiz}
                  className={`text-xs px-3 py-1 rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                    mode === 'quiz' || mode === 'results'
                      ? 'bg-cyan-500/25 text-cyan-100 border border-cyan-400/40'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Test Emocional
                </button>
                <button
                  onClick={() => openAtlasMode(activeEmotionId || 'alegria')}
                  className={`text-xs px-3 py-1 rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                    mode === 'atlas'
                      ? 'bg-cyan-500/25 text-cyan-100 border border-cyan-400/40'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Atlas 360°
                </button>
              </div>
            )}

            <button
              onClick={() => setAutoRotate((r) => !r)}
              title={autoRotate ? 'Pausar giro 360°' : 'Activar giro 360°'}
              className={`p-2 rounded-full glass-panel transition-colors cursor-pointer ${
                autoRotate ? 'text-cyan-300 border-cyan-400/35' : 'text-slate-400 hover:text-white'
              }`}
            >
              {autoRotate ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>

            <button
              onClick={() => setShowPlexus((p) => !p)}
              title="Mostrar/ocultar red Plexus"
              className={`p-2 rounded-full glass-panel transition-colors cursor-pointer ${
                showPlexus ? 'text-cyan-300 border-cyan-400/35' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Network className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => setShowMarkers((m) => !m)}
              title="Mostrar/ocultar marcadores 3D"
              className={`p-2 rounded-full glass-panel transition-colors cursor-pointer ${
                showMarkers ? 'text-cyan-300 border-cyan-400/35' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Tag className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => setSoundEnabled((s) => !s)}
              title="Activar/silenciar audio sutil"
              className={`p-2 rounded-full glass-panel transition-colors cursor-pointer ${
                soundEnabled ? 'text-cyan-300 border-cyan-400/35' : 'text-slate-400 hover:text-white'
              }`}
            >
              {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            </button>

            <button
              onClick={() => setResetSignal((s) => s + 1)}
              title="Restablecer ángulo 3D"
              className="p-2 rounded-full glass-panel text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </header>

        {/* Píldora de estado neuroquímico arriba izquierda */}
        {mode !== 'home' && (
          <div className="pointer-events-none absolute top-16 left-4 z-20 flex flex-col gap-1.5 max-w-md">
            {activeEmotion ? (
              <div
                className="px-3 py-1 rounded-full glass-panel inline-flex items-center gap-2 w-fit"
                style={{ borderColor: `${activeEmotion.colorHex}55` }}
              >
                <span
                  className="w-2 h-2 rounded-full animate-pulse shrink-0"
                  style={{
                    backgroundColor: activeEmotion.colorHex,
                    boxShadow: `0 0 10px ${activeEmotion.colorHex}`,
                  }}
                />
                <span className="text-[11px] font-mono uppercase tracking-wider text-white">
                  {activeEmotion.name} ·{' '}
                  {activeEmotion.neurotransmitters.map((n) => n.name.split(' ')[0]).join(' + ')}
                </span>
              </div>
            ) : (
              <div className="px-3 py-1 rounded-full glass-panel inline-flex items-center gap-2 w-fit">
                <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#38bdf8]" />
                <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-200/85">
                  {mode === 'results'
                    ? 'Tu Mapa Neuro-Emocional 360°'
                    : showAllMap
                      ? 'Atlas Completo · 8 Circuitos Emocionales'
                      : 'Estado Basal · Arrastra para girar 360°'}
                </span>
              </div>
            )}
          </div>
        )}

        {/* Nota discreta en Test / Resultados */}
        {(mode === 'quiz' || mode === 'results') && (
          <div className="pointer-events-none absolute bottom-3 left-4 z-20 hidden sm:block">
            <p className="text-[10px] text-slate-400/75">
              Habilidades para la Vida · Ser Funcional — Las emociones integran redes corticales, límbicas y neuroquímicas.
            </p>
          </div>
        )}

        {/* SELECTOR DE LAS 8 EMOCIONES EN ATLAS 360° (abajo centrado) */}
        {mode === 'atlas' && (
          <div className="pointer-events-none absolute bottom-3.5 left-3 right-3 z-30 flex justify-center">
            <div className="pointer-events-auto glass-panel rounded-2xl sm:rounded-full p-1.5 flex flex-wrap justify-center items-center gap-1 shadow-xl max-w-3xl">
              <button
                onClick={() => handleSelectAtlasEmotion(null)}
                className={`text-[11px] px-2.5 py-1.5 rounded-full transition-all cursor-pointer ${
                  activeEmotionId === null && !showAllMap
                    ? 'bg-sky-500/25 text-white border border-sky-400/50'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Reposo
              </button>
              {EMOTIONS.map((emo) => {
                const isAct = activeEmotionId === emo.id;
                return (
                  <button
                    key={emo.id}
                    onClick={() => handleSelectAtlasEmotion(emo.id)}
                    className="text-[11px] px-2.5 py-1.5 rounded-full border transition-all cursor-pointer flex items-center gap-1.5 font-medium"
                    style={{
                      borderColor: isAct ? emo.colorHex : 'transparent',
                      backgroundColor: isAct ? `${emo.colorHex}2c` : 'transparent',
                      color: isAct ? '#ffffff' : '#cbd5e1',
                    }}
                  >
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{
                        backgroundColor: emo.colorHex,
                        boxShadow: isAct ? `0 0 8px ${emo.colorHex}` : 'none',
                      }}
                    />
                    {emo.shortName}
                  </button>
                );
              })}
              <button
                onClick={handleFullAtlas}
                className={`text-[11px] px-2.5 py-1.5 rounded-full border transition-all cursor-pointer flex items-center gap-1 ${
                  showAllMap
                    ? 'bg-cyan-500/25 text-cyan-100 border-cyan-400/50'
                    : 'border-transparent text-cyan-300/80 hover:text-cyan-100'
                }`}
              >
                <Layers className="w-3 h-3" />
                Todas
              </button>
            </div>
          </div>
        )}

        {/* PORTADA INMERSIVA (HOME) */}
        {mode === 'home' && (
          <div className="pointer-events-none absolute inset-x-0 bottom-5 z-20 px-4 flex justify-center">
            <div className="pointer-events-auto max-w-2xl w-full glass-panel rounded-2xl p-4 sm:p-5 shadow-2xl text-center space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-400/25 text-cyan-200 text-[11px]">
                <Sparkles className="w-3 h-3 shrink-0" />
                <span>Habilidades para la Vida · Ser Funcional · De Mao para mi docente y psicólogo</span>
              </div>

              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                ¿Qué se enciende y qué segrega tu cerebro cuando sientes?
              </h1>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xl mx-auto">
                Un proyecto hecho por <strong className="text-white">Mao</strong> para ti, profe, recogiendo lo que aprendimos en <strong className="text-cyan-200">Habilidades para la Vida · Ser Funcional</strong> sobre la <strong className="text-white">alegría, rabia, compasión, simpatía, orgullo, miedo, tristeza y gratitud</strong>: su química cerebral y cómo regularlas nos ayuda a ser funcionales.
              </p>

              {/* Prueba rápida de las 8 emociones */}
              <div className="flex flex-wrap items-center justify-center gap-1.5">
                {EMOTIONS.map((emo) => {
                  const isAct = activeEmotionId === emo.id;
                  return (
                    <button
                      key={emo.id}
                      onClick={() => {
                        const next = isAct ? null : emo.id;
                        setActiveEmotionId(next);
                        if (next) playActivationChime(next, soundEnabled);
                      }}
                      className="text-[11px] px-2.5 py-1 rounded-full border transition-all cursor-pointer flex items-center gap-1.5"
                      style={{
                        borderColor: isAct ? emo.colorHex : 'rgba(148,163,184,0.22)',
                        backgroundColor: isAct ? `${emo.colorHex}26` : 'rgba(15,23,42,0.45)',
                        color: isAct ? '#ffffff' : '#cbd5e1',
                      }}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ backgroundColor: emo.colorHex }}
                      />
                      {emo.shortName}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 pt-1">
                <button
                  onClick={startQuiz}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold text-sm shadow-lg shadow-cyan-500/25 flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  Iniciar Test Emocional
                </button>

                <button
                  onClick={() => openAtlasMode('alegria')}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-cyan-400/30 bg-cyan-950/40 hover:bg-cyan-900/50 text-cyan-100 font-medium text-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <Compass className="w-4 h-4" />
                  Explorar Atlas 360°
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* =====================================================================
          PANEL LATERAL DERECHO DEDICADO (Test Emocional / Resultados / Atlas 360°)
         ===================================================================== */}
      {showSidePanel && (
        <aside className="relative z-20 w-full md:w-[430px] lg:w-[475px] shrink-0 h-[54vh] md:h-full border-t md:border-t-0 md:border-l border-cyan-400/15 bg-[#040b18]/94 backdrop-blur-xl flex flex-col overflow-y-auto p-4 sm:p-5">
          {/* ===============================================================
              TEST EMOCIONAL INTERACTIVO
             =============================================================== */}
          {mode === 'quiz' && currentScenario && (
            <div className="my-auto space-y-3.5">
              {/* Progreso */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono text-cyan-300 uppercase tracking-wider">
                    Situación {scenarioIdx + 1} de {GAME_SCENARIOS.length}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-slate-800/80 border border-slate-700 text-slate-300 text-[11px]">
                    {currentScenario.context}
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-slate-800/90 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-500"
                    style={{
                      width: `${((scenarioIdx + (selectedOption ? 1 : 0)) / GAME_SCENARIOS.length) * 100}%`,
                    }}
                  />
                </div>
              </div>

              {/* Situación */}
              <div className="space-y-1">
                <h2 className="text-[15px] sm:text-base font-semibold text-white leading-snug">
                  {currentScenario.scenario}
                </h2>
                <p className="text-xs text-cyan-200/80">{currentScenario.prompt}</p>
              </div>

              {/* Opciones */}
              <div className="space-y-2">
                {currentScenario.options.map((opt, idx) => {
                  const isSelected = selectedOptionIdx === idx;
                  const isAnswered = selectedOptionIdx !== null;
                  const optEmo = EMOTIONS_BY_ID[opt.emotionId];

                  return (
                    <button
                      key={idx}
                      disabled={isAnswered}
                      onClick={() => handleChooseOption(idx)}
                      className={`w-full text-left p-3 rounded-xl border text-xs sm:text-[13px] leading-snug transition-all ${
                        isAnswered
                          ? 'cursor-default'
                          : 'cursor-pointer hover:border-cyan-400/50 hover:bg-cyan-500/10'
                      }`}
                      style={{
                        borderColor: isSelected
                          ? optEmo.colorHex
                          : 'rgba(148, 163, 184, 0.18)',
                        backgroundColor: isSelected
                          ? `${optEmo.colorHex}1e`
                          : isAnswered
                            ? 'rgba(15, 23, 42, 0.25)'
                            : 'rgba(15, 23, 42, 0.52)',
                        opacity: isAnswered && !isSelected ? 0.42 : 1,
                      }}
                    >
                      <div className="flex items-start gap-2.5">
                        <span
                          className="mt-0.5 w-5 h-5 shrink-0 rounded-full flex items-center justify-center text-[11px] font-mono font-bold border"
                          style={{
                            borderColor: isSelected ? optEmo.colorHex : 'rgba(148,163,184,0.35)',
                            color: isSelected ? '#ffffff' : '#94a3b8',
                            backgroundColor: isSelected ? `${optEmo.colorHex}44` : 'transparent',
                          }}
                        >
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span className="text-slate-100">{opt.label}</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* FICHA NEURO-EXPLICATIVA EN VIVO AL RESPONDER */}
              {selectedOption && activeEmotion && (
                <div
                  className="rounded-xl p-3.5 border space-y-2.5"
                  style={{
                    borderColor: `${activeEmotion.colorHex}66`,
                    background: `linear-gradient(135deg, ${activeEmotion.colorHex}1c 0%, rgba(4, 12, 26, 0.94) 100%)`,
                  }}
                >
                  {/* Cabecera emoción + circuito */}
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <Activity className="w-4 h-4 shrink-0" style={{ color: activeEmotion.colorHex }} />
                        <span className="text-xs font-bold uppercase tracking-wider text-white">
                          Se activó: {activeEmotion.name}
                        </span>
                      </div>
                      <div className="text-[11px] text-cyan-200/90 mt-0.5">
                        {activeEmotion.regionTitle}
                      </div>
                    </div>
                    <span
                      className="text-[10px] font-mono px-2 py-0.5 rounded-full border shrink-0"
                      style={{
                        borderColor: `${activeEmotion.colorHex}66`,
                        color: activeEmotion.colorHex,
                      }}
                    >
                      {activeEmotion.code}
                    </span>
                  </div>

                  {/* Explicación personalizada a la elección */}
                  <p className="text-xs text-slate-100 leading-relaxed">
                    {selectedOption.insight}
                  </p>

                  {/* Qué segrega tu cerebro (Neurotransmisores / Hormonas) */}
                  <div className="space-y-1.5 pt-1 border-t border-white/10">
                    <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-cyan-300">
                      <FlaskConical className="w-3.5 h-3.5" />
                      <span>Química segregada</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {activeEmotion.neurotransmitters.map((nt) => (
                        <span
                          key={nt.name}
                          className="text-[11px] px-2 py-0.5 rounded-md border bg-slate-950/70 text-slate-100"
                          style={{ borderColor: `${activeEmotion.colorHex}50` }}
                          title={nt.role}
                        >
                          <strong style={{ color: activeEmotion.colorHex }}>{nt.name}</strong>
                          <span className="text-slate-400"> · {nt.tag}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Cómo se segrega (cascada rápida) */}
                  <div className="space-y-1 text-[11px] bg-slate-950/55 rounded-lg p-2.5 border border-white/5">
                    <div className="font-semibold text-white">¿Cómo se produce en el cerebro?</div>
                    <ol className="space-y-1 text-slate-300 list-decimal list-inside leading-snug">
                      {activeEmotion.secretionSteps.map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ol>
                  </div>

                  {/* Qué afecta en cuerpo y mente */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                    <div className="rounded-lg p-2 bg-slate-950/55 border border-white/5">
                      <div className="font-semibold text-rose-300 mb-0.5">Afecta en tu cuerpo</div>
                      <p className="text-slate-300 leading-snug">{activeEmotion.bodyEffects}</p>
                    </div>
                    <div className="rounded-lg p-2 bg-slate-950/55 border border-white/5">
                      <div className="font-semibold text-sky-300 mb-0.5">Afecta en tu mente</div>
                      <p className="text-slate-300 leading-snug">{activeEmotion.mindEffects}</p>
                    </div>
                  </div>

                  <button
                    onClick={handleNextScenario}
                    className="w-full py-2.5 px-4 rounded-xl bg-white text-slate-950 hover:bg-cyan-100 font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    {scenarioIdx + 1 < GAME_SCENARIOS.length ? (
                      <>
                        Siguiente situación
                        <ArrowRight className="w-4 h-4" />
                      </>
                    ) : (
                      <>
                        Ver mi Mapa Neuro-Emocional
                        <Sparkles className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          )}

          {/* ===============================================================
              RESULTADOS FINALES — MAPA NEURO-EMOCIONAL Y QUÍMICA DOMINANTE
             =============================================================== */}
          {mode === 'results' && (
            <div className="my-auto space-y-3.5">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-widest text-cyan-300">
                    Recorrido Completado
                  </div>
                  <h2 className="text-lg font-bold text-white">Tu Mapa Neuro-Emocional 360°</h2>
                </div>
                {activeEmotionId && (
                  <button
                    onClick={() => setActiveEmotionId(null)}
                    className="text-[11px] px-2.5 py-1 rounded-full border border-cyan-400/35 bg-cyan-500/15 text-cyan-200 hover:bg-cyan-500/25 cursor-pointer"
                  >
                    Ver todas
                  </button>
                )}
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                Estas son las emociones y moléculas que más encendiste en las 10 situaciones. Haz
                clic en cualquiera para enfocar su circuito en 360° o explorar su neurobiología en el Atlas.
              </p>

              <RadarProfile
                scores={emotionScores.normalized}
                selectedEmotionId={activeEmotionId}
                onSelectEmotion={(id) => {
                  const next = activeEmotionId === id ? null : id;
                  setActiveEmotionId(next);
                  if (next) playActivationChime(next, soundEnabled);
                }}
              />

              {/* Cóctel Neuroquímico más activado */}
              <div className="rounded-xl p-3 bg-slate-900/75 border border-cyan-500/20 space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-cyan-200">
                  <FlaskConical className="w-4 h-4" />
                  <span>Neurotransmisores y hormonas predominantes</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {neurochemicalSummary.map((item) => (
                    <span
                      key={item.name}
                      className="text-[11px] px-2.5 py-1 rounded-full bg-cyan-500/12 border border-cyan-400/30 text-cyan-100"
                    >
                      <strong>{item.name}</strong>{' '}
                      <span className="text-cyan-300/80 font-mono">×{item.count}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Lista de emociones activadas */}
              <div className="space-y-1.5">
                {rankedEmotions
                  .filter((e) => (emotionScores.counts[e.id] || 0) > 0)
                  .map((emo) => {
                    const count = emotionScores.counts[emo.id] || 0;
                    const pct = Math.round((count / GAME_SCENARIOS.length) * 100);
                    const isSel = activeEmotionId === emo.id;
                    return (
                      <button
                        key={emo.id}
                        onClick={() => {
                          const next = isSel ? null : emo.id;
                          setActiveEmotionId(next);
                          if (next) playActivationChime(next, soundEnabled);
                        }}
                        className="w-full text-left p-2.5 rounded-xl border transition-all cursor-pointer"
                        style={{
                          borderColor: isSel ? emo.colorHex : 'rgba(148,163,184,0.16)',
                          backgroundColor: isSel ? `${emo.colorHex}1c` : 'rgba(15,23,42,0.42)',
                        }}
                      >
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span className="font-semibold text-white flex items-center gap-2">
                            <span
                              className="w-2 h-2 rounded-full"
                              style={{ backgroundColor: emo.colorHex }}
                            />
                            {emo.name}
                          </span>
                          <span className="font-mono text-slate-200">
                            {count} {count === 1 ? 'vez' : 'veces'} ({pct}%)
                          </span>
                        </div>
                        <div className="text-[10px] text-slate-400">{emo.regionTitle}</div>
                      </button>
                    );
                  })}
              </div>

              {/* Mensaje de estudiante a docente y psicólogo */}
              <div className="rounded-xl p-3 bg-gradient-to-br from-cyan-950/50 to-indigo-950/35 border border-cyan-400/25 space-y-1">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-cyan-200">
                  <Heart className="w-3.5 h-3.5 text-pink-400 shrink-0" />
                  <span>De Mao Ying Gómez Uribe para el docente y psicólogo Naquin Steven Llano Gallón</span>
                </div>
                <p className="text-[11px] text-slate-200 leading-relaxed">
                  Gracias por todo lo compartido en <strong className="text-white">Habilidades para la Vida · Ser Funcional</strong>. Comprender qué pasa en nuestro cerebro cuando sentimos es el primer paso para regularnos, cuidar nuestros vínculos y ser verdaderamente funcionales.
                </p>
              </div>

              <div className="flex gap-2 pt-1">
                <button
                  onClick={startQuiz}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Repetir Test
                </button>
                <button
                  onClick={() => openAtlasMode(activeEmotionId || rankedEmotions[0].id)}
                  className="flex-1 py-2.5 px-3 rounded-xl border border-cyan-400/35 bg-cyan-950/40 hover:bg-cyan-900/50 text-cyan-100 font-medium text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Compass className="w-3.5 h-3.5" />
                  Explorar Atlas 360°
                </button>
              </div>
            </div>
          )}

          {/* ===============================================================
              ATLAS 360° — LO APRENDIDO EN HABILIDADES PARA LA VIDA · SER FUNCIONAL
             =============================================================== */}
          {mode === 'atlas' && (
            <div className="space-y-4 my-auto">
              {/* Cabecera del Atlas */}
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-cyan-300">
                  <Compass className="w-4 h-4" />
                  <span>Atlas 360° · Ser Funcional</span>
                </div>
                {activeEmotion && (
                  <span
                    className="text-[11px] font-mono px-2 py-0.5 rounded-full border"
                    style={{
                      borderColor: `${activeEmotion.colorHex}66`,
                      color: activeEmotion.colorHex,
                    }}
                  >
                    {activeEmotion.code}
                  </span>
                )}
              </div>

              {activeEmotion ? (
                <>
                  {/* Título y categoría de emoción */}
                  <div>
                    <div className="flex items-center gap-2">
                      <span
                        className="w-3 h-3 rounded-full shrink-0"
                        style={{
                          backgroundColor: activeEmotion.colorHex,
                          boxShadow: `0 0 12px ${activeEmotion.colorHex}`,
                        }}
                      />
                      <h2 className="text-xl font-bold text-white">{activeEmotion.name}</h2>
                    </div>
                    <p
                      className="text-xs font-medium mt-0.5"
                      style={{ color: activeEmotion.colorHex }}
                    >
                      {activeEmotion.category}
                    </p>
                  </div>

                  {/* Navegación por 3 pestañas de aprendizaje */}
                  <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-slate-900/80 border border-slate-800">
                    {[
                      { id: 'quimica', label: 'Química', icon: FlaskConical },
                      { id: 'impacto', label: 'Impacto', icon: HeartPulse },
                      { id: 'funcional', label: 'Ser Funcional', icon: Scale },
                    ].map((tab) => {
                      const Icon = tab.icon;
                      const isAct = atlasTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          onClick={() => setAtlasTab(tab.id)}
                          className="py-1.5 px-2 rounded-lg text-[11px] font-medium flex items-center justify-center gap-1 transition-all cursor-pointer"
                          style={{
                            backgroundColor: isAct ? `${activeEmotion.colorHex}26` : 'transparent',
                            color: isAct ? '#ffffff' : '#94a3b8',
                            border: isAct
                              ? `1px solid ${activeEmotion.colorHex}66`
                              : '1px solid transparent',
                          }}
                        >
                          <Icon className="w-3 h-3 shrink-0" />
                          <span>{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* PESTAÑA 1: CIRCUITO, QUÍMICA Y CASCADA DE SECRECIÓN */}
                  {atlasTab === 'quimica' && (
                    <div className="space-y-3">
                      <div className="rounded-xl p-3 bg-slate-900/70 border border-slate-700/60 space-y-1">
                        <div className="text-[10px] font-mono uppercase tracking-wider text-cyan-300">
                          Circuito Neuroanatómico Iluminado
                        </div>
                        <div className="text-xs font-semibold text-white">
                          {activeEmotion.regionTitle}
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          {activeEmotion.regionDetail}
                        </p>
                      </div>

                      <div className="space-y-2">
                        <div className="text-xs font-semibold text-white">
                          Neurotransmisores y hormonas segregadas
                        </div>
                        {activeEmotion.neurotransmitters.map((nt) => (
                          <div
                            key={nt.name}
                            className="rounded-xl p-2.5 bg-slate-950/65 border border-white/10 space-y-0.5"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span
                                className="text-xs font-bold"
                                style={{ color: activeEmotion.colorHex }}
                              >
                                {nt.name}
                              </span>
                              <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-300">
                                {nt.tag}
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-300 leading-snug">{nt.role}</p>
                          </div>
                        ))}
                      </div>

                      <div className="rounded-xl p-3 bg-slate-900/60 border border-cyan-500/20 space-y-1.5">
                        <div className="text-xs font-semibold text-cyan-200">
                          ¿Cómo se segrega? (Cascada paso a paso)
                        </div>
                        <ol className="space-y-1.5 text-xs text-slate-300 list-decimal list-inside leading-relaxed">
                          {activeEmotion.secretionSteps.map((step, i) => (
                            <li key={i}>{step}</li>
                          ))}
                        </ol>
                      </div>
                    </div>
                  )}

                  {/* PESTAÑA 2: QUÉ AFECTA EN EL CUERPO, LA MENTE Y HABILIDADES PARA LA VIDA */}
                  {atlasTab === 'impacto' && (
                    <div className="space-y-3">
                      <div className="rounded-xl p-3.5 bg-rose-950/25 border border-rose-400/25 space-y-1">
                        <div className="text-xs font-semibold text-rose-300">
                          Impacto Fisiológico (Qué afecta en el cuerpo)
                        </div>
                        <p className="text-xs text-slate-200 leading-relaxed">
                          {activeEmotion.bodyEffects}
                        </p>
                      </div>

                      <div className="rounded-xl p-3.5 bg-sky-950/25 border border-sky-400/25 space-y-1">
                        <div className="text-xs font-semibold text-sky-300">
                          Impacto Cognitivo y Conductual (Atención, memoria y decisiones)
                        </div>
                        <p className="text-xs text-slate-200 leading-relaxed">
                          {activeEmotion.mindEffects}
                        </p>
                      </div>

                      <div className="rounded-xl p-3.5 bg-slate-900/70 border border-slate-700/60 space-y-1">
                        <div className="text-[10px] font-mono uppercase tracking-wider text-emerald-300">
                          En Habilidades para la Vida
                        </div>
                        <p className="text-xs text-slate-200 leading-relaxed">
                          {activeEmotion.softSkillBridge}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* PESTAÑA 3: FUNCIÓN EVOLUTIVA, EQUILIBRIO Y SER FUNCIONAL */}
                  {atlasTab === 'funcional' && (
                    <div className="space-y-3">
                      <div className="rounded-xl p-3 bg-slate-900/70 border border-slate-700/60 space-y-1">
                        <div className="text-xs font-semibold text-cyan-200">
                          Función adaptativa y evolutiva
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          {activeEmotion.evolutionaryRole}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 gap-2.5">
                        <div className="rounded-xl p-3 bg-emerald-950/25 border border-emerald-400/25 space-y-1">
                          <div className="text-xs font-semibold text-emerald-300">
                            En equilibrio funcional
                          </div>
                          <p className="text-xs text-slate-200 leading-relaxed">
                            {activeEmotion.balanceInfo.healthy}
                          </p>
                        </div>

                        <div className="rounded-xl p-3 bg-amber-950/25 border border-amber-400/25 space-y-1">
                          <div className="text-xs font-semibold text-amber-300">
                            Cuando nos desregula
                          </div>
                          <p className="text-xs text-slate-200 leading-relaxed">
                            {activeEmotion.balanceInfo.excess}
                          </p>
                        </div>
                      </div>

                      <div
                        className="rounded-xl p-3 border space-y-1"
                        style={{
                          borderColor: `${activeEmotion.colorHex}50`,
                          backgroundColor: `${activeEmotion.colorHex}14`,
                        }}
                      >
                        <div className="text-xs font-semibold text-white">
                          Estrategia práctica de regulación
                        </div>
                        <p className="text-xs text-slate-200 leading-relaxed">
                          {activeEmotion.balanceInfo.regulationTip}
                        </p>
                      </div>

                      <div className="rounded-xl p-3 bg-indigo-950/30 border border-indigo-400/25 space-y-1">
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-indigo-300">
                          <Sparkles className="w-3.5 h-3.5 shrink-0" />
                          <span>Lo que aprendimos · Ser Funcional</span>
                        </div>
                        <p className="text-xs text-slate-200 leading-relaxed">
                          {activeEmotion.functionalLearning}
                        </p>
                      </div>
                    </div>
                  )}
                </>
              ) : showAllMap ? (
                <div className="space-y-3">
                  <h2 className="text-lg font-bold text-white">
                    Red Emocional Completa (8 Circuitos)
                  </h2>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    El modelo 3D muestra simultáneamente los 8 nodos principales del atlas emocional,
                    integrando redes subcorticales (amígdala, hipocampo, estriado) con redes
                    corticales (ínsula, prefrontal y TPJ).
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {EMOTIONS.map((emo) => (
                      <button
                        key={emo.id}
                        onClick={() => handleSelectAtlasEmotion(emo.id)}
                        className="text-left p-2.5 rounded-xl border border-slate-700/60 bg-slate-900/60 hover:border-cyan-400/40 transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-white">
                          <span
                            className="w-2 h-2 rounded-full"
                            style={{ backgroundColor: emo.colorHex }}
                          />
                          {emo.shortName}
                        </div>
                        <div className="text-[10px] text-slate-400 mt-0.5 truncate">
                          {emo.neurotransmitters.map((n) => n.name.split(' ')[0]).join(', ')}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <h2 className="text-lg font-bold text-white">Cerebro en Estado Basal</h2>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    El modelo anatómico 3D está en reposo translúcido. Selecciona cualquiera de las
                    8 emociones abajo para explorar su circuito neuroanatómico, su química
                    segregada paso a paso y cómo se relaciona con ser funcional.
                  </p>
                  <button
                    onClick={() => handleSelectAtlasEmotion('rabia')}
                    className="w-full py-2.5 px-4 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/40 text-cyan-100 text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    Ver ejemplo: Rabia (Adrenalina y Amígdala)
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              <p className="text-[10px] text-slate-400/75 pt-2 border-t border-slate-800">
                Habilidades para la Vida · Ser Funcional — Proyecto de Mao para mi docente y psicólogo, integrando neurociencia y regulación emocional.
              </p>
            </div>
          )}
        </aside>
      )}
    </div>
  );
}
