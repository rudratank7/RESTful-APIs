const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, trim: true },
    password: { type: String, required: true, minlength: 6 },

    // role1 -> super admin, role2 -> admin, role3 -> user
    role: { type: Number, default: 3 },
    verificationCode: { type: String },
    forgetPasswordCode: { type: String },
    isVerified: { type: Boolean, default: false },
    profilePic: {type: mongoose.Types.ObjectId, ref: "file"}
}, 

{ timestamps: true });


const User = mongoose.model('User', userSchema);

module.exports = User;