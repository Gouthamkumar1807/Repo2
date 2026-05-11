const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    username : {type:String, required: true},
    password: { 
        type: String, 
        required: true,
        minlength: 8,
        match: [
            /^(?=.*[A-Z])(?=.*[!@#$%^&*])/,
            "Password must contain at least one uppercase letter and one special character.",
        ],
    },
    email: { 
        type: String, 
        required: true, 
        match: [/^\S+@\S+\.\S+$/, 'Please use a valid email address'] // Email validation
    },
    role: { type: String, enum: ['user', 'admin'], default: 'user' }
})

const userModel = mongoose.model('users', userSchema)

module.exports = userModel