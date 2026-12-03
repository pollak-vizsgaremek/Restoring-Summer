import express from 'express'
import db from '../config/db.js'
import { requireAuth } from '../auth.js'

const router = express.Router()

// GET /api/users/me  -> the currently logged-in user
router.get('/me', requireAuth, async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT id, username FROM user WHERE id = ?',
      [req.auth.userId]
    )

    if (rows.length === 0) {
      return res.status(404).json({ message: 'User not found' })
    }

    res.json(rows[0])
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Server error', error: err.message })
  }
})

export default router