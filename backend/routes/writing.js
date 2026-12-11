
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

// Save a writing session
router.post('/', requireAuth, async (req, res) => {
  try {
    const {
      topicTitle,
      category,
      content,
      wordCount,
      sentenceCount,
      durationSeconds
    } = req.body

    if (!topicTitle?.trim() || !content?.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Topic and writing content are required.'
      })
    }

    const result = await pool.query(
      `INSERT INTO writing_sessions
        (user_id, topic_title, category, content,
         word_count, sentence_count, duration_seconds)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING *`,
      [
        req.session.userId,
        topicTitle.trim(),
        category || null,
        content.trim(),
        Math.max(0, parseInt(wordCount, 10) || 0),
        Math.max(0, parseInt(sentenceCount, 10) || 0),
        Math.max(0, parseInt(durationSeconds, 10) || 0)
      ]
    )

    res.status(201).json({
      success: true,
      message: 'Writing session saved successfully.',
      session: result.rows[0]
    })
  } catch (error) {
    console.error('Save writing session error:', error)

    res.status(500).json({
      success: false,
      message: 'Unable to save writing session.'
    })
  }
})

// Get the logged-in user's writing sessions
router.get('/', requireAuth, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT *
       FROM writing_sessions
       WHERE user_id = $1
       ORDER BY created_at DESC`,
      [req.session.userId]
    )

    res.json({
      success: true,
      sessions: result.rows
    })
  } catch (error) {
    console.error('Get writing sessions error:', error)

    res.status(500).json({
      success: false,
      message: 'Unable to retrieve writing sessions.'
    })
  }
})

// Delete a writing session
router.delete('/:id', requireAuth, async (req, res) => {
  try {
    const result = await pool.query(
      `DELETE FROM writing_sessions
       WHERE id = $1 AND user_id = $2
       RETURNING id`,
      [req.params.id, req.session.userId]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Writing session not found.'
      })
    }

    res.json({
      success: true,
      message: 'Writing session deleted successfully.'
    })
  } catch (error) {
    console.error('Delete writing session error:', error)

    res.status(500).json({
      success: false,
      message: 'Unable to delete writing session.'
    })
  }
})

module.exports = router
