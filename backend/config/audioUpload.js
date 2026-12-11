
const multer = require('multer')
const path = require('path')
const fs = require('fs')

const audioDirectory = path.join(__dirname, '../audio_uploads')

// Create audio directory if it does not exist
if (!fs.existsSync(audioDirectory)) {
  fs.mkdirSync(audioDirectory, { recursive: true })
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, audioDirectory)
  },

  filename: (req, file, cb) => {
    const extension = path.extname(file.originalname).toLowerCase() || '.webm'

    const filename =
      `${req.session.userId}-${Date.now()}${extension}`

    cb(null, filename)
  }
})

// Supported browser recording formats
const allowedTypes = [
  'audio/webm',
  'audio/webm;codecs=opus',
  'audio/mp4',
  'audio/ogg',
  'audio/wav',
  'audio/mpeg'
]

const fileFilter = (req, file, cb) => {
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true)
  } else {
    cb(new Error('Unsupported audio format.'), false)
  }
}

const audioUpload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 25 * 1024 * 1024
  }
})

module.exports = audioUpload
