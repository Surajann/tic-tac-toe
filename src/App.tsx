import { useState } from 'react'
import type { ReactElement } from 'react'
import { applyMove, emptyBoard, legalMoves, winLine } from './engine/game'
import { chooseMove } from './engine/minimax'
import type { Difficulty } from './engine/minimax'
import { Board, cellLabel } from './components/Board'

const DIFFICULTIES: { value: Difficulty; label: string }[] = [
  { value: 'mudah', label: 'Mudah' },
  { value: 'sedang', label: 'Sedang' },
  { value: 'sulit', label: 'Sulit' },
]

export default function App(): ReactElement {
  const [board, setBoard] = useState(emptyBoard)
  const [difficulty, setDifficulty] = useState<Difficulty>('sulit')
  const [announcement, setAnnouncement] = useState('')

  const line = winLine(board)
  const finished = line !== null || legalMoves(board).length === 0
  const status = line
    ? board[line[0]] === 'X'
      ? 'Kamu menang!'
      : 'AI menang.'
    : finished
      ? 'Seri.'
      : 'Giliranmu'

  const play = (index: number) => {
    if (finished || board[index] !== null) return
    let next = applyMove(board, index, 'X')
    let message = `Kamu memilih ${cellLabel(index)}.`
    if (!winLine(next) && legalMoves(next).length > 0) {
      const reply = chooseMove(next, 'O', difficulty)
      next = applyMove(next, reply, 'O')
      message += ` AI memilih ${cellLabel(reply)}.`
    }
    setBoard(next)
    setAnnouncement(message)
  }

  const restart = () => {
    setBoard(emptyBoard)
    setAnnouncement('')
  }

  return (
    <div className="app">
      <header className="app__header">
        <h1>Tic-Tac-Toe vs AI</h1>
        <p>
          Kamu X, AI O. Coba kalahkan AI di level mudah atau sedang — level sulit tidak bisa
          dikalahkan.
        </p>
      </header>
      <main>
        <p className="app__status" role="status" aria-live="polite">
          <span className="app__status-text" key={status}>
            {status}
          </span>
          <span className="sr-only">{announcement}</span>
        </p>
        <Board board={board} line={line} disabled={finished} onPlay={play} />
        <fieldset className="levels">
          <legend>Kesulitan</legend>
          {DIFFICULTIES.map((item) => (
            <label className="levels__option" key={item.value}>
              <input
                type="radio"
                name="difficulty"
                value={item.value}
                checked={difficulty === item.value}
                onChange={() => setDifficulty(item.value)}
              />
              {item.label}
            </label>
          ))}
        </fieldset>
        <button type="button" className="button" onClick={restart}>
          Main lagi
        </button>
      </main>
    </div>
  )
}
