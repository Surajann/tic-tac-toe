import { describe, expect, it } from 'vitest'
import { applyMove, emptyBoard, legalMoves, winLine, winner } from './game'
import type { Board } from './game'

describe('winLine', () => {
  it('mendeteksi baris horizontal', () => {
    const board: Board = ['X', 'X', 'X', null, 'O', null, 'O', null, null]
    expect(winLine(board)).toEqual([0, 1, 2])
  })

  it('mendeteksi kolom dan diagonal', () => {
    const column: Board = ['O', 'X', null, 'O', 'X', null, 'O', null, 'X']
    const diagonal: Board = ['X', 'O', null, 'O', 'X', null, null, null, 'X']
    const antiDiagonal: Board = [null, null, 'X', null, 'X', null, 'X', null, null]
    expect(winLine(column)).toEqual([0, 3, 6])
    expect(winLine(diagonal)).toEqual([0, 4, 8])
    expect(winLine(antiDiagonal)).toEqual([2, 4, 6])
  })

  it('mengembalikan null saat belum ada pemenang', () => {
    expect(winLine(emptyBoard)).toBeNull()
  })
})

describe('winner', () => {
  it('mengembalikan pemain yang menang', () => {
    const board: Board = ['O', 'O', 'O', 'X', 'X', null, null, null, null]
    expect(winner(board)).toBe('O')
  })

  it('mengembalikan null pada papan penuh tanpa pemenang', () => {
    const draw: Board = ['X', 'O', 'X', 'X', 'O', 'O', 'O', 'X', 'X']
    expect(winner(draw)).toBeNull()
    expect(legalMoves(draw)).toEqual([])
  })
})

describe('applyMove', () => {
  it('mengisi sel tanpa mengubah papan asal', () => {
    const next = applyMove(emptyBoard, 4, 'X')
    expect(next[4]).toBe('X')
    expect(emptyBoard[4]).toBeNull()
  })

  it('mengembalikan semua indeks kosong', () => {
    const board: Board = ['X', null, 'O', null, 'X', null, null, 'O', null]
    expect(legalMoves(board)).toEqual([1, 3, 5, 6, 8])
  })
})
