const express = require("express");
const router = express.Router();
const isAuth = require("../middlewares/isAuth");
const postController = require("../controllers/post");
const { addPostValidator, updatePostValidator, idValidator } = require("../Validators/post");
const validate = require("../Validators/validate")

router.post("/", isAuth, addPostValidator, validate, postController.addPost);
router.get("/:id", isAuth, idValidator, validate, postController.getPostById);
router.put("/:id", isAuth, updatePostValidator, idValidator, validate, postController.updatePost);
router.delete("/:id", isAuth, idValidator, validate, postController.deletePost);
router.get("/", isAuth, postController.getPosts)
router.get("/:id", isAuth, idValidator, validate, postController.getPost)

module.exports = router;