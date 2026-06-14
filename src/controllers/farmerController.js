const Farmer = require("../models/Farmer");

const createFarmer = async (req, res) => {
  try {
    const farmer = await Farmer.create(req.body);

    res.status(201).json({
      success: true,
      data: farmer
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getFarmers = async (req, res) => {
  try {
    const farmers = await Farmer.find();

    res.status(200).json({
      success: true,
      count: farmers.length,
      data: farmers
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  createFarmer,
  getFarmers
};