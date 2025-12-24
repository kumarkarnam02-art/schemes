const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ Mongo Error:", err));

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/schemes", require("./routes/schemeRoutes"));
app.use("/api/profile", require("./routes/profileRoutes"));

// Test
app.get("/", (req, res) => {
  res.send("API working");
});

// Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
  console.log(`🚀 Server running on port ${PORT}`)
);
