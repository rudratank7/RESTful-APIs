const { check, param } = require("express-validator");
const mongoose = require("mongoose");

const addPostValidator = [
    check("title")
        .notEmpty()
        .withMessage("Title is required"),

    check("file").custom(async (file) => {

        if (file && !mongoose.Types.ObjectId.isValid(file)) {
            throw new Error("Invalid file id");
        }

        return true;
    }),

    check("category")
        .notEmpty()
        .withMessage("Category cannot be empty")

        .custom(async (category) => {

            if (!mongoose.Types.ObjectId.isValid(category)) {
                throw new Error("Invalid category id");
            }

            return true;
        }),
];

const updatePostValidator = [

    check("file").custom(async (file) => {

        if (file && !mongoose.Types.ObjectId.isValid(file)) {
            throw new Error("Invalid file id");
        }
    }),

    check("category")
        
        .custom(async (category) => {

            if (category && !mongoose.Types.ObjectId.isValid(category)) {
                throw new Error("Invalid category id");
            }
        }),
]

const idValidator = [
    param("id").custom(async (id) => {
        if(id && !mongoose.Types.ObjectId.isValid(id)){
            throw "Invalid Post"
        }
    })
]

module.exports = { addPostValidator, updatePostValidator ,idValidator};