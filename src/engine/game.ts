export type Player = 'X' | 'O'
export type Cell = Player | null
export type Board = readonly Cell[]

export const WIN_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
] as const

export const emptyBoard: Board = Array(9).fill(null)

export function winLine(board: Board): readonly [number, number, number] | null {
  for (const line of WIN_LINES) {
    const [a, b, c] = line
    if (board[a] && board[a] === board[b] && board[a] === board[c]) return line
  }
  return null
}

export function winner(board: Board): Player | null {
  const line = winLine(board)
  return line ? board[line[0]] : null
}

export function legalMoves(board: Board): number[] {
  return board.flatMap((cell, index) => (cell === null ? [index] : []))
}

export function applyMove(board: Board, index: number, player: Player): Board {
  if (index < 0 || index > 8) throw new RangeError(`indeks di luar papan: ${index}`)
  if (board[index] !== null) throw new Error(`sel sudah terisi: ${index}`)
  return board.toSpliced(index, 1, player)
}
