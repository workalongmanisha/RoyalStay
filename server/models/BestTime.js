const mongoose = require("mongoose");

const bestTimeSchema = new mongoose.Schema({
  city: String,

  image: String,

  months: [
    {
      month: String,
      price: String,
    },
  ],
});

module.exports = mongoose.model("BestTime", bestTimeSchema);