const express = require('express')
const app = express()
const connect = require('./src/config/db')
const Router = require('./src/router/router.js')
const cors = require('cors')
const path = require("path");
app.use(cors());

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use("/uploads", express.static(path.resolve(__dirname, "uploads")));

app.get('/', (req, res) => {
    res.send('Hello')
})
app.use('/', Router)
connect()
app.listen(5000, () => {
    console.log('Đã chạy thành công localhost:/5000')
})