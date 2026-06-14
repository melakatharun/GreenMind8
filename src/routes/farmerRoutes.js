const express = require("express");
const router = express.Router();

const {
  createFarmer,
  getFarmers
} = require("../controllers/farmerController");

router.post("/", createFarmer);
router.get("/", getFarmers);

module.exports = router;