import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import App from './App'

const cell = (row: number, col: number) =>
  screen.getByRole('button', { name: new RegExp(`baris ${row} kolom ${col}`, 'i') })

describe('App', () => {
  it('menampilkan judul dan status giliran', () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: /tic-tac-toe vs ai/i })).toBeInTheDocument()
    expect(screen.getByText(/giliranmu/i)).toBeInTheDocument()
  })

  it('menaruh X lalu AI membalas dengan O', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(cell(2, 2))
    expect(cell(2, 2)).toHaveTextContent('X')
    expect(screen.getAllByText('O')).toHaveLength(1)
  })

  it('mengabaikan klik pada sel yang sudah terisi', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(cell(1, 1))
    const before = screen.getAllByRole('button').map((button) => button.textContent)
    await user.click(cell(1, 1))
    expect(screen.getAllByRole('button').map((button) => button.textContent)).toEqual(before)
  })

  it('mengabaikan klik ganda cepat', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.dblClick(cell(1, 1))
    expect(screen.getAllByText('X')).toHaveLength(1)
    expect(screen.getAllByText('O')).toHaveLength(1)
  })

  it('mengosongkan papan lewat Main lagi', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(cell(1, 1))
    await user.click(screen.getByRole('button', { name: /main lagi/i }))
    expect(screen.queryAllByText('X')).toHaveLength(0)
    expect(screen.queryAllByText('O')).toHaveLength(0)
    expect(screen.getByText(/giliranmu/i)).toBeInTheDocument()
  })

  it('mengganti level di tengah permainan tetap jalan', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(cell(1, 1))
    await user.click(screen.getByRole('radio', { name: /mudah/i }))
    await user.click(cell(1, 2))
    expect(cell(1, 2)).toHaveTextContent('X')
    expect(screen.getAllByText('O')).toHaveLength(2)
  })

  it('bisa dimainkan dengan keyboard', async () => {
    const user = userEvent.setup()
    render(<App />)
    cell(1, 1).focus()
    await user.keyboard('{Enter}')
    expect(cell(1, 1)).toHaveTextContent('X')
  })
})
