const dotenv = require('dotenv')
dotenv.config()
const express = require('express')
const app = express()
const connect = require('./db/db')
connect()
const userRoutes = require('./routes/user.routes')
const cookieParser = require('cookie-parser') // Import cookie-parser to read cookies from browser

const rabbitMq = require('./service/rabbit') // Import your RabbitMQ service (custom file)

rabbitMq.connect() // Connect to RabbitMQ server for message communication

app.use(express.json()) // Allows server to accept JSON data (req.body) , for JSON (API data)

app.use(express.urlencoded({ extended: true })) // Allows server to read form data (HTML forms) , for Forms (HTML data)

app.use(cookieParser()) // Enable cookie parsing → access cookies using req.cookies


app.use('/', userRoutes)

module.exports = app