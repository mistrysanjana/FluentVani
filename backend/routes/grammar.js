const express = require('express')
const router = express.Router()
const pool = require('../config/db')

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

// Get completed lessons for the logged-in user
router.get('/progress', requireAuth, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT lesson_id
       FROM grammar_lesson_progress
       WHERE user_id = $1
       ORDER BY lesson_id`,
      [req.session.userId]
    )

    res.json({
      success: true,
      completed: result.rows.map(row => row.lesson_id)
    })
  } catch (error) {
    console.error('Error fetching grammar progress:', error)
    res.status(500).json({ success: false, message: 'Failed to fetch progress' })
  }
})

// Mark a lesson as completed
router.post('/progress', requireAuth, async (req, res) => {
  try {
    const lessonId = Number(req.body.lessonId)

    if (!Number.isInteger(lessonId) || lessonId < 1 || lessonId > 12) {
      return res.status(400).json({
        success: false,
        message: 'Invalid lesson ID'
      })
    }

    await pool.query(
      `INSERT INTO grammar_lesson_progress (user_id, lesson_id)
       VALUES ($1, $2)
       ON CONFLICT (user_id, lesson_id) DO NOTHING`,
      [req.session.userId, lessonId]
    )

    res.json({ success: true, message: 'Lesson marked as completed' })
  } catch (error) {
    console.error('Error saving grammar progress:', error)
    res.status(500).json({ success: false, message: 'Failed to save progress' })
  }
})

// Mark a lesson as incomplete
router.delete('/progress/:lessonId', requireAuth, async (req, res) => {
  try {
    const lessonId = Number(req.params.lessonId)

    if (!Number.isInteger(lessonId) || lessonId < 1 || lessonId > 12) {
      return res.status(400).json({
        success: false,
        message: 'Invalid lesson ID'
      })
    }

    await pool.query(
      `DELETE FROM grammar_lesson_progress
       WHERE user_id = $1 AND lesson_id = $2`,
      [req.session.userId, lessonId]
    )

    res.json({ success: true, message: 'Lesson marked as incomplete' })
  } catch (error) {
    console.error('Error updating grammar progress:', error)
    res.status(500).json({ success: false, message: 'Failed to update progress' })
  }
})

module.exports = router