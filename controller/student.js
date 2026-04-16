const STUDENT = require('../model/student')
const jwt = require('jsonwebtoken')

exports.createStudent = async (req, res) => {
    try {
        const data = req.body
        const allData = await STUDENT.create(data)
        const token = jwt.sign({ id: allData._id }, 'surat')


        res.status(200).json({
            status: 'Success',
            message: 'student create success',
            data: allData,
            token
        })

    } catch (error) {
        res.status(404).json({
            status: 'Fail',
            message: error.message
        })
    }
}

exports.viewStudent = async (req, res) => {
    try {

        const data = await STUDENT.find()

        res.status(201).json({
            status: 'Success',
            message: 'student get Success',
            data: data
        })

    } catch (error) {

        res.status(404).json({
            status: 'Fail',
            message: error.message
        })

    }
}

exports.deleteStudent = async (req, res) => {
    try {
        const id = req.params.id
        const deleteStudent = await STUDENT.findByIdAndDelete(id)
        res.status(200).json({
            status: 'Success',
            message: 'Student delete success',
            data: deleteStudent
        })

    } catch (error) {
        res.status(404).json({
            status: 'fail',
            message: error.message
        })
    }
}
exports.editStudent = async (req, res) => {
    try {
        const id = req.params.id
        const editStudent = await STUDENT.findByIdAndUpdate(id, req.body, { new: true })
        res.status(200).json({
            status: 'Success',
            message: 'Student edit success',
            data: editStudent
        })

    } catch (error) {
        res.status(404).json({
            status: 'fail',
            message: error.message
        })
    }
}