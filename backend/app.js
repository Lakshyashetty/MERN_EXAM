const express = require('express');
const routes = require('./routes/courseRoutes');

const cors = require('cors');
const connectDb = require('./db/db_mongo');
const app = express()
connectDb()
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use('/course', routes)

app.listen(4000, () => {
    console.log('server is running....');
})
