const express = require("express");
const Profile = require("../models/Profile");
const auth = require("../midddleware/auth");

const router = express.Router();

// Get profile
router.get("/", auth, async (req, res) => {
  const profile = await Profile.findOne({ userId: req.user.userId });
  res.json(profile);
});

// Update profile
router.post("/", auth, async (req, res) => {
  const { name, phone } = req.body;

  const profile = await Profile.findOneAndUpdate(
    { userId: req.user.userId },
    { name, phone },
    { upsert: true, new: true }
  );

  res.json(profile);
});

module.exports = router;
