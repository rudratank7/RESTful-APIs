const { check } = require('express-validator');
const validateEmail = require("./validateEmail");
const mongoose = require("mongoose")

const signupValidation = [
    check('name')
        .notEmpty()
        .withMessage('Name is required'),

    check('email')
        .isEmail()
        .withMessage('Invalid email address')
        .notEmpty()
        .withMessage('Email is required'),

    check('password')
        .notEmpty()
        .withMessage('Password is required')
        .isLength({ min: 6 })
        .withMessage('Password must be at least 6 characters long')
];

const signinValidation = [
    check('email')
        .isEmail()
        .withMessage('Invalid email address')
        .notEmpty()
        .withMessage('Email is required'),
    check('password')
        .notEmpty()
        .withMessage('Password is required')
];

const emailValidation = [
    check('email')
        .isEmail()
        .withMessage('Invalid email address')
        .notEmpty()
        .withMessage('Email is required')
];

const verifyUserValidation = [
    check('email')
        .isEmail()
        .withMessage('Invalid email address')
        .notEmpty()
        .withMessage('Email is required'),
    check('code')
        .notEmpty()
        .withMessage('Verification code is required')
];

const recoverPasswordValidation = [
    check('email')
        .isEmail()
        .withMessage('Invalid email address')
        .notEmpty()
        .withMessage('Email is required'),
    check('code')
        .notEmpty()
        .withMessage('Verification code is required'),
    check('password')
        .notEmpty()
        .withMessage('Password is required')
        .isLength({ min: 6 })
        .withMessage('Password must be at least 6 characters long')
]

const changePasswordValidator = [
    check("oldPassword").notEmpty().withMessage("Old Password is required"),
    check("newPassword").notEmpty().withMessage("new Password is required")
]

const updateProfileValidator = [
    check("email").custom(async (email) => {
        if(email){
            const isValidEmail = validateEmail(email);
            if(!validateEmail){
                throw "Invalid Email"
            }
        }
    }),
    check("profilePic").custom(async (profilePic) => {
        if(profilePic && mongoose.Types.ObjectId.isValid(profilePic)){
            throw "Invalid Profile Picture"
        }
    })
]

module.exports = {
    signupValidation,
    signinValidation,
    verifyUserValidation,
    emailValidator: emailValidation,
    recoverPasswordValidation,
    changePasswordValidator,
    updateProfileValidator,
};