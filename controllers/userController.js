const userModel = require('../models/user')
const cloudinary =  require('../middlewares/cloudinary')
const fs = require('fs')
const bcrypt = require('bcrypt')

exports.userSignUp = async (req, res) => {
    try {
        const { fullName, emailAddress, phoneNumber, password } = req.body;

        console.log(fullName)
        const hashedPassword = await bcrypt.hash(password, 10)
        const otp = Math.round(Math.random() * 1e5)
        const userName = `${fullName.split(' ')[0].slice(0, 4).trim()}${Math.floor(Math.random() * 1e5)}`
        console.log(userName)

        const user = {
            fullName,
            emailAddress,
            phoneNumber,
            password: hashedPassword,
            userName,
            otp
        }

        const newUser = await userModel.create(user)

        res.status(201).json({
            message: `User account created sucessfully`,
            data: newUser
        })
    } catch (error) {
        console.log(error.message),
        res.status(500).json({
            message: `Something went wrong. Cannot create User account at the moment`
        })
    }   
}

exports.fetchUsers = async (req, res) => {
    try {
        const allUsers = await userModel.find()

        res.status(200).json({
            message: `Users fetched sucessfully`,
            data: allUsers
        })
    } catch (error) {
        console.log(error.message),
        res.status(500).json({
            message: `Something went wrong`
        })
    }
}

exports.updateUserProfile = async (req, res) => {
    try {
        const { _id } = req.params
        const find_id = await userModel.findById(_id);

        if (!find_id) {
            return res.status(404).json({
                message: `user not found! Check Id and try again`
            })
        }
        const file = req.file;
        const cloudinaryResponse = await cloudinary.uploader.upload(file.path)
        fs.unlinkSync(file.path)

        const userDp = {
            profilePicture: {
                secureUrl: cloudinaryResponse.secure_url,
                publicId: cloudinaryResponse.public_id
            }
        }
        const updatedUserProfile = await userModel.findByIdAndUpdate(
            {_id: _id},
            userDp,
            {new: true}
        )

        res.status(200).json({
            message: `User profile Updated sucecessfully`,
            data: updatedUserProfile
        })
    } catch (error) {
        console.log(error.message),
        res.status(500).json({
            message: `Something went wrong`
        })
    }
}