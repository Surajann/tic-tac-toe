import type { ReactElement } from 'react'
import type { Board as BoardState } from '../engine/game'

type BoardProps = {
  board: BoardState
  line: readonly [number, number, number] | null
  disabled: boolean
  onPlay: (index: number) => void
}

export function cellLabel(index: number): string {
  return `Baris ${Math.floor(index / 3) + 1} kolom ${(index % 3) + 1}`
}

export function Board({ board, line, disabled, onPlay }: BoardProps): ReactElement {
  return (
    <div className="board" role="group" aria-label="Papan tic-tac-toe">
      {board.map((cell, index) => {
        const winning = line?.includes(index) ?? false
        return (
          <button
            key={index}
            type="button"
            className={winning ? 'board__cell board__cell--win' : 'board__cell'}
            aria-disabled={disabled || cell !== null}
            onClick={() => onPlay(index)}
            aria-label={`${cellLabel(index)}${cell ? `, ${cell}` : ', kosong'}`}
          >
            {cell && <span className="board__mark">{cell}</span>}
          </button>
        )
      })}
    </div>
  )
}
