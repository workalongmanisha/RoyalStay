require("dotenv").config();
const mongoose = require("mongoose");

const Hotel = require("./models/Hotel");
const db = require("../client/api/db.json");

async function seedHotels() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("✅ MongoDB Connected");

    await Hotel.deleteMany();

    await Hotel.insertMany(db.hotels);

    console.log("🎉 Hotels Imported Successfully");

    process.exit();
  } catch (err) {
    console.log(err);
    process.exit(1);
  }
}

seedHotels();