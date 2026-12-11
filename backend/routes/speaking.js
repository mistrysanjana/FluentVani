
const express = require('express')
const path = require('path')
const fs = require('fs/promises')

const pool = require('../config/db')
const audioUpload = require('../config/audioUpload')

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

// Save a speaking session
router.post(
  '/',
  requireAuth,
  audioUpload.single('audio'),
  async (req, res) => {
    try {
      const {
        topicTitle,
        category,
        transcript,
        wordCount,
        sentenceCount,
        durationSeconds
      } = req.body

      if (!topicTitle || !transcript?.trim()) {
        return res.status(400).json({
          success: false,
          message: 'Topic and transcript are required.'
        })
      }

      const audioPath = req.file ? req.file.filename : null

      const result = await pool.query(
        `INSERT INTO speaking_sessions
          (user_id, topic_title, category, transcript,
           word_count, sentence_count, duration_seconds, audio_path)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
         RETURNING *`,
        [
          req.session.userId,
          topicTitle,
          category || null,
          transcript.trim(),
          Math.max(0, parseInt(wordCount, 10) || 0),
          Math.max(0, parseInt(sentenceCount, 10) || 0),
          Math.max(0, parseInt(durationSeconds, 10) || 0),
          audioPath
        ]
      )

      res.status(201).json({
        success: true,
        message: 'Speaking session saved successfully.',
        session: result.rows[0]
      })
    } catch (error) {
      console.error('Save speaking session error:', error)

      if (req.file) {
        await fs.unlink(req.file.path).catch(() => {})
      }

      res.status(500).json({
        success: false,
        message: 'Unable to save speaking session.'
      })
    }
  }
)

// Get the logged-in user's speaking sessions
router.get('/', requireAuth, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT *
       FROM speaking_sessions
       WHERE user_id = $1
       ORDER BY created_at DESC`,
      [req.session.userId]
    )

    res.json({
      success: true,
      sessions: result.rows
    })
  } catch (error) {
    console.error('Get speaking sessions error:', error)

    res.status(500).json({
      success: false,
      message: 'Unable to retrieve speaking sessions.'
    })
  }
})

// Play a saved recording securely
router.get('/:id/audio', requireAuth, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT audio_path
       FROM speaking_sessions
       WHERE id = $1 AND user_id = $2`,
      [req.params.id, req.session.userId]
    )

    if (result.rows.length === 0 || !result.rows[0].audio_path) {
      return res.status(404).json({
        success: false,
        message: 'Recording not found.'
      })
    }

    const audioFile = path.join(
      __dirname,
      '../audio_uploads',
      path.basename(result.rows[0].audio_path)
    )

    res.sendFile(audioFile, (error) => {
      if (error && !res.headersSent) {
        res.status(404).json({
          success: false,
          message: 'Audio file is unavailable.'
        })
      }
    })
  } catch (error) {
    console.error('Play speaking audio error:', error)

    res.status(500).json({
      success: false,
      message: 'Unable to play recording.'
    })
  }
})

// Delete a speaking session
router.delete('/:id', requireAuth, async (req, res) => {
  try {
    const result = await pool.query(
      `DELETE FROM speaking_sessions
       WHERE id = $1 AND user_id = $2
       RETURNING audio_path`,
      [req.params.id, req.session.userId]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Speaking session not found.'
      })
    }

    const audioPath = result.rows[0].audio_path

    if (audioPath) {
      const audioFile = path.join(
        __dirname,
        '../audio_uploads',
        path.basename(audioPath)
      )

      await fs.unlink(audioFile).catch((error) => {
        if (error.code !== 'ENOENT') {
          console.error('Audio deletion error:', error)
        }
      })
    }

    res.json({
      success: true,
      message: 'Speaking session deleted successfully.'
    })
  } catch (error) {
    console.error('Delete speaking session error:', error)

    res.status(500).json({
      success: false,
      message: 'Unable to delete speaking session.'
    })
  }
})

module.exports = router
