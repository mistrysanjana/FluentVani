
const express = require('express')
const pool = require('../config/db')

const router = express.Router()

// Check whether the user is logged in
function requireAuth(req, res, next) {
  if (!req.session || !req.session.userId) {
    return res.status(401).json({
      success: false,
      message: 'Please log in to continue.'
    })
  }

  next()
}

// Save a listening session
router.post('/sessions', requireAuth, async (req, res) => {
  try {
    const {
      topic,
      level,
      accent,
      format,
      durationChoice,
      title,
      text,
      quizResult,
      dictationResult,
      completed,
      bookmarked
    } = req.body

    if (!title?.trim() || !text?.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Passage title and text are required.'
      })
    }

    const result = await pool.query(
      `INSERT INTO listening_sessions
        (user_id, topic, level, accent, content_format,
         duration_choice, title, passage_text, quiz_result,
         dictation_result, completed, bookmarked)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
       RETURNING *`,
      [
        req.session.userId,
        topic || null,
        level || null,
        accent || null,
        format || null,
        durationChoice || null,
        title.trim(),
        text.trim(),
        quizResult ?? null,
        dictationResult ?? null,
        Boolean(completed),
        Boolean(bookmarked)
      ]
    )

    res.status(201).json({
      success: true,
      message: 'Listening session saved successfully.',
      session: result.rows[0]
    })
  } catch (error) {
    console.error('Save listening session error:', error)

    res.status(500).json({
      success: false,
      message: 'Unable to save listening session.'
    })
  }
})

// Get the logged-in user's listening sessions
router.get('/sessions', requireAuth, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT *
       FROM listening_sessions
       WHERE user_id = $1
       ORDER BY created_at DESC`,
      [req.session.userId]
    )

    res.json({
      success: true,
      sessions: result.rows
    })
  } catch (error) {
    console.error('Get listening sessions error:', error)

    res.status(500).json({
      success: false,
      message: 'Unable to retrieve listening sessions.'
    })
  }
})

// Delete a listening session
router.delete('/sessions/:id', requireAuth, async (req, res) => {
  try {
    const result = await pool.query(
      `DELETE FROM listening_sessions
       WHERE id = $1 AND user_id = $2
       RETURNING id`,
      [req.params.id, req.session.userId]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Listening session not found.'
      })
    }

    res.json({
      success: true,
      message: 'Listening session deleted successfully.'
    })
  } catch (error) {
    console.error('Delete listening session error:', error)

    res.status(500).json({
      success: false,
      message: 'Unable to delete listening session.'
    })
  }
})

// Get the user's saved vocabulary
router.get('/words', requireAuth, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT *
       FROM listening_saved_words
       WHERE user_id = $1
       ORDER BY created_at DESC`,
      [req.session.userId]
    )

    res.json({
      success: true,
      words: result.rows
    })
  } catch (error) {
    console.error('Get saved listening words error:', error)

    res.status(500).json({
      success: false,
      message: 'Unable to retrieve saved words.'
    })
  }
})

// Save a vocabulary word
router.post('/words', requireAuth, async (req, res) => {
  try {
    const { word } = req.body

    if (!word?.trim()) {
      return res.status(400).json({
        success: false,
        message: 'A vocabulary word is required.'
      })
    }

    const result = await pool.query(
      `INSERT INTO listening_saved_words (user_id, word)
       VALUES ($1, $2)
       ON CONFLICT (user_id, word) DO NOTHING
       RETURNING *`,
      [req.session.userId, word.trim()]
    )

    res.status(201).json({
      success: true,
      message: 'Vocabulary word saved successfully.',
      word: result.rows[0] || null
    })
  } catch (error) {
    console.error('Save listening word error:', error)

    res.status(500).json({
      success: false,
      message: 'Unable to save vocabulary word.'
    })
  }
})

// Delete a saved vocabulary word
router.delete('/words/:id', requireAuth, async (req, res) => {
  try {
    const result = await pool.query(
      `DELETE FROM listening_saved_words
       WHERE id = $1 AND user_id = $2
       RETURNING id`,
      [req.params.id, req.session.userId]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Saved word not found.'
      })
    }

    res.json({
      success: true,
      message: 'Vocabulary word deleted successfully.'
    })
  } catch (error) {
    console.error('Delete listening word error:', error)

    res.status(500).json({
      success: false,
      message: 'Unable to delete vocabulary word.'
    })
  }
})

// Get daily listening challenge progress
router.get('/daily', requireAuth, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT completed_date
       FROM listening_daily_progress
       WHERE user_id = $1
       ORDER BY completed_date DESC`,
      [req.session.userId]
    )

    res.json({
      success: true,
      progress: result.rows
    })
  } catch (error) {
    console.error('Get daily listening progress error:', error)

    res.status(500).json({
      success: false,
      message: 'Unable to retrieve daily progress.'
    })
  }
})

// Mark today's listening challenge as completed
router.post('/daily', requireAuth, async (req, res) => {
  try {
    const result = await pool.query(
      `INSERT INTO listening_daily_progress (user_id, completed_date)
       VALUES ($1, CURRENT_DATE)
       ON CONFLICT (user_id, completed_date) DO NOTHING
       RETURNING *`,
      [req.session.userId]
    )

    res.status(201).json({
      success: true,
      message: 'Daily listening challenge completed.',
      progress: result.rows[0] || null
    })
  } catch (error) {
    console.error('Save daily listening progress error:', error)

    res.status(500).json({
      success: false,
      message: 'Unable to save daily progress.'
    })
  }
})

module.exports = router
