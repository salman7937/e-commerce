const express = require("express");
const { getAllCategories, createCategory, getCategory, updateCategory, deleteCategory } = require("../controllers/category.controller");
const verifyToken = require("../middlewares/auth.middleaware");
const checkRole = require("../middlewares/check.role");

const router = express.Router();

router.get("/category",getAllCategories)
router.post("/category",verifyToken,checkRole,createCategory)
router.get("/category/:id",getCategory)
router.patch("/category/:id",verifyToken,checkRole,updateCategory);
router.delete("/category/:id",verifyToken,checkRole,deleteCategory);

module.exports = router;