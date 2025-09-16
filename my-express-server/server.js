import app from './app.js'
import http from 'http'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import { sequelize } from './src/config/postGres.js'

dotenv.config()
const PORT = process.env.PORT
const server = http.createServer(app)

// mongoose
//   .connect(process.env.MONGO_URL)
//   .then(() => {
//     console.log('mogoose connected')
//   })
//   .then(() => {
//     sequelize
//       .authenticate()
//       .then(() => console.log('postgres connection successfull'))
//   })
//   .then(() => {
//     server.listen(PORT, '0.0.0.0', () => {
//       console.log(`listening to PORT ${PORT}...`)
//     })
//   })

async function startServer() {
  try {
    await mongoose.connect(process.env.MONGO_URL)
    console.log('mongoose connected')
    await sequelize.authenticate()
    await sequelize.sync()
    console.log('postgres connection successfull')
    server.listen(PORT, '0.0.0.0', () => {
      console.log(`listening to PORT ${PORT}...`)
    })
  } catch (error) {
    console.log(error)
    process.exit(1)
  }
}

startServer()
