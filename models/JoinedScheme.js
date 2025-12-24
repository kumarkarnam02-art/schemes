const mongoose = require("mongoose");

const joinedSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  schemeId: { type: mongoose.Schema.Types.ObjectId, ref: "Scheme" },
  tickets: Number,
});

module.exports = mongoose.model("JoinedScheme", joinedSchema);
