const mongoose = require('mongoose')

const studentSchema = new mongoose.Schema({
    student_name: String
})

module.exports = mongoose.model('student', studentSchema)