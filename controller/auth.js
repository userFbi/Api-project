const jwt = require('jsonwebtoken')
const AUTH = require('../model/auth')

exports.createUser = async (req, res) => {
    try {

        const data = req.body

        const allData = await AUTH.create(data)

        const token = jwt.sign({ id: allData._id }, 'surat')

        res.status(201).json({
            status: 'Success',
            message: 'user create success',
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
exports.viewUser = async (req, res) => {
    try {

        const data = await AUTH.find()

        res.status(200).json({
            status: 'Success',
            message: 'user get Success',
            data: data
        })

    } catch (error) {

        res.status(404).json({
            status: 'Fail',
            message: error.message
        })

    }
}

exports.deleteUser = async (req, res) => {
    try {
        const id = req.params.id
        const deleteUser = await AUTH.findByIdAndDelete(id)
        res.status(201).json({
            status: 'Success',
            message: 'User delete success',
            data: deleteUser
        })

    } catch (error) {
        res.status(404).json({
            status: 'fail',
            message: error.message
        })
    }
}
exports.editUser = async (req, res) => {
    try {
        const id = req.params.id
        const editUser = await AUTH.findByIdAndUpdate(id, req.body, { new: true })
        res.status(201).json({
            status: 'Success',
            message: 'User edit success',
            data: editUser
        })

    } catch (error) {
        res.status(404).json({
            status: 'fail',
            message: error.message
        })
    }
}