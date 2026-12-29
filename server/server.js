require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const hotelRoutes = require("./routes/hotelRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const bestTimeRoutes = require("./routes/bestTimeRoutes");
const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use("/api/hotels", hotelRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/bestTime", bestTimeRoutes);

app.get("/", (req, res) => {
  res.send("Hotel Booking API Running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});