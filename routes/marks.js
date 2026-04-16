const express = require('express')
const router = express.Router()

const MC = require('../controller/marks')

router.get('/viewMarks', MC.viewMarks)
router.post('/createMarks', MC.createMarks)
router.delete('/deleteMarks/:id', MC.deleteMarks)
router.patch('/editMarks/:id', MC.editMarks)

module.exports = router