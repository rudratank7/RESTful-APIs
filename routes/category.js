const express =  require("express");
const router = express.Router();
const {categoryController} = require("../controllers")
const {addCategoryValidator, isValidator} = require("../Validators/category") 
const validate = require("../Validators/validate")
const isAuth = require("../middlewares/isAuth")
const isAdmin = require("../middlewares/isAdmin")

router.post("/", isAuth, isAdmin, addCategoryValidator, validate, categoryController.addCategory)
router.put("/:id", isAuth, isAdmin, isValidator, validate, categoryController.updateCategory)
router.delete("/:id", isAuth, isAdmin, isValidator, validate, categoryController.deleteCategory)
router.get("/", isAuth, categoryController.getCategory)
router.get("/:id", isAuth, categoryController.getCategoryById)
router.get("/:id", isAuth, isValidator, validate, categoryController.getCategories )

module.exports = router;