const express = require("express");
const Scheme = require("../models/Scheme");
const JoinedScheme = require("../models/JoinedScheme");
const auth = require("../midddleware/auth");

const router = express.Router();

// Get all schemes
router.get("/", async (req, res) => {
  const schemes = await Scheme.find();
  res.json(schemes);
});

// Join scheme
router.post("/join", auth, async (req, res) => {
  const { schemeId, tickets } = req.body;

  await JoinedScheme.create({
    userId: req.user.userId,
    schemeId,
    tickets,
  });

  res.json({ message: "Scheme joined" });
});

module.exports = router;
