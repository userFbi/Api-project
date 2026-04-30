const mongoose = require('mongoose')

const studentSchema = new mongoose.Schema({
    student_name: { type: String, required: true },
    age: { type: Number, required: true },
    number: { type: Number, required: [true, 'please enter your number'], maxlength: 10, minlength: 10, },
    address: { type: String, required: true },
})

module.exports = mongoose.model('student', studentSchema)