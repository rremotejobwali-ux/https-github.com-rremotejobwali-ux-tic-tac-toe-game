import React from 'react';
import { Player, ScoreBoard as ScoreBoardType } from '../types';
import { XIcon, OIcon } from './Icons';

interface ScoreBoardProps {
  scores: ScoreBoardType;
  currentPlayer: Player;
}

const ScoreBoard: React.FC<ScoreBoardProps> = ({ scores, currentPlayer }) => {
  return (
    <div className="flex justify-center gap-4 sm:gap-8 w-full max-w-md px-4">
      {/* Player X Score */}
      <div className={`
        flex flex-col items-center p-4 rounded-xl border-2 transition-all duration-300 w-1/3
        ${currentPlayer === Player.X ? 'border-cyan-400 bg-cyan-950/30 shadow-[0_0_15px_rgba(34,211,238,0.2)]' : 'border-slate-800 bg-slate-900/50 opacity-70'}
      `}>
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-slate-400">Player 1</span>
        </div>
        <XIcon className="w-6 h-6 sm:w-8 sm:h-8 text-cyan-400 mb-2" />
        <span className="text-2xl sm:text-3xl font-bold text-white">{scores[Player.X]}</span>
      </div>

       {/* Draws */}
       <div className="flex flex-col items-center justify-center p-2 w-1/4">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Draws</span>
        <span className="text-xl sm:text-2xl font-bold text-slate-400">{scores.draws}</span>
      </div>

      {/* Player O Score */}
      <div className={`
        flex flex-col items-center p-4 rounded-xl border-2 transition-all duration-300 w-1/3
        ${currentPlayer === Player.O ? 'border-fuchsia-400 bg-fuchsia-950/30 shadow-[0_0_15px_rgba(232,121,249,0.2)]' : 'border-slate-800 bg-slate-900/50 opacity-70'}
      `}>
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-slate-400">Player 2</span>
        </div>
        <OIcon className="w-6 h-6 sm:w-8 sm:h-8 text-fuchsia-400 mb-2" />
        <span className="text-2xl sm:text-3xl font-bold text-white">{scores[Player.O]}</span>
      </div>
    </div>
  );
};

export default ScoreBoard;