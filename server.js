const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./src/config/db");
const farmerRoutes = require("./src/routes/farmerRoutes");

dotenv.config();

connectDB();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/farmers", farmerRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "GreenMind Backend Running Successfully 🌱"
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

