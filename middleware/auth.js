const jwt = require('jsonwebtoken')

exports.authCheck = async (req, res, next) => {
    try {

        const token = req.headers.authorization
        console.log(token)

        if (!token) throw new Error("Attach token")

        const tokenVerify = jwt.verify(token, 'surat')

        if (!tokenVerify) throw new Error("Invalid token")

        next()

    } catch (error) {
        res.status(400).json({
            status: "Fail",
            message: error.message,
        })
    }
}