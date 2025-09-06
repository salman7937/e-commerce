const Category = require("../models/category.model");
const AppError = require("../errors/Apperror..js");
const errorCodes = require("../errors/errorcodes.js");

// get all categories
exports.getAllCategories = async (req, res, next) => {
  try {
    const categories = await Category.find();
    if (!categories) {
      return next(new AppError(errorCodes.INTERNAL_ERROR));
    }

    res.status(200).json({
      categories,
      success: true,
    });
  } catch (error) {
    next(new AppError(errorCodes.INTERNAL_ERROR, error.message));
  }
};

// get single Category by id
exports.getCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    const category = await Category.findById(id);

    if (!category) {
      return next(new AppError(errorCodes.CATEGORY_NOT_FOUND));
    }

    res.status(200).json({
      message: "Category fetched successfully",
      category,
      success: true,
    });
  } catch (error) {
    next(new AppError(errorCodes.INTERNAL_ERROR, error.message));
  }
};

// create a new category
exports.createCategory = async (req, res, next) => {
  try {
    const { name } = req.body;

    if (!name) {
      return next(new AppError(errorCodes.VALIDATION_ERROR, "Category name is required"));
    }

    const alreadyExists = await Category.findOne({ name });
    if (alreadyExists) {
      return next(new AppError(errorCodes.CATEGORY_ALREADY_EXISTS));
    }

    const category = new Category({ name });
    await category.save();

    return res.status(201).json({
      message: "Category created successfully",
      category,
      success: true,
    });
  } catch (error) {
    next(new AppError(errorCodes.INTERNAL_ERROR, error.message));
  }
};

// update a category
exports.updateCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name } = req.body;

    if (!name) {
      return next(new AppError(errorCodes.VALIDATION_ERROR, "Category name is required"));
    }

    const category = await Category.findByIdAndUpdate(id, { name }, { new: true });

    if (!category) {
      return next(new AppError(errorCodes.CATEGORY_NOT_FOUND));
    }

    res.status(200).json({
      message: "Category updated successfully",
      category,
      success: true,
    });
  } catch (error) {
    next(new AppError(errorCodes.INTERNAL_ERROR, error.message));
  }
};

// delete category
exports.deleteCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    const category = await Category.findByIdAndDelete(id);

    if (!category) {
      return next(new AppError(errorCodes.CATEGORY_NOT_FOUND));
    }

    res.status(200).json({
      message: "Category deleted successfully",
      success: true,
    });
  } catch (error) {
    next(new AppError(errorCodes.INTERNAL_ERROR, error.message));
  }
};
