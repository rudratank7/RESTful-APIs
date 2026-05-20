const { User, File } = require('../models');
const hashPassword = require('../utils/hashPassword');
const comparePassword = require('../utils/comparePassword');
const generateTokens = require('../utils/generateTokens');
const generateCode = require('../utils/generateCode');
const sendEmail = require('../utils/sendEmail');
const { Error } = require('mongoose');

const signup = async (req, res, next) => {
    try {
    /*    res.code = 400;
        throw new Error("This is a test error");    */
        const { name, email, password, role } = req.body;

        const isEmailExist = await User.findOne({ email });
        if (isEmailExist) {
            res.code = 400;
            throw new Error("Email already exists");
        }

        const hashedPassword = await hashPassword(password);
        const newUser = new User({ name, email, password: hashedPassword, role });

        await newUser.save();

        res.status(201).json({
            message: "User created successfully",
            // user: newUser
            code: 201,
            status: "success"
        });

    } catch (error) {
        next(error);
    }
};

const signin = async (req, res, next) => {
    try{
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) {
            res.code = 401;
            throw new Error("Invalid Credentials");
        }
        const match = await comparePassword(password, user.password); 
        if (!match) {
            res.code = 401;
            throw new Error("Invalid Credentials");
        }
        const token = generateTokens(user);
        res.status(200)
        .json({message: "Signin successful", code: 200, status: "true", data: { token }});

    }catch (error) {
        next(error);
    }
}

const verifyCode = async (req, res, next) => {
    try{
        const { email } = req.body;
        const user = await User.findOne({ email});
        if (!user) {
            res.code = 404;
            throw new Error("User not found");
        }
        if (user.isVerified) {
            res.code = 400;
            throw new Error("Email is already verified");
        }

        const code = generateCode(6);
        user.verificationCode = code;
        await user.save();
        // send email to user with the code
        await sendEmail({
            emailTo: user.email,
            subject: "Email Verification Code",
            code,
            content: "verify your email"
        });


        res.status(200).json({ 
            message: "Verification code sent to email", 
            code: 200, 
            status: "true" 
        });
    }catch(error) {
        next(error);
    }
}

    const verifyUser = async (req, res, next) => {
        try{
            const { email, code } = req.body;
            const user = await User.findOne({ email });
            if (!user) {
                res.code = 404;
                throw new Error("User not found");
            }
            if(user.verificationCode !== code) {
                res.code = 400;
                throw new Error("Invalid verification code");
            }
            user.isVerified = true;
            user.verificationCode = null;
            await user.save();
            res.status(200).json({
                code: 200,
                status: "true",
                message: "User verified successfully"
            });

        }catch(error) {
            next(error);
        }
    }

    const forgotPasswordCode = async (req, res, next) => {
        try {
            const { email } = req.body;
            const user = await User.findOne({ email });
            if (!user) {
                res.code = 404;
                throw new Error("User not found");
            }
            const code = generateCode(6);
            user.forgetPasswordCode = code;
            await user.save();
            
            await sendEmail({
                emailTo: user.email,
                subject: "Forgot Password Code",
                code,
                content: "Use this code to reset your password"
            });
            res.status(200).json({
                code: 200,
                status: "true",
                message: "Forgot password code sent to email"
            });

    }catch(error) {
        next(error);
    }
    };

    const recoverPassword = async (req, res, next) => {
        try {
            const { email, code, password } = req.body;
            const user = await User.findOne({ email }); 
            if (!user) {
                res.code = 404;
                throw new Error("User not found");
            }   
            if (user.forgetPasswordCode !== code) {
                res.code = 400;
                throw new Error("Invalid forgot password code");
            }
            const hashedPassword = await hashPassword(password);
            user.password = hashedPassword;
            user.forgetPasswordCode = null;
            await user.save();
            res.status(200).json({
                code: 200,
                status: "true",
                message: "Password recovered successfully"
            });
    }catch(error) {
        next(error);
    }
    };

    const changePassword = async (req, res, next) => {
    try {
        const { oldPassword, newPassword } = req.body;
        const { _id } = req.user;

        const user = await User.findById(_id);

        if (!user) {
            res.code = 404;
            throw new Error("User not found");
        }

        const match = await comparePassword(oldPassword, user.password);

        if (!match) {
            res.code = 400;
            throw new Error("Old password doesn't match");
        }

        if (oldPassword === newPassword) {
            res.code = 400;
            throw new Error("New password cannot be same as old password");
        }

        const hashed = await hashPassword(newPassword);

        user.password = hashed;

        await user.save();

        res.status(200).json({
            code: 200,
            status: true,
            message: "Password changed successfully"
        });

    } catch (error) {
        next(error);
    }
};

    const updateProfile = async (req, res, next) => {
    try {
        const { _id } = req.user;

        const { name, email, profilePic } = req.body || {};

        const user = await User.findById(_id).select("-password -verificationCode -forgetPasswordCode ");

        if (!user) {
            return res.status(404).json({
                code: 404,
                status: false,
                message: "User not found",
            });
        }
        if (email) {
        const isUserExist = await User.findOne({ email });

        if (
            isUserExist &&
            String(user._id) !== String(isUserExist._id)) {
            res.code = 400;
            throw new Error("Email already exist");
        }
}

        if (profilePic) {
            const existingFile = await File.findById(profilePic);
            if (!existingFile) {
                res.code = 404;
                throw new Error("File not found");
            }
        }

        user.profilePic = profilePic;

        if (name) user.name = name;
        if (email) {
            user.email = email;
            user.isverified = false;
        }

        await user.save();

        return res.status(200).json({
            code: 200,
            status: true,
            message: "User profile updated successfully",
            data: { user },
        });

    } catch (error) {
        next(error);
    }
};

    const currentUser = async (req, res, next) => {
      try {
        const { _id } = req.user;
        const user = await User.findById(_id)
            .select("-password -verificationCode -forgetPasswordCode")
            .populate('profilePic');
        if (!user) {
            res.code = 404;
            throw new Error("User not found");
        }

        res.status(200).json({ code: 200, status: true, message: "Get current user successful", data: { user } });
      } catch (error) {
        next(error);
      }
    };

module.exports = { signup, signin, verifyCode, verifyUser, forgotPasswordCode, recoverPassword, changePassword, updateProfile, currentUser }; 