
const product=require("../models/product.model")




exports.createproduct = async (req, res, next) => {
  try {
    const { name } = req.body;

    if (!name) {
      res.status(501).json({
        message:"name is required",
        success:false
      })
    }

    const alreadyExists = await product.findOne({ name });
    if (alreadyExists) {
      res.status(501).json({
        message:"product is already exist",
        success:false
      })
    }

    const category = new product({ name });
    await category.save();

    return res.status(201).json({
      message: "product created successfully",
      category,
      success: true,
    });
  } catch (error) {
    res.status(401).json({
        message:"internal server error",
        error
    })
  }
};