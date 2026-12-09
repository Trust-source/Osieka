'use client'

import { useRef, useState } from 'react'
import { ArrowRight, ChevronRight } from 'lucide-react'

type LetterPuzzleProps = {
  answer: string
  hint: string
  hintOpen: boolean
  wrong: boolean
  onToggleHint: () => void
  onEdit: () => void
  onCheck: (answer: string) => void
}

export function LetterPuzzle({ answer, hint, hintOpen, wrong, onToggleHint, onEdit, onCheck }: LetterPuzzleProps) {
  const isGiven = (index: number) => index === 0 || (answer.length >= 6 && index === answer.length - 1)
  const [letters, setLetters] = useState(() => Array.from(answer, (letter, index) => isGiven(index) ? letter : ''))
  const inputs = useRef<Array<HTMLInputElement | null>>([])
  const editableIndexes = Array.from(answer, (_, index) => index).filter(index => !isGiven(index))

  function updateLetters(index: number, text: string) {
    const characters = text.toUpperCase().replace(/[^A-Z]/g, '').split('')
    if (text && characters.length === 0) return
    const next = [...letters]
    const start = editableIndexes.indexOf(index)
    if (characters.length === 0) next[index] = ''
    else characters.forEach((character, offset) => {
      const target = editableIndexes[start + offset]
      if (target !== undefined) next[target] = character
    })
    setLetters(next)
    onEdit()
    if (next.every(Boolean)) onCheck(next.join(''))
    const focusIndex = editableIndexes[Math.min(start + characters.length, editableIndexes.length - 1)]
    if (characters.length && focusIndex !== undefined) inputs.current[focusIndex]?.focus()
  }

  return (
    <form onSubmit={event => { event.preventDefault(); onCheck(letters.join('')) }}>
      <div className="answer-label"><span>FILL IN THE MISSING LETTERS</span><span>{answer.length} LETTERS</span></div>
      <div className="letter-tiles" role="group" aria-label="Answer letters" data-count={answer.length}>
        {Array.from(answer, (letter, index) => isGiven(index) ? (
          <span key={index} className="letter-tile letter-tile-given" aria-label={`Letter ${index + 1}: ${letter}, given`}>{letter}</span>
        ) : (
          <input
            key={index}
            ref={element => { inputs.current[index] = element }}
            className="letter-tile letter-tile-input"
            aria-label={`Letter ${index + 1} of ${answer.length}`}
            value={letters[index]}
            onChange={event => updateLetters(index, event.target.value)}
            onFocus={event => event.currentTarget.select()}
            onPaste={event => { event.preventDefault(); updateLetters(index, event.clipboardData.getData('text')) }}
            onKeyDown={event => {
              const position = editableIndexes.indexOf(index)
              if (event.key === 'Backspace' && !letters[index] && position > 0) {
                event.preventDefault()
                inputs.current[editableIndexes[position - 1]]?.focus()
              } else if (event.key === 'ArrowLeft' && position > 0) {
                event.preventDefault()
                inputs.current[editableIndexes[position - 1]]?.focus()
              } else if (event.key === 'ArrowRight' && position < editableIndexes.length - 1) {
                event.preventDefault()
                inputs.current[editableIndexes[position + 1]]?.focus()
              }
            }}
            maxLength={1}
            autoCapitalize="characters"
            autoComplete="off"
            spellCheck={false}
          />
        ))}
      </div>
      <div className="puzzle-actions">
        <button className="puzzle-check" type="submit">CHECK ANSWER <ArrowRight size={16} /></button>
        <span className="error" role="status">{wrong ? 'Not quite. Try again.' : ''}</span>
      </div>
      <div className="form-bottom"><button type="button" className="hint-button" onClick={onToggleHint}>{hintOpen ? 'HIDE HINT' : 'NEED A HINT?'} <ChevronRight size={14} /></button></div>
      {hintOpen && <p className="hint-text">{hint}</p>}
    </form>
  )
}
