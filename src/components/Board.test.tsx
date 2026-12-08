import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { Board } from './Board'
import type { Board as BoardState } from '../engine/game'

describe('Board', () => {
  it('merender sembilan tombol dengan label posisi', () => {
    render(<Board board={Array(9).fill(null)} line={null} disabled={false} onPlay={vi.fn()} />)
    expect(screen.getAllByRole('button')).toHaveLength(9)
    expect(screen.getByRole('button', { name: /baris 1 kolom 1/i })).toBeInTheDocument()
  })

  it('menandai tiga sel pemenang', () => {
    const board: BoardState = ['X', 'X', 'X', null, 'O', null, 'O', null, null]
    render(<Board board={board} line={[0, 1, 2]} disabled onPlay={vi.fn()} />)
    const cells = screen.getAllByRole('button')
    expect(cells[0]).toHaveClass('board__cell--win')
    expect(cells[1]).toHaveClass('board__cell--win')
    expect(cells[3]).not.toHaveClass('board__cell--win')
  })

  it('menonaktifkan tombol saat permainan selesai', () => {
    render(<Board board={Array(9).fill(null)} line={null} disabled onPlay={vi.fn()} />)
    expect(screen.getAllByRole('button').every((button) => button.hasAttribute('disabled'))).toBe(true)
  })
})
