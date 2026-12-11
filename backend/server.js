
require('dotenv').config()

const express = require('express')
const cors = require('cors')
const pool = require('./config/db')
const authRoutes = require('./routes/auth')
const speakingRoutes = require('./routes/speaking')
const session = require('express-session')
const connectPgSimple = require('connect-pg-simple')
const path = require('path')
const writingRoutes = require('./routes/writing')
const listeningRoutes = require('./routes/listening')

const app = express()
const PORT = process.env.PORT || 5000

const PostgreSQLStore = connectPgSimple(session)

const sessionStore = new PostgreSQLStore({
  pool,
  tableName: 'user_sessions',
  createTableIfMissing: true
})


// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}))

app.use(express.json())
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))
// Session configuration
app.use(session({
  store: sessionStore,
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 24 * 60 * 60 * 1000
  }
}))
// Backend health check
app.use('/api/auth', authRoutes)
app.use('/api/speaking', speakingRoutes)
app.use('/api/writing', writingRoutes)
const grammarRoutes = require('./routes/grammar')
app.use('/api/grammar', grammarRoutes)
app.use('/api/listening', listeningRoutes)
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'FluentVani backend is running!'
  })
})

// Database connection test
app.get('/api/health/db', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW() AS current_time')

    res.status(200).json({
      success: true,
      message: 'PostgreSQL connected successfully!',
      database: 'fluentvani_db',
      time: result.rows[0].current_time
    })
  } catch (error) {
    console.error('DATABASE ERROR DETAILS:', error)

    res.status(500).json({
      success: false,
      message: 'Database connection failed.',
      error: error.message
    })
  }
})

// Start server
app.listen(PORT, () => {
  console.log(`FluentVani server running on http://localhost:${PORT}`)
})

