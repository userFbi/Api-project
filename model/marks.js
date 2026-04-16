const mongoose = require('mongoose')

const marksSchema = new mongoose.Schema({
    student_name: String,
    s1: Number,
    s2: Number,
    s3: Number
})

module.exports = mongoose.model('marks', marksSchema)

