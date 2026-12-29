const express = require("express");

const router = express.Router();

const {
  getBestTime,
} = require("../controllers/bestTimeController");

router.get("/", getBestTime);

module.exports = router;