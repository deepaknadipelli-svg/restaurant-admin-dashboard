const path = require('path')
require('dotenv').config({
  path: path.resolve(__dirname, '../../.env'),
})

const mongoose = require('mongoose')

console.log('DEBUG MONGODB_URI =', process.env.MONGODB_URI)

const connectDB = async () => {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error('MONGODB_URI is still undefined')
    }

    await mongoose.connect(process.env.MONGODB_URI)
    console.log('MongoDB connected successfully')
  } catch (error) {
    console.error('MongoDB connection error:', error.message)
    process.exit(1)
  }
}

module.exports = connectDB
