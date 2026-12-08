import { describe, expect, it } from 'vitest'
import { applyMove, emptyBoard, legalMoves, winner } from './game'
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
    expect(chooseMove(xThreat, 'X', 'sedang', sequence(0.1, 0.99))).toBe(2)
  })

  it('sulit selalu optimal', () => {
    expect(chooseMove(xThreat, 'X', 'sulit', () => 0.99)).toBe(2)
  })
})

describe('level sulit tidak terkalahkan', () => {
  const rng = () => 0

  const explore = (board: Board) => {
    expect(winner(board)).not.toBe('X')
    if (winner(board) || legalMoves(board).length === 0) return
    for (const move of legalMoves(board)) {
      const afterHuman = applyMove(board, move, 'X')
      expect(winner(afterHuman)).not.toBe('X')
      if (winner(afterHuman) || legalMoves(afterHuman).length === 0) continue
      const reply = chooseMove(afterHuman, 'O', 'sulit', rng)
      const afterAi = applyMove(afterHuman, reply, 'O')
      expect(winner(afterAi)).not.toBe('X')
      explore(afterAi)
    }
  }

  it('semua strategi manusia berakhir seri atau kalah', () => {
    explore(emptyBoard)
  })
})
