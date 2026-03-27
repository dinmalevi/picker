const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: true,
        trim: true
    },
    emailAddress: {
        type: String,
        required: true,
        trim: true,
        unique: true,
        sparse: true
    },
    phoneNumber: {
        type: String,
        required: true,
        trim: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
        trim: true,
    },
    userName: {
        type: String,
        required: true
    },
    otp: {
        type: Number,
        required: true 
    },
    profilePicture: {
        secureUrl: {
            type: String
        },
        publicId: {
            type: String
        }
    }
}, {timestamps: true});

const userModel = mongoose.model('User', userSchema)

module.exports = userModel;