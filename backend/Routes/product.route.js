const express=require("express");
const { createproduct } = require("../controllers/product.controller");
const verifyToken = require("../middlewares/auth.middleaware");
const checkRole = require("../middlewares/check.role");
const router = express.Router();


router.post("/product",verifyToken,checkRole,createproduct);

module.exports = router;
