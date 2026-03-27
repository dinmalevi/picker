require('dotenv').config()
require('./config/database')
require('./models/user')
const express = require('express')
const PORT =  process.env.PORT
const userRouter = require('./routes/userRoutes')
const app = express()

app.use(express.json())
app.use(userRouter)

app.listen(PORT, ()=> {
    console.log(`Server is listening on PORT:${PORT}....`)
})