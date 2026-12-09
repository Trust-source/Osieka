'use client'

import { useState } from 'react'
import { ArrowDownRight, ArrowLeft, ArrowRight, Check, Church, Feather, Heart, LockKeyhole, MapPin, MoonStar, Soup, Sparkles } from 'lucide-react'
import { LetterPuzzle } from './letter-puzzle'

const questions = [
  { question: 'What is your name?', answer: 'OSIEKA', hint: 'It belongs to the most beautiful girl in the whole world.', visual: 'heart' },
  { question: 'You are my?', answer: 'POOKIE', hint: 'Favourite human.', visual: 'heart' },
  { question: 'Where did we first meet?', answer: 'SAHECO', hint: 'A little trip down memory lane.', visual: 'place' },
  { question: "You once said I'm your...", answer: 'POET', hint: "I'll always be here to speak to your heart, not just your ears.", visual: 'feather' },
  { question: "You're the mother of...", answer: 'DARKNESS', hint: 'Since black is the only colour that makes sense to you.', visual: 'moon' },
  { question: 'We both love who so much?', answer: 'JESUS', hint: 'The one who holds our story together.', visual: 'church' },
  { question: 'You love pounded yam and...', answer: 'EFO', hint: 'A warm bowl of it, just like your heart.', visual: 'soup' },
]

type Screen = 'welcome' | 'game' | 'unlocked' | 'letter' | 'response' | 'ending'

const responses = ['Yes', 'Maybe', 'Let me pray first', 'Not sure', 'No']

function MemoryVisual({ kind }: { kind: string }) {
  const icon = kind === 'place' ? <MapPin size={27} /> :
    kind === 'feather' ? <Feather size={27} /> :
    kind === 'moon' ? <MoonStar size={27} /> :
    kind === 'church' ? <Church size={27} /> :
    kind === 'soup' ? <Soup size={27} /> :
    <Heart size={27} />

  return (
    <div className="memory-visual" aria-hidden="true">
      <span className="memory-visual-ring memory-visual-ring-one" />
      <span className="memory-visual-ring memory-visual-ring-two" />
      <span className="memory-visual-icon">{icon}</span>
    </div>
  )
}

