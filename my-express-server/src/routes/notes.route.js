import express from 'express'
import { noteControler } from '../Modules/notes/index.js'
import multer from 'multer'
const NoteRouter = express.Router()

const storage = multer.memoryStorage()
const upload = multer({ storage: storage })

NoteRouter.get('/noteList', noteControler.fetchNotes)
NoteRouter.post(
  '',
  (req, res, next) => {
    console.log(req.body)
    next()
  },
  upload.single('photo'),
  noteControler.createNotes,
)

export default NoteRouter
// NoteRouter.post('/noteList',)
