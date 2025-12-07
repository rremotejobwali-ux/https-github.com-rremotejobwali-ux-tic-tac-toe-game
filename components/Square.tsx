import React from 'react';
import { Player, SquareValue } from '../types';
import { XIcon, OIcon } from './Icons';

interface SquareProps {
  value: SquareValue;
  onClick: () => void;
  isWinningSquare: boolean;
  disabled: boolean;
}

const Square: React.FC<SquareProps> = ({ value, onClick, isWinningSquare, disabled }) => {
  return (
    <button
      className={`
        relative flex items-center justify-center h-24 w-24 sm:h-28 sm:w-28 md:h-32 md:w-32 
        bg-slate-800/50 backdrop-blur-sm border-2 rounded-xl text-4xl sm:text-5xl md:text-6xl
        transition-all duration-300 ease-out transform
        ${!value && !disabled ? 'hover:bg-slate-700/50 hover:scale-[1.02] cursor-pointer' : ''}
        ${value ? 'cursor-default' : ''}
        ${isWinningSquare ? 'border-amber-400 bg-amber-400/10 shadow-[0_0_20px_rgba(251,191,36,0.3)]' : 'border-slate-700'}
        ${disabled && !isWinningSquare ? 'opacity-80' : ''}
      `}
      onClick={onClick}
      disabled={disabled || value !== null}
      aria-label={value ? `Square occupied by ${value}` : "Empty square"}
    >
      <div className={`transition-all duration-500 transform ${value ? 'scale-100 opacity-100' : 'scale-50 opacity-0'}`}>
        {value === Player.X && (
          <XIcon className={`w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 text-cyan-400 ${isWinningSquare ? 'neon-text' : ''}`} />
        )}
        {value === Player.O && (
          <OIcon className={`w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 text-fuchsia-400 ${isWinningSquare ? 'neon-text' : ''}`} />
        )}
      </div>
    </button>
  );
};

export default Square;