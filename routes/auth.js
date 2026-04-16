const express = require('express')
const router = express.Router()

let AC = require('../controller/auth')
let AUTH = require('../middleware/auth')

router.get('/viewUser', AUTH.authCheck, AC.viewUser)
router.post('/createUser', AC.createUser)
router.delete('/deleteUser/:id', AC.deleteUser)
router.patch('/editUser/:id', AC.editUser)

module.exports = router