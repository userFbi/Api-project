const mongoose = require('mongoose')

const marksSchema = new mongoose.Schema({
    student_name: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'student'
    },
    s1: Number,
    s2: Number,
    s3: Number
})

module.exports = mongoose.model('marks', marksSchema)

