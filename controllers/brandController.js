const Brand = require("../models/brandModel");
const slugify = require("slugify");

//Create a new brand
exports.createBrand = async (req, res) => {
  try {
    const { name, image } = req.body;

    //Generate slug from name
    const slug = slugify(name, { lower: true });

    const newBrand = await Brand.create({ name, slug, image });

    res.status(201).json({
      message: "Brand created successfully",
      data: newBrand,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

//Get all brands
exports.getBrands = async (req, res) => {
  try {
    const brands = await Brand.find();
    res.status(200).json({
      results: brands.length,
      data: brands,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//Get one brand by id
exports.getBrand = async (req, res) => {
  try {
    const brand = await Brand.findById(req.params.id);

    if (!brand) {
      return res.status(404).json({ message: "Brand not found" });
    }

    res.status(200).json({ data: brand });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//Update by id
exports.updateBrand = async (req, res) => {
  try {
    // If name is being updated, regenerate the slug too
    if (req.body.name) {
      req.body.slug = slugify(req.body.name, { lower: true });
    }

    const brand = await Brand.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!brand) {
      return res.status(404).json({ message: "Brand not found" });
    }

    res.status(200).json({
      message: "Brand updated successfully",
      data: brand,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

//Delete by id
exports.deleteBrand = async (req, res) => {
  try {
    const brand = await Brand.findByIdAndDelete(req.params.id);

    if (!brand) {
      return res.status(404).json({ message: "Brand not found" });
    }

    res.status(200).json({ message: "Brand deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
