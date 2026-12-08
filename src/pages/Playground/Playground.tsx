import { useEffect, useState, type FormEvent } from 'react'
import './Playground.css'

interface Score {
  _id: string
  nickname: string
  elapsedTime: number
  timeDifference: number
}

function Playground() {
  const [startTime, setStartTime] = useState<number | null>(null)
  const [elapsedTime, setElapsedTime] = useState<number | null>(null)
  const [nickname, setNickname] = useState('')
  const [scores, setScores] = useState<Score[]>([])
  const [leaderboardError, setLeaderboardError] = useState('')
  const [submissionStatus, setSubmissionStatus] = useState<'idle' | 'saving' | 'saved'>('idle')
  const [submissionError, setSubmissionError] = useState('')

  // A start time means the timer is running.
  const isRunning = startTime !== null

  function loadScores() {
    return fetch('https://601-production.up.railway.app/api/scores')
      .then((response) => {
        if (!response.ok) throw new Error('Could not load scores')
        return response.json()
      })
      .then((data: Score[]) => {
        setScores(data)
        setLeaderboardError('')
      })
      .catch(() => setLeaderboardError('Could not load the leaderboard.'))
  }

  // Load the global leaderboard when this page opens.
  useEffect(() => {
    void loadScores()
  }, [])

  function handleTimer() {
    if (startTime !== null) {
      // Measure the time between clicks without displaying a running clock.
      setElapsedTime(Math.round(performance.now() - startTime) / 1000)
      setStartTime(null)
    } else {
      setStartTime(performance.now())
      setElapsedTime(null)
      setSubmissionStatus('idle')
      setSubmissionError('')
    }
  }

  async function submitScore(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (elapsedTime === null || submissionStatus !== 'idle') return

    if (!nickname.trim()) {
      setSubmissionError('Please enter a nickname.')
      return
    }

    setSubmissionStatus('saving')
    setSubmissionError('')
    try {
      // The server calculates the difference; send only the name and time.
      const response = await fetch('https://601-production.up.railway.app/api/scores', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nickname: nickname.trim(), elapsedTime })
      })
      if (!response.ok) throw new Error('Could not save your score')
      await loadScores()
      setSubmissionStatus('saved')
    } catch {
      setSubmissionError('Could not save your score. Please try again.')
      setSubmissionStatus('idle')
    }
  }

  let resultMessage = 'Ready when you are.'
  if (isRunning) {
    resultMessage = 'Stop when you think 10 seconds have passed.'
  } else if (elapsedTime !== null) {
    const difference = Math.abs(elapsedTime - 10)
    const timing = elapsedTime < 10 ? 'early' : 'late'
    resultMessage = difference === 0
      ? 'Exactly 10 seconds. Perfect timing!'
      : `You were ${difference.toFixed(3)} seconds ${timing}.`
  }

  return (
    <>
      <div className="page-heading">
        <h1>10-Second Challenge</h1>
        <p>Start the timer, then stop as close to 10 seconds as you can. Your elapsed time stays hidden.</p>
      </div>

      <div className="playground-grid">
        <section className="panel game-panel" aria-labelledby="game-title">
          <h2 id="game-title">Your attempt</h2>
          <p className="muted">Aim for exactly 10.000 seconds.</p>

          <div className="timer-display" aria-live="polite">
            <p>{isRunning ? 'Timer running' : elapsedTime === null ? 'Target time' : 'Your time'}</p>
            <div className="timer-face">
              {isRunning ? <div className="loader" aria-hidden="true" /> :
                <p className="timer-value">{(elapsedTime ?? 10).toFixed(3)}</p>}
            </div>
            <p>{isRunning ? 'Time stays hidden' : 'seconds'}</p>
          </div>

          <button className="button primary timer-button" type="button" onClick={handleTimer} disabled={submissionStatus === 'saving'}>
            {isRunning ? 'Stop' : elapsedTime === null ? 'Start' : 'Try again'}
          </button>

          <p className="attempt-result" role="status">{resultMessage}</p>

          {elapsedTime !== null && (
            <form className="score-form" onSubmit={submitScore}>
              <label htmlFor="nickname">Nickname</label>
              <input id="nickname" name="nickname" type="text" value={nickname}
                onChange={(event) => setNickname(event.target.value)} maxLength={30}
                placeholder="Your name on the leaderboard" required disabled={submissionStatus !== 'idle'} />
              <button className="button primary" type="submit" disabled={submissionStatus !== 'idle'}>
                {submissionStatus === 'saving' ? 'Submitting...' : submissionStatus === 'saved' ? 'Score submitted' : 'Submit score'}
              </button>
              {submissionStatus === 'saved' && <p className="success" role="status">Your score has been saved. Try again to beat it!</p>}
              {submissionError && <p className="error" role="alert">{submissionError}</p>}
            </form>
          )}
        </section>

        <section className="panel leaderboard-panel" aria-labelledby="leaderboard-title">
          <h2 id="leaderboard-title">Global leaderboard</h2>
          <p className="muted">Top 10 attempts. The smallest difference wins.</p>

          {leaderboardError && <p className="error leaderboard-error" role="alert">{leaderboardError}</p>}

          {/* Scores already arrive in rank order from the API. */}
          <table>
            <caption>Times and differences are in seconds.</caption>
            <thead>
              <tr><th scope="col">Rank</th><th scope="col">Nickname</th><th scope="col">Time</th><th scope="col">Difference</th></tr>
            </thead>
            <tbody>
              {scores.length === 0 && !leaderboardError && (
                <tr><td colSpan={4} className="table-message">No scores yet. Be the first to play!</td></tr>
              )}
              {scores.map((score, index) => (
                <tr key={score._id}>
                  <td>{index + 1}</td>
                  <td className="nickname-cell">{score.nickname}</td>
                  <td>{score.elapsedTime.toFixed(3)}</td>
                  <td>{score.timeDifference.toFixed(3)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </>
  )
}

export default Playground
