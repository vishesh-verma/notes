import express from 'express'
import morgan from 'morgan'
import cors from 'cors'
import bodyParser from 'body-parser'

import routes from './src/routes/index.js'
const app = express()
app.use(cors())

app.use(morgan('dev'))
app.use(express.json())
app.use(
  bodyParser.raw({
    type: ['image/png', 'image/jpg', 'image/jpeg', 'image/*'],
    limit: '5',
  }),
)

// 👇 If you expect form-data (for file uploads later), also add:
app.use(express.urlencoded({ extended: true }))

app.use('/', routes)
export default app