export function Experience() {
  const [screen, setScreen] = useState<Screen>('welcome')
  const [level, setLevel] = useState(0)
  const [hintOpen, setHintOpen] = useState(false)
  const [status, setStatus] = useState<'idle' | 'wrong' | 'correct'>('idle')
  const [choice, setChoice] = useState('')
  const current = questions[level]

  function checkAnswer(answer: string) {
    if (answer === current.answer) setStatus('correct')
    else setStatus('wrong')
  }

  function nextLevel() {
    setHintOpen(false)
    setStatus('idle')
    if (level === questions.length - 1) setScreen('unlocked')
    else setLevel(level + 1)
  }

  const PHONE = '2348144063069' // country code + number, digits only

const whatsapp = `https://wa.me/${PHONE}?text=${encodeURIComponent(`Hi Osaoye, I completed our little game. My answer is: ${choice}.`)}`

  return (
    <main className="experience">
      <header className="topbar shell">
        <button className="brand" onClick={() => setScreen('welcome')} aria-label="Return to the beginning"><span className="brand-mark">O<span>.</span></span><span className="brand-divider" /><span className="brand-label">A LITTLE SOMETHING<br />FOR OSIEKA</span></button>
        <div className="top-right"><span className="status-dot" /> MADE WITH INTENTION <span className="top-slash">/</span> <span className="top-number">2026</span></div>
      </header>

      {screen === 'welcome' && <section className="welcome shell">
        <div className="welcome-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> AN EXPERIENCE MADE FOR YOU</div>
          <h1>Some things are<br /><em>worth finding.</em></h1>
          <p className="intro">Hey Osieka. I made you a little something.<br className="desktop-only" /> Seven memories, one question, and a whole lot of heart.</p>
          <button className="primary-button" onClick={() => setScreen('game')}>LET&apos;S BEGIN <ArrowRight size={17} /></button>
          <div className="welcome-note"><span className="note-index">01 — 07</span><span className="note-divider" /><span>A LITTLE TRIP DOWN MEMORY LANE</span></div>
        </div>
        <div className="art-wrap" aria-label="Seven memories, one story">
          <div className="art-corner art-corner-one" /><div className="art-corner art-corner-two" />
          <div className="art-card">
            <div className="art-top"><span>THE MEMORY GAME</span><span>FOR YOUR EYES ONLY <span className="tiny-star">✳</span></span></div>
            <div className="orbit orbit-outer"><div className="orbit orbit-inner"><div className="orbit-center"><span className="orbit-label">A STORY IN</span><span className="big-seven">7</span><span className="orbit-label">LITTLE MOMENTS</span></div></div></div>
            <div className="art-bottom"><span>YOU + ME<br /><b>AND EVERYTHING IN BETWEEN</b></span><ArrowDownRight size={22} /></div>
          </div>
          <div className="art-side">A STORY ONLY WE KNOW <span>✳</span> A STORY ONLY WE KNOW</div>
        </div>
      </section>}

      {screen === 'game' && <section className="game shell">
        <div className="game-heading"><button className="back-button" onClick={() => level === 0 ? setScreen('welcome') : (setLevel(level - 1), setStatus('idle'), setHintOpen(false))}><ArrowLeft size={16} /> {level === 0 ? 'BACK TO START' : 'PREVIOUS MEMORY'}</button><span>THE MEMORY GAME <span className="muted-slash">/</span> {String(level + 1).padStart(2, '0')} OF 07</span></div>
        <div className="progress-track" aria-label={`Question ${level + 1} of 7`}><span style={{ width: `${((level + 1) / 7) * 100}%` }} /></div>
        <div className="game-layout">
          <div className="game-aside"><div className="aside-icon"><Sparkles size={20} /></div><p>THE LITTLE<br />THINGS MATTER.</p><span>Every answer is a piece<br />of our story.</span><div className="aside-count">{String(level + 1).padStart(2, '0')}<small> / 07</small></div></div>
          <div className="question-panel" key={level}>
            <div className="eyebrow"><span className="eyebrow-line" /> MEMORY {String(level + 1).padStart(2, '0')}</div>
            <MemoryVisual kind={current.visual} />
            <h2>{current.question}</h2>
            <p className="question-sub">Think back. You know this one.</p>
            {status === 'correct' ? <div className="correct-state" role="status"><span className="correct-icon"><Check size={19} /></span><div><strong>That&apos;s the one.</strong><p>{current.hint}</p></div></div> : <LetterPuzzle answer={current.answer} hint={current.hint} hintOpen={hintOpen} wrong={status === 'wrong'} onToggleHint={() => setHintOpen(!hintOpen)} onEdit={() => setStatus('idle')} onCheck={checkAnswer} />}
            {status === 'correct' && <button className="primary-button next-button" onClick={nextLevel}>{level === 6 ? 'UNLOCK YOUR SURPRISE' : 'NEXT MEMORY'} <ArrowRight size={17} /></button>}
          </div>
        </div>
      </section>}

      {screen === 'unlocked' && <section className="center-screen shell"><div className="unlock-icon"><LockKeyhole size={26} /></div><div className="eyebrow centered"><span className="eyebrow-line" /> ALL SEVEN MEMORIES FOUND</div><h2>Look at us.<br /><em>You remember.</em></h2><p>Every little detail brought you here.<br />There&apos;s one last thing I want you to know.</p><button className="primary-button" onClick={() => setScreen('letter')}>OPEN YOUR LETTER <ArrowRight size={17} /></button></section>}

      {screen === 'letter' && <section className="letter shell"><div className="letter-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> SOMETHING FROM THE HEART</div><h2>For you, <em>always.</em></h2></div><span className="letter-stamp">A NOTE<br />FOR YOU <span>✳</span></span></div><article className="letter-paper"><div className="letter-meta"><span>TO: OSIEKA</span><span>FROM: OSAOYE</span></div><h3>Dear Osieka,</h3><p>There&apos;s something about you that holds my attention without trying, something that makes me want to stay, look closer, love deeper, and discover you over and over again.</p><p>You&apos;re not just someone I look at; you&apos;re someone I see. Someone whose beauty goes beyond the eyes, whose presence lingers long after the moment has passed, and whose existence makes me understand why some people feel like answered prayers.</p><p>If I had to find you in a thousand lifetimes, I hope my eyes would still know where to rest. You have my attention, my affection, and my heart.</p><p className="signature">— Osaoye</p></article><button className="primary-button letter-button" onClick={() => setScreen('response')}>ONE LAST QUESTION <ArrowRight size={17} /></button></section>}

      {screen === 'response' && <section className="center-screen response-screen shell"><div className="eyebrow centered"><span className="eyebrow-line" /> THE MOST IMPORTANT QUESTION</div><h2>Osieka, <em>can I?</em></h2><p className="proposal">Can I have the honour of being the man you choose, the one you love, and the one you proudly call yours?</p><div className="response-grid">{responses.map(item => <button key={item} className={`response-option ${choice === item ? 'selected' : ''}`} onClick={() => setChoice(item)} aria-pressed={choice === item}>{item}<span>{choice === item ? <Check size={16} /> : <ArrowRight size={16} />}</span></button>)}</div><button className="primary-button" disabled={!choice} onClick={() => setScreen('ending')}>CONTINUE <ArrowRight size={17} /></button><p className="no-pressure">Whatever your answer, thank you for being you.</p></section>}

      {screen === 'ending' && <section className="center-screen shell"><div className="unlock-icon"><Sparkles size={26} /></div><div className="eyebrow centered"><span className="eyebrow-line" /> THE END, OR MAYBE THE BEGINNING</div><h2>Thank you<br /><em>for being you.</em></h2><p>{choice === 'Yes' ? 'You just made me the happiest guy alive.' : choice === 'No' ? 'Thank you for being honest. You still mean a lot to me.' : 'Take your time. Your answer matters, and so do you.'}</p><a className="primary-button" href={whatsapp} target="_blank" rel="noopener noreferrer">SHARE YOUR ANSWER <ArrowRight size={17} /></a><button className="text-button" onClick={() => setScreen('response')}><ArrowLeft size={14} /> CHANGE MY ANSWER</button><p className="no-pressure">WhatsApp will let you choose who to send it to.</p></section>}

      <footer className="footer shell"><span>MADE FOR ONE PERSON. <b>YOU.</b></span><span className="footer-right">A LITTLE PIECE OF MY HEART <span>✳</span></span></footer>
    </main>
  )
}
