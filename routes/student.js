const express = require('express')
const router = express.Router()

let SC = require('../controller/student')
let AUTH = require('../middleware/auth')

router.get('/viewStudent', AUTH.authCheck, SC.viewStudent)
router.post('/createStudent', SC.createStudent)
router.post('/deleteStudent/:id', SC.deleteStudent)
router.post('/editStudent/:id', SC.editStudent)

module.exports = router