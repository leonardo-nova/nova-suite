'use client';

import { useEffect, useRef, useState } from 'react';
import { Play, Square, RotateCcw, Clock } from 'lucide-react';

export default function TimeTracker({ className = '' }: { className?: string }) {
  const [isRunning, setIsRunning] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Cargar tiempo guardado al iniciar
  useEffect(() => {
    const saved = localStorage.getItem('trackerTime');
    if (saved) setSeconds(Number(saved));
  }, []);

  // Guardar tiempo automáticamente cuando cambie
  useEffect(() => {
    localStorage.setItem('trackerTime', String(seconds));
  }, [seconds]);

  // Lógica del contador
  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning]);

  const toggleTimer = () => setIsRunning((prev) => !prev);

  const resetTimer = () => {
    setIsRunning(false);
    setSeconds(0);
    localStorage.removeItem('trackerTime');
  };

  const formatTime = (totalSeconds: number) => {
    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;
    return [hrs, mins, secs]
      .map((v) => (v < 10 ? `0${v}` : v))
      .join(':');
  };

  const [displayHrs, displayMins, displaySecs] = formatTime(seconds).split(':');

  return (
    <div className={`glass-panel p-6 h-full relative overflow-hidden group transition-all duration-500 hover:border-cyan-500/30 ${className}`}>
      {/* Brillo de fondo sutil */}
      <div className="absolute -right-10 -top-10 w-32 h-32 bg-cyan-500/10 blur-[50px] pointer-events-none group-hover:bg-cyan-500/20 transition-colors" />
      
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-400 flex items-center gap-2">
          <Clock size={16} /> Time Tracker
        </h3>
        <span className={`flex h-2 w-2 rounded-full ${isRunning ? 'bg-green-500 animate-pulse' : 'bg-slate-600'}`}></span>
      </div>
      
      <div className="flex flex-col items-center justify-center py-4">
        {/* Reloj Digital */}
        <div className="text-6xl font-black text-white tracking-tighter mb-2 flex items-baseline">
          {displayHrs}:{displayMins}:<span className="text-cyan-500">{displaySecs}</span>
        </div>
        <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-10">
          Proyecto Actual: <span className="text-slate-300">NovaSuite Dev</span>
        </p>
        
        {/* Controles */}
        <div className="flex gap-4 w-full">
          <button 
            onClick={toggleTimer}
            className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-sm transition-all active:scale-95 ${
              isRunning 
              ? 'bg-slate-800 text-white border border-white/10 hover:bg-slate-700' 
              : 'bg-white text-black hover:bg-cyan-400 shadow-[0_0_20px_rgba(255,255,255,0.1)]'
            }`}
          >
            {isRunning ? (
              <><Square size={16} className="fill-current" /> Pausar</>
            ) : (
              <><Play size={16} className="fill-current" /> Iniciar</>
            )}
          </button>

          <button 
            onClick={resetTimer}
            className="p-3 rounded-xl bg-slate-800/50 text-slate-400 border border-white/5 hover:text-red-400 hover:border-red-500/30 hover:bg-red-500/10 transition-all"
            title="Resetear"
          >
            <RotateCcw size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}