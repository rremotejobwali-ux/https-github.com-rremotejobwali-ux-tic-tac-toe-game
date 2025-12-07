export enum Player {
  X = 'X',
  O = 'O',
}

export type SquareValue = Player | null;

export interface WinInfo {
  winner: Player;
  line: number[];
}

export interface GameState {
  squares: SquareValue[];
  xIsNext: boolean;
  winner: WinInfo | null;
  isDraw: boolean;
}

export interface ScoreBoard {
  [Player.X]: number;
  [Player.O]: number;
  draws: number;
}