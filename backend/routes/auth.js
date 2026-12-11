
const express = require('express')
const bcrypt = require('bcryptjs')
const pool = require('../config/db')
const upload = require('../config/upload')

const router = express.Router()

// USER REGISTRATION API

router.post('/register', async (req, res) => {
  try {
    const { fullName, email, password } = req.body

    // 1. Validate required fields
    if (!fullName || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required.'
      })
    }

    // 2. Validate name
    if (typeof fullName !== 'string' || fullName.trim().length < 2) {
      return res.status(400).json({
        success: false,
        message: 'Name must contain at least 2 characters.'
      })
    }

    // 3. Normalize and validate email
    if (typeof email !== 'string') {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid email address.'
      })
    }

    const normalizedEmail = email.trim().toLowerCase()

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid email address.'
      })
    }

    // 4. Validate password
    if (typeof password !== 'string' || password.length < 8) {
      return res.status(400).json({
        success: false,
        message: 'Password must contain at least 8 characters.'
      })
    }

    // 5. Check whether email already exists
    const existingUser = await pool.query(
      'SELECT id FROM users WHERE email = $1',
      [normalizedEmail]
    )

    if (existingUser.rows.length > 0) {
      return res.status(409).json({
        success: false,
        message: 'An account with this email already exists.'
      })
    }

    // 6. Securely hash the password
    const passwordHash = await bcrypt.hash(password, 12)

    // 7. Save user in PostgreSQL
    const result = await pool.query(
      `INSERT INTO users (full_name, email, password_hash)
       VALUES ($1, $2, $3)
       RETURNING id, full_name, email, created_at`,
      [fullName.trim(), normalizedEmail, passwordHash]
    )

    // 8. Send successful response
    return res.status(201).json({
      success: true,
      message: 'Your FluentVani account has been created successfully!',
      user: result.rows[0]
    })

  } catch (error) {
    console.error('Registration error:', error.message)

    if (error.code === '23505') {
      return res.status(409).json({
        success: false,
        message: 'An account with this email already exists.'
      })
    }

    return res.status(500).json({
      success: false,
      message: 'Something went wrong. Please try again.'
    })
  }
})


// USER LOGIN API

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body

    // 1. Validate required fields
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required.'
      })
    }

    if (typeof email !== 'string' || typeof password !== 'string') {
      return res.status(400).json({
        success: false,
        message: 'Invalid email or password.'
      })
    }

    // 2. Normalize email
    const normalizedEmail = email.trim().toLowerCase()

    // 3. Find user in PostgreSQL
    const result = await pool.query(
      `SELECT id, full_name, email, password_hash
       FROM users
       WHERE email = $1`,
      [normalizedEmail]
    )

    if (result.rows.length === 0) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.'
      })
    }

    const user = result.rows[0]

    // 4. Compare entered password with stored password hash
    const passwordMatches = await bcrypt.compare(
      password,
      user.password_hash
    )

    if (!passwordMatches) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.'
      })
    }

    // 5. Regenerate session to prevent session fixation
    req.session.regenerate((error) => {
      if (error) {
        console.error('Session regeneration error:', error.message)

        return res.status(500).json({
          success: false,
          message: 'Unable to create login session.'
        })
      }

      // 6. Store authenticated user's ID in session
      req.session.userId = user.id

      // 7. Save session in PostgreSQL
      req.session.save((saveError) => {
        if (saveError) {
          console.error('Session save error:', saveError.message)

          return res.status(500).json({
            success: false,
            message: 'Unable to create login session.'
          })
        }

        return res.status(200).json({
          success: true,
          message: 'Login successful!',
          user: {
            id: user.id,
            full_name: user.full_name,
            email: user.email
          }
        })
      })
    })

  } catch (error) {
    console.error('Login error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Something went wrong. Please try again.'
    })
  }
})

// CHECK LOGGED-IN USER API

router.get('/me', async (req, res) => {
  try {
    if (!req.session.userId) {
      return res.status(401).json({
        success: false,
        message: 'You are not logged in.'
      })
    }

    const result = await pool.query(
      `SELECT id, full_name, email,profile_image
       FROM users
       WHERE id = $1`,
      [req.session.userId]
    )

    if (result.rows.length === 0) {
      return res.status(401).json({
        success: false,
        message: 'User account not found.'
      })
    }

    return res.status(200).json({
      success: true,
      user: result.rows[0]
    })

  } catch (error) {
    console.error('Session check error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Unable to verify login status.'
    })
  }
})

// USER LOGOUT API

// UPLOAD PROFILE PICTURE API

router.post('/upload-profile-picture', (req, res) => {
  if (!req.session.userId) {
    return res.status(401).json({
      success: false,
      message: 'Please log in to upload a profile picture.'
    })
  }

  upload.single('profileImage')(req, res, async (error) => {
    if (error) {
      return res.status(400).json({
        success: false,
        message: error.message || 'Image upload failed.'
      })
    }

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Please select an image.'
      })
    }

    try {
      const imagePath = `/uploads/${req.file.filename}`

      const result = await pool.query(
        `UPDATE users
         SET profile_image = $1
         WHERE id = $2
         RETURNING id, full_name, email, profile_image`,
        [imagePath, req.session.userId]
      )

      if (result.rows.length === 0) {
        return res.status(404).json({
          success: false,
          message: 'User account not found.'
        })
      }

      return res.status(200).json({
        success: true,
        message: 'Profile picture uploaded successfully!',
        user: result.rows[0]
      })

    } catch (dbError) {
      console.error('Profile picture database error:', dbError.message)

      return res.status(500).json({
        success: false,
        message: 'Unable to save profile picture.'
      })
    }
  })
})

// UPDATE USER PROFILE API

router.put('/profile', async (req, res) => {
  try {
    if (!req.session.userId) {
      return res.status(401).json({
        success: false,
        message: 'Please log in to update your profile.'
      })
    }

    const { fullName } = req.body

    if (
      typeof fullName !== 'string' ||
      fullName.trim().length < 2 ||
      fullName.trim().length > 100
    ) {
      return res.status(400).json({
        success: false,
        message: 'Name must contain between 2 and 100 characters.'
      })
    }

    const result = await pool.query(
      `UPDATE users
       SET full_name = $1
       WHERE id = $2
       RETURNING id, full_name, email`,
      [fullName.trim(), req.session.userId]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'User account not found.'
      })
    }

    return res.status(200).json({
      success: true,
      message: 'Profile updated successfully!',
      user: result.rows[0]
    })

  } catch (error) {
    console.error('Profile update error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Unable to update profile. Please try again.'
    })
  }
})

// CHANGE PASSWORD API

router.put('/change-password', async (req, res) => {
  try {
    // 1. Check authentication
    if (!req.session.userId) {
      return res.status(401).json({
        success: false,
        message: 'Please log in to change your password.'
      })
    }

    const { currentPassword, newPassword } = req.body

    // 2. Validate required fields
    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: 'All password fields are required.'
      })
    }

    if (
      typeof currentPassword !== 'string' ||
      typeof newPassword !== 'string'
    ) {
      return res.status(400).json({
        success: false,
        message: 'Invalid password details.'
      })
    }

    // 3. Validate new password length
    if (newPassword.length < 8) {
      return res.status(400).json({
        success: false,
        message: 'New password must contain at least 8 characters.'
      })
    }

    // 4. Get the user's current password hash
    const result = await pool.query(
      'SELECT password_hash FROM users WHERE id = $1',
      [req.session.userId]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'User account not found.'
      })
    }

    // 5. Verify current password
    const passwordMatches = await bcrypt.compare(
      currentPassword,
      result.rows[0].password_hash
    )

    if (!passwordMatches) {
      return res.status(400).json({
        success: false,
        message: 'Current password is incorrect.'
      })
    }

    // 6. Prevent reusing the current password
    if (currentPassword === newPassword) {
      return res.status(400).json({
        success: false,
        message: 'New password must be different from your current password.'
      })
    }

    // 7. Hash the new password
    const newPasswordHash = await bcrypt.hash(newPassword, 12)

    // 8. Update password in PostgreSQL
    await pool.query(
      'UPDATE users SET password_hash = $1 WHERE id = $2',
      [newPasswordHash, req.session.userId]
    )

    return res.status(200).json({
      success: true,
      message: 'Your password has been changed successfully!'
    })

  } catch (error) {
    console.error('Change password error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Unable to change password. Please try again.'
    })
  }
})

router.post('/logout', (req, res) => {
  req.session.destroy((error) => {
    if (error) {
      console.error('Logout error:', error.message)

      return res.status(500).json({
        success: false,
        message: 'Unable to log out. Please try again.'
      })
    }

    res.clearCookie('connect.sid')

    return res.status(200).json({
      success: true,
      message: 'Logged out successfully!'
    })
  })
})
module.exports = router
