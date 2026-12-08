import { applyMove, legalMoves, winner } from './game'
import type { Board, Player } from './game'

export type Difficulty = 'mudah' | 'sedang' | 'sulit'

function other(player: Player): Player {
  return player === 'X' ? 'O' : 'X'
}

function evaluate(board: Board, turn: Player, root: Player): number {
  const w = winner(board)
  if (w !== null) return w === root ? 1 : -1
  const moves = legalMoves(board)
  if (moves.length === 0) return 0
  const values = moves.map((move) => evaluate(applyMove(board, move, turn), other(turn), root))
  return turn === root ? Math.max(...values) : Math.min(...values)
}

export function bestMoves(board: Board, player: Player): number[] {
  const moves = legalMoves(board)
  const scores = moves.map((move) =>
    evaluate(applyMove(board, move, player), other(player), player),
  )
  const best = Math.max(...scores)
  return moves.filter((_, index) => scores[index] === best)
}

function pick(items: number[], rng: () => number): number {
  return items[Math.floor(rng() * items.length)]
}

export function chooseMove(
  board: Board,
  player: Player,
  difficulty: Difficulty,
  rng: () => number = Math.random,
): number {
  const moves = legalMoves(board)
  if (moves.length === 0) throw new Error('tidak ada langkah legal')
  if (difficulty === 'mudah') return pick(moves, rng)
  if (difficulty === 'sedang' && rng() >= 0.5) return pick(moves, rng)
  return pick(bestMoves(board, player), rng)
}
