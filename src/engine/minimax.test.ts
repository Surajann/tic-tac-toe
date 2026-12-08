import { describe, expect, it } from 'vitest'
import { applyMove, emptyBoard, legalMoves } from './game'
import { bestMoves, chooseMove } from './minimax'
import type { Board } from './game'

const sequence = (...values: number[]) => {
  let index = 0
  return () => values[index++ % values.length]
}

// X di 0,1 dan O di 3,4: X menang dengan 2.
const xThreat: Board = ['X', 'X', null, 'O', 'O', null, null, null, null]
// O di 4,8 dan X di 0,1: O harus memblokir 2.
const oMustBlock: Board = ['X', 'X', null, null, 'O', null, null, null, 'O']

describe('bestMoves', () => {
  it('mengambil kemenangan langsung', () => {
    expect(bestMoves(xThreat, 'X')).toEqual([2])
    expect(chooseMove(xThreat, 'X', 'sulit')).toBe(2)
  })

  it('memblokir lawan yang hampir menang', () => {
    expect(bestMoves(oMustBlock, 'O')).toEqual([2])
    expect(chooseMove(oMustBlock, 'O', 'sulit')).toBe(2)
  })

  it('memilih langkah optimal yang berbeda saat seri', () => {
    const first = chooseMove(emptyBoard, 'X', 'sulit', () => 0)
    const last = chooseMove(emptyBoard, 'X', 'sulit', () => 0.99)
    expect(bestMoves(emptyBoard, 'X')).toContain(first)
    expect(bestMoves(emptyBoard, 'X')).toContain(last)
    expect(first).not.toBe(last)
  })
})

describe('chooseMove per level', () => {
  it('mudah memilih langkah acak, bukan langkah optimal', () => {
    expect(chooseMove(xThreat, 'X', 'mudah', () => 0.99)).toBe(8)
  })

  it('sedang blunder saat rng >= 0.5 dan optimal saat rng < 0.5', () => {
    expect(chooseMove(xThreat, 'X', 'sedang', sequence(0.9, 0.99))).toBe(8)
    expect(chooseMove(xThreat, 'X', 'sedang', sequence(0.3, 0.99))).toBe(2)
  })

  it('sulit selalu optimal', () => {
    expect(chooseMove(xThreat, 'X', 'sulit', () => 0.99)).toBe(2)
  })
})

describe('level sulit tidak terkalahkan', () => {
  // Tabel terpisah dari implementasi: kalau satu garis hilang dari WIN_LINES,
  // minimax dan pemeriksaan bawaan ikut buta, jadi tes ini tidak boleh memakainya.
  const LINES = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ]

  const winnerOf = (board: Board) => {
    for (const [a, b, c] of LINES) {
      if (board[a] && board[a] === board[b] && board[a] === board[c]) return board[a]
    }
    return null
  }

  const explore = (board: Board) => {
    expect(winnerOf(board)).not.toBe('X')
    if (winnerOf(board) || legalMoves(board).length === 0) return
    for (const move of legalMoves(board)) {
      const afterHuman = applyMove(board, move, 'X')
      expect(winnerOf(afterHuman)).not.toBe('X')
      if (winnerOf(afterHuman) || legalMoves(afterHuman).length === 0) continue
      for (const reply of bestMoves(afterHuman, 'O')) {
        const afterAi = applyMove(afterHuman, reply, 'O')
        expect(winnerOf(afterAi)).not.toBe('X')
        explore(afterAi)
      }
    }
  }

  it('semua strategi manusia dan semua balasan optimal berakhir seri atau kalah', () => {
    explore(emptyBoard)
  })
})
