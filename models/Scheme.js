const mongoose = require("mongoose");

const schemeSchema = new mongoose.Schema({
  title: String,
  startDate: Date,
  endDate: Date,
  totalAmount: Number,
});

module.exports = mongoose.model("Scheme", schemeSchema);
