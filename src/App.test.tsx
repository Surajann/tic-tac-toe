import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import App from './App'

const cell = (row: number, col: number) =>
  screen.getByRole('button', { name: new RegExp(`baris ${row} kolom ${col}`, 'i') })

const board = () =>
  screen.getAllByRole('button', { name: /baris/i }).map((button) => button.textContent)

const status = () => screen.getByRole('status')

const play = async (user: ReturnType<typeof userEvent.setup>, coords: [number, number][]) => {
  for (const [row, col] of coords) await user.click(cell(row, col))
}

afterEach(() => vi.restoreAllMocks())

describe('App', () => {
  it('menampilkan judul dan status giliran yang diumumkan', () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: /tic-tac-toe vs ai/i })).toBeInTheDocument()
    expect(status()).toHaveTextContent(/giliranmu/i)
    expect(status()).toHaveAttribute('aria-live', 'polite')
  })

  it('menaruh X lalu AI membalas dengan O', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(cell(2, 2))
    expect(cell(2, 2)).toHaveTextContent('X')
    expect(screen.getAllByText('O')).toHaveLength(1)
  })

  it('mengumumkan langkah manusia dan langkah AI', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(cell(1, 1))
    expect(status()).toHaveTextContent(/kamu memilih baris 1 kolom 1/i)
    expect(status()).toHaveTextContent(/ai memilih baris \d kolom \d/i)
  })

  it('mengabaikan klik pada sel yang sudah terisi', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(cell(1, 1))
    const before = board()
    await user.click(cell(1, 1))
    expect(board()).toEqual(before)
  })

  it('menandai sel terisi sebagai aria-disabled', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(cell(1, 1))
    expect(cell(1, 1)).toHaveAttribute('aria-disabled', 'true')
    expect(cell(1, 2)).toHaveAttribute('aria-disabled', 'false')
  })

  it('mengabaikan klik ganda cepat', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.dblClick(cell(1, 1))
    expect(screen.getAllByText('X')).toHaveLength(1)
    expect(screen.getAllByText('O')).toHaveLength(1)
  })

  it('mengosongkan papan dan pengumuman lewat Main lagi', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(cell(1, 1))
    await user.click(screen.getByRole('button', { name: /main lagi/i }))
    expect(screen.queryAllByText('X')).toHaveLength(0)
    expect(screen.queryAllByText('O')).toHaveLength(0)
    expect(status()).toHaveTextContent(/^giliranmu$/i)
  })

  it('mengganti level di tengah permainan tetap jalan', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(cell(1, 1))
    await user.click(screen.getByRole('radio', { name: /mudah/i }))
    expect(screen.getByRole('radio', { name: /mudah/i })).toBeChecked()
    await user.click(cell(1, 2))
    expect(cell(1, 2)).toHaveTextContent('X')
    expect(screen.getAllByText('O')).toHaveLength(2)
  })

  it('bisa dimainkan dengan keyboard dan fokus tetap di papan', async () => {
    const user = userEvent.setup()
    render(<App />)
    cell(1, 1).focus()
    await user.keyboard('{Enter}')
    expect(cell(1, 1)).toHaveTextContent('X')
    expect(cell(1, 1)).toHaveFocus()
  })

  it('menyatakan seri saat papan penuh dan menolak klik setelahnya', async () => {
    const user = userEvent.setup()
    vi.spyOn(Math, 'random').mockReturnValue(0)
    render(<App />)
    await play(user, [
      [1, 1],
      [1, 2],
      [3, 1],
      [2, 3],
      [3, 3],
    ])
    expect(screen.getByText('Seri.')).toBeInTheDocument()
    const cells = screen.getAllByRole('button', { name: /baris/i })
    expect(cells.every((button) => button.getAttribute('aria-disabled') === 'true')).toBe(true)
    const before = board()
    await user.click(cell(2, 2))
    expect(board()).toEqual(before)
  })

  it('menyatakan kemenangan manusia dan menyorot garisnya', async () => {
    const user = userEvent.setup()
    vi.spyOn(Math, 'random').mockReturnValue(0.99)
    render(<App />)
    await user.click(screen.getByRole('radio', { name: /mudah/i }))
    await play(user, [
      [1, 1],
      [1, 2],
      [1, 3],
    ])
    expect(screen.getByText('Kamu menang!')).toBeInTheDocument()
    const cells = screen.getAllByRole('button', { name: /baris/i })
    expect(cells[0]).toHaveClass('board__cell--win')
    expect(cells[1]).toHaveClass('board__cell--win')
    expect(cells[2]).toHaveClass('board__cell--win')
  })

  it('menyatakan kemenangan AI', async () => {
    const user = userEvent.setup()
    vi.spyOn(Math, 'random').mockReturnValue(0.99)
    render(<App />)
    await user.click(screen.getByRole('radio', { name: /mudah/i }))
    await play(user, [
      [1, 1],
      [1, 2],
      [2, 1],
    ])
    expect(screen.getByText('AI menang.')).toBeInTheDocument()
  })
})
