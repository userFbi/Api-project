const MARKS = require('../model/marks')

exports.createMarks = async (req, res) => {
    try {
        const data = req.body
        const marks = await MARKS.create(data)

        res.status(201).json({
            status: 'Success',
            message: 'Marks create success',
            data: marks
        })
    } catch (error) {
        res.status(500).json({
            status: 'Fail',
            message: error.message
        })
    }
}


exports.viewMarks = async (req, res) => {
    try {
        // const data = await MARKS.find().populate('student_name')
        const data = await MARKS.aggregate([
            {
                $lookup: {
                    from: 'students',
                    localField: 'student_name',
                    foreignField: '_id',
                    as: 'student_info'
                }
            },
            {
                $unwind: '$student_info'
            },
            {
                $addFields: {
                    Sum: { $add: ['$s1', '$s2', '$s3'] }
                }
            }
        ])

        res.status(200).json({
            status: 'Success',
            message: 'Marks get Success',
            data: data
        })

    } catch (error) {

        res.status(404).json({
            status: 'Fail',
            message: error.message
        })

    }
}


exports.deleteMarks = async (req, res) => {
    try {
        const id = req.params.id
        const deleteMarks = await MARKS.findByIdAndDelete(id)
        res.status(201).json({
            status: 'Success',
            message: 'Marks delete success',
            data: deleteMarks
        })

    } catch (error) {
        res.status(404).json({
            status: 'fail',
            message: error.message
        })
    }
}
exports.editMarks = async (req, res) => {
    try {
        const id = req.params.id
        const editMarks = await MARKS.findByIdAndUpdate(id, req.body, { new: true })
        res.status(201).json({
            status: 'Success',
            message: 'Marks edit success',
            data: editMarks
        })

    } catch (error) {
        res.status(404).json({
            status: 'fail',
            message: error.message
        })
    }
}