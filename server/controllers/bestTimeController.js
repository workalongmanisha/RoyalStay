const BestTime = require("../models/BestTime");

const getBestTime = async (req, res) => {
  try {
    const data = await BestTime.find();

    res.json(data);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

module.exports = {
  getBestTime,
};