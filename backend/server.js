import express from 'express'
import connectDB from './db.js'
import Score from './Score.js'

const app = express()
const port = process.env.PORT || 3000

// Allow cors
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  if (req.method === 'OPTIONS') return res.sendStatus(204)
  next()
})

app.use(express.json())

// Return a message to check that the server is running.
app.get('/', (req, res) => {
  res.json({ message: 'Server is running' })
})

// The closest times come first. Earlier submissions break ties.
app.get('/api/scores', async (req, res) => {
  try {
    const scores = await Score.find().sort({ timeDifference: 1, createdAt: 1, _id: 1 }).limit(10)
    res.json(scores)
  } catch {
    res.status(500).json({ message: 'Could not load the leaderboard. Please try again.' })
  }
})

app.post('/api/scores', async (req, res) => {
  const { nickname, elapsedTime } = req.body || {}

  // Use seconds to three decimal places and calculate the difference here.
  const time = Number(elapsedTime.toFixed(3))
  const difference = Number(Math.abs(time - 10).toFixed(3))

  try {
    const score = await Score.create({
      nickname: nickname.trim(),
      elapsedTime: time,
      timeDifference: difference
    })
    res.status(201).json(score)
  } catch {
    res.status(500).json({ message: 'Could not save your score. Please try again.' })
  }
})

// Connect to MongoDB before starting the server.
try {
  await connectDB()
  app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`)
  })
} catch {
  console.error('Could not connect to MongoDB.')
  process.exit(1)
}
