const mongoose = require("mongoose");

const farmerSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true
  },

  cropType: {
    type: String,
    required: true
  },

  image: {
    type: String
  },

  diagnosis: {
    type: String,
    default: "Pending"
  }

}, {
  timestamps: true
});

module.exports = mongoose.model("Farmer", farmerSchema);