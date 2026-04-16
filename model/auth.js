const mongoose = require('mongoose')

const authSchema = new mongoose.Schema({
    username: String,
    email: String,
    password: String,
    profile: String
})

module.exports = mongoose.model('auth', authSchema)
 