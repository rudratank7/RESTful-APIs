const { check, param } = require("express-validator");
const mongoose = require("mongoose");

const addCategoryValidator = [
    check("title")
        .notEmpty()
        .withMessage("Title is required")
];

const isValidator = [
    param("id").custom(async (id) => {
        if (!mongoose.Types.ObjectId.isValid(id)) {
            throw new Error("Invalid Category id");
        }
        return true;
    })
];

module.exports = { addCategoryValidator, isValidator };