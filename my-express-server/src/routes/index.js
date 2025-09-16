import express from 'express'
import NoteRouter from './notes.route.js'

const routes = express.Router()

routes.use('/notes', NoteRouter)

export default routes
