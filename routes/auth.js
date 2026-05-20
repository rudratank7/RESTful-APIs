const express = require('express');
const router = express.Router();
const {authController} = require("../controllers");
const {signupValidation, signinValidation, emailValidator, verifyUserValidation, recoverPasswordValidation, 
    changePasswordValidator, updateProfileValidator} = require("../validators/auth");
const validate = require("../validators/validate");
const isAuth = require("../middlewares/isAuth");

router.post('/signup', signupValidation, validate, authController.signup);
router.post('/signin', signinValidation, validate, authController.signin);
router.post("/send-verification-email", emailValidator, validate, authController.verifyCode);
router.post("/verify-user", verifyUserValidation, authController.verifyUser);
router.post("/forget-password-code", emailValidator, validate, authController.forgotPasswordCode);
router.post("/recover-password", recoverPasswordValidation, validate, authController.recoverPassword);
router.put("/change-password", isAuth, changePasswordValidator, validate,authController.changePassword);
router.put("/update-profile", isAuth, updateProfileValidator, validate, authController.updateProfile);
router.get("/current-user", isAuth, authController.currentUser);

module.exports = router;

