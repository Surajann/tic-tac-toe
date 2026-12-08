import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { Board } from './Board'
import type { Board as BoardState } from '../engine/game'

describe('Board', () => {
  it('merender sembilan tombol dengan label posisi dan isi sel', () => {
    const board: BoardState = ['X', ...Array(8).fill(null)]
    render(<Board board={board} line={null} disabled={false} onPlay={vi.fn()} />)
    expect(screen.getAllByRole('button')).toHaveLength(9)
    expect(screen.getByRole('button', { name: 'Baris 1 kolom 1, X' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Baris 1 kolom 2, kosong' })).toBeInTheDocument()
  })

  it('menandai tiga sel pemenang', () => {
    const board: BoardState = ['X', 'X', 'X', null, 'O', null, 'O', null, null]
    render(<Board board={board} line={[0, 1, 2]} disabled onPlay={vi.fn()} />)
    const cells = screen.getAllByRole('button')
    expect(cells[0]).toHaveClass('board__cell--win')
    expect(cells[1]).toHaveClass('board__cell--win')
    expect(cells[3]).not.toHaveClass('board__cell--win')
  })

  it('menonaktifkan tombol tanpa melepas fokus dari papan', () => {
    const board: BoardState = ['X', ...Array(8).fill(null)]
    render(<Board board={board} line={null} disabled onPlay={vi.fn()} />)
    const cells = screen.getAllByRole('button')
    expect(cells.every((button) => button.getAttribute('aria-disabled') === 'true')).toBe(true)
    expect(cells[1].hasAttribute('disabled')).toBe(false)
  })
})
