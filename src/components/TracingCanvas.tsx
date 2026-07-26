import React, { useRef, useState, useEffect } from 'react';
import { RefreshCw, CheckCircle, Volume2 } from 'lucide-react';
import { playSuccessChime } from '../utils/soundEffects';
import { speakText } from '../utils/speech';
import { Language } from '../types';

interface TracingCanvasProps {
  letterUpper: string;
  letterLower: string;
  lang: Language;
}

export const TracingCanvas: React.FC<TracingCanvasProps> = ({ letterUpper, letterLower, lang }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [activeCase, setActiveCase] = useState<'upper' | 'lower'>('upper');
  const [traced, setTraced] = useState(false);

  const displayLetter = activeCase === 'upper' ? letterUpper : letterLower;

  useEffect(() => {
    clearCanvas();
  }, [displayLetter]);

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setTraced(false);

    // Draw background guideline letter
    ctx.font = 'bold 130px "Comic Sans MS", cursive, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#e2e8f0'; // Light grey outline
    ctx.fillText(displayLetter, canvas.width / 2, canvas.height / 2);

    // Draw dashed guide line
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#cbd5e1';
    ctx.setLineDash([8, 8]);
    ctx.strokeText(displayLetter, canvas.width / 2, canvas.height / 2);
    ctx.setLineDash([]);
  };

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    setIsDrawing(true);
    draw(e);
  };

  const stopDrawing = () => {
    if (isDrawing && !traced) {
      setTraced(true);
      playSuccessChime();
      speakText(`Great job tracing letter ${displayLetter}!`, lang);
    }
    setIsDrawing(false);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    let clientX = 0;
    let clientY = 0;

    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#4f46e5'; // Colorful Indigo stroke

    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  return (
    <div className="flex flex-col items-center bg-white p-4 rounded-2xl shadow-md border-2 border-indigo-100 max-w-sm mx-auto">
      <div className="flex items-center justify-between w-full mb-3">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveCase('upper')}
            className={`px-3 py-1 text-sm font-bold rounded-lg transition ${
              activeCase === 'upper' ? 'bg-indigo-600 text-white shadow' : 'bg-slate-100 text-slate-700'
            }`}
          >
            Capital ({letterUpper})
          </button>
          <button
            onClick={() => setActiveCase('lower')}
            className={`px-3 py-1 text-sm font-bold rounded-lg transition ${
              activeCase === 'lower' ? 'bg-indigo-600 text-white shadow' : 'bg-slate-100 text-slate-700'
            }`}
          >
            Small ({letterLower})
          </button>
        </div>

        <button
          onClick={() => speakText(`${displayLetter}`, lang)}
          className="p-2 bg-amber-100 text-amber-700 hover:bg-amber-200 rounded-full transition"
          title="Listen Letter"
        >
          <Volume2 className="w-5 h-5" />
        </button>
      </div>

      <div className="relative border-4 border-dashed border-indigo-200 rounded-2xl bg-amber-50/50 touch-none">
        <canvas
          ref={canvasRef}
          width={220}
          height={200}
          onMouseDown={startDrawing}
          onMouseUp={stopDrawing}
          onMouseMove={draw}
          onTouchStart={startDrawing}
          onTouchEnd={stopDrawing}
          onTouchMove={draw}
          className="cursor-crosshair rounded-xl"
        />
        {traced && (
          <div className="absolute top-2 right-2 bg-emerald-500 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1 shadow animate-bounce">
            <CheckCircle className="w-3.5 h-3.5" /> Well Done!
          </div>
        )}
      </div>

      <div className="flex items-center justify-between w-full mt-3">
        <p className="text-xs text-slate-500 font-medium">Trace over the letter outline</p>
        <button
          onClick={clearCanvas}
          className="flex items-center gap-1 px-3 py-1.5 bg-slate-100 text-slate-700 rounded-lg text-xs font-bold hover:bg-slate-200 transition"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Reset
        </button>
      </div>
    </div>
  );
};
