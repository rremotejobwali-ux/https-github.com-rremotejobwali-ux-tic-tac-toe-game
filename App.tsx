import React, { useState, useEffect, useCallback } from 'react';
import { Player, GameState, ScoreBoard as ScoreBoardType } from './types';
import Square from './components/Square';
import ScoreBoard from './components/ScoreBoard';
import { calculateWinner, checkDraw } from './utils/gameLogic';
import { RefreshIcon, TrophyIcon } from './components/Icons';

const INITIAL_SCORES: ScoreBoardType = {
  [Player.X]: 0,
  [Player.O]: 0,
  draws: 0,
};

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    squares: Array(9).fill(null),
    xIsNext: true,
    winner: null,
    isDraw: false,
  });

  const [scores, setScores] = useState<ScoreBoardType>(INITIAL_SCORES);
  const [isResetting, setIsResetting] = useState(false);

  // Update scores when game ends
  useEffect(() => {
    if (gameState.winner) {
      setScores(prev => ({
        ...prev,
        [gameState.winner!.winner]: prev[gameState.winner!.winner] + 1
      }));
    } else if (gameState.isDraw) {
      setScores(prev => ({
        ...prev,
        draws: prev.draws + 1
      }));
    }
  }, [gameState.winner, gameState.isDraw]);

  const handleSquareClick = useCallback((i: number) => {
    if (gameState.squares[i] || gameState.winner || gameState.isDraw) {
      return;
    }

    const nextSquares = gameState.squares.slice();
    nextSquares[i] = gameState.xIsNext ? Player.X : Player.O;

    const winner = calculateWinner(nextSquares);
    const isDraw = !winner && checkDraw(nextSquares);

    setGameState({
      squares: nextSquares,
      xIsNext: !gameState.xIsNext,
      winner: winner,
      isDraw: isDraw,
    });
  }, [gameState.squares, gameState.xIsNext, gameState.winner, gameState.isDraw]);

  const resetGame = () => {
    setIsResetting(true);
    // Add a small delay for animation feel
    setTimeout(() => {
      setGameState({
        squares: Array(9).fill(null),
        xIsNext: true, // Winner usually starts? Let's stick to X starts for simplicity, or alternate. Simple is X starts.
        winner: null,
        isDraw: false,
      });
      setIsResetting(false);
    }, 300);
  };

  const currentPlayer = gameState.xIsNext ? Player.X : Player.O;
  
  // Dynamic status message
  let status;
  if (gameState.winner) {
    status = (
      <div className="flex items-center gap-3 text-amber-400 animate-bounce">
        <TrophyIcon className="w-8 h-8" />
        <span>Winner: Player {gameState.winner.winner === Player.X ? '1' : '2'}!</span>
      </div>
    );
  } else if (gameState.isDraw) {
    status = <span className="text-slate-400">It's a Draw!</span>;
  } else {
    status = (
      <div className="flex items-center gap-2">
        <span className="text-slate-400">Current Turn:</span>
        <span className={`font-bold ${gameState.xIsNext ? 'text-cyan-400' : 'text-fuchsia-400'}`}>
          Player {gameState.xIsNext ? '1' : '2'}
        </span>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      
      {/* Header */}
      <header className="mb-8 text-center space-y-2">
        <h1 className="text-4xl md:text-5xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-400 filter drop-shadow-lg">
          NEON TIC-TAC-TOE
        </h1>
        <p className="text-slate-500 text-sm font-medium tracking-wide uppercase">Two Player Edition</p>
      </header>

      {/* Score Board */}
      <div className="mb-8 w-full max-w-md">
        <ScoreBoard scores={scores} currentPlayer={currentPlayer} />
      </div>

      {/* Game Status Message */}
      <div className="h-12 mb-6 text-xl sm:text-2xl font-bold flex items-center justify-center">
        {status}
      </div>

      {/* Game Board */}
      <div className="relative">
        <div className="grid grid-cols-3 gap-3 p-3 bg-slate-800/30 rounded-2xl backdrop-blur-md shadow-2xl border border-slate-700/50">
          {gameState.squares.map((square, i) => (
            <Square
              key={i}
              value={square}
              onClick={() => handleSquareClick(i)}
              isWinningSquare={gameState.winner?.line.includes(i) ?? false}
              disabled={!!gameState.winner || (gameState.isDraw && !gameState.winner)}
            />
          ))}
        </div>
        
        {/* Decorative elements behind the board */}
        <div className="absolute -z-10 top-0 left-0 w-full h-full bg-cyan-500/5 rounded-full blur-3xl transform -translate-x-10 -translate-y-10"></div>
        <div className="absolute -z-10 bottom-0 right-0 w-full h-full bg-fuchsia-500/5 rounded-full blur-3xl transform translate-x-10 translate-y-10"></div>
      </div>

      {/* Controls */}
      <div className="mt-10">
        <button
          onClick={resetGame}
          className={`
            flex items-center gap-2 px-8 py-3 rounded-full font-bold text-white shadow-lg 
            transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl
            ${gameState.winner || gameState.isDraw 
              ? 'bg-gradient-to-r from-amber-500 to-orange-600 shadow-orange-500/20' 
              : 'bg-slate-800 hover:bg-slate-700 border border-slate-700'}
            ${isResetting ? 'scale-95 opacity-80' : ''}
          `}
        >
          <RefreshIcon className={`w-5 h-5 ${isResetting ? 'animate-spin' : ''}`} />
          {gameState.winner || gameState.isDraw ? 'Play Again' : 'Restart Game'}
        </button>
      </div>

    </div>
  );
};

export default App;