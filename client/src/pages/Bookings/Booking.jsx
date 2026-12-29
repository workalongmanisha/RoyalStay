import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createBooking } from "../../services/bookingService";
function Booking() {
  const navigate = useNavigate();

  const [booking, setBooking] = useState({
    name: "",
    email: "",
    phone: "",
    checkIn: "",
    checkOut: "",
    guests: "",
    rooms: "",
    request: "",
  });

  const handleChange = (e) => {
    setBooking({
      ...booking,
      [e.target.name]: e.target.value,
    });
  };

const handleBooking = async (e) => {
  e.preventDefault();

  const hotel = JSON.parse(localStorage.getItem("selectedHotel"));

const bookingData = {
  userId: 1,

  hotelId: hotel.id,
  hotelName: hotel.name,
  city: hotel.city,
  hotelImage: hotel.image,

  customerName: booking.name,
  email: booking.email,
  phone: booking.phone,

  checkIn: booking.checkIn,
  checkOut: booking.checkOut,

  guests: Number(booking.guests),
  rooms: Number(booking.rooms),

  specialRequest: booking.request,

  totalAmount: hotel.price * Number(booking.rooms),

  bookingDate: new Date().toISOString(),

  status: "Confirmed"
};

  try {
    await createBooking(bookingData);

    localStorage.setItem(
      "currentBooking",
      JSON.stringify(bookingData)
    );

    navigate("/checkout");
  } catch (error) {
    console.log(error);
  }
};

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#0f172a,#1e3a8a,#2563eb)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "50px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "850px",
          background: "#fff",
          borderRadius: "20px",
          padding: "40px",
          boxShadow: "0 20px 45px rgba(0,0,0,.25)",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            color: "#1e3a8a",
            fontSize: "40px",
            marginBottom: "10px",
          }}
        >
          Complete Your Booking
        </h1>

        <p
          style={{
            textAlign: "center",
            color: "#666",
            marginBottom: "35px",
          }}
        >
          Please fill your booking details carefully.
        </p>

      <form onSubmit={handleBooking}>
          {/* Full Name */}
          <label style={labelStyle}>Full Name</label>

          <input
            type="text"
            name="name"
            placeholder="Enter Full Name"
            value={booking.name}
            onChange={handleChange}
            style={inputStyle}
            required
          />

          {/* Email */}
          <label style={labelStyle}>Email Address</label>

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={booking.email}
            onChange={handleChange}
            style={inputStyle}
            required
          />

          {/* Phone */}
          <label style={labelStyle}>Phone Number</label>

          <input
            type="tel"
            name="phone"
            placeholder="Enter Phone Number"
            value={booking.phone}
            onChange={handleChange}
            style={inputStyle}
            required
          />
          <div
  style={{
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px",
    marginTop: "20px",
  }}
>
  <div>
    <label style={labelStyle}>Check In</label>

    <input
      type="date"
      name="checkIn"
      value={booking.checkIn}
      onChange={handleChange}
      style={inputStyle}
      required
    />
  </div>

  <div>
    <label style={labelStyle}>Check Out</label>

    <input
      type="date"
      name="checkOut"
      value={booking.checkOut}
      onChange={handleChange}
      style={inputStyle}
      required
    />
  </div>
</div>

<div
  style={{
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px",
  }}
>
  <div>
    <label style={labelStyle}>Guests</label>

    <input
      type="number"
      name="guests"
      min="1"
      placeholder="Guests"
      value={booking.guests}
      onChange={handleChange}
      style={inputStyle}
      required
    />
  </div>

  <div>
    <label style={labelStyle}>Rooms</label>

    <input
      type="number"
      name="rooms"
      min="1"
      placeholder="Rooms"
      value={booking.rooms}
      onChange={handleChange}
      style={inputStyle}
      required
    />
  </div>
</div>

<label style={labelStyle}>Special Request</label>

<textarea
  name="request"
  rows="4"
  placeholder="Any special request..."
  value={booking.request}
  onChange={handleChange}
  style={{
    ...inputStyle,
    resize: "none",
  }}
></textarea>

<div
  style={{
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginTop: "20px",
  }}
>
  <input type="checkbox" required />

  <span style={{ color: "#555" }}>
    I agree to the Terms & Conditions
  </span>
</div>

<button
  type="submit"
  style={{
    width: "100%",
    marginTop: "30px",
    padding: "18px",
    border: "none",
    borderRadius: "12px",
    background: "linear-gradient(90deg,#2563eb,#1d4ed8)",
    color: "#fff",
    fontSize: "18px",
    fontWeight: "bold",
    cursor: "pointer",
    transition: ".3s",
  }}
>
  Continue To Checkout →
</button>

</form>

</div>

</div>
);
}

const labelStyle = {
  display: "block",
  marginBottom: "8px",
  marginTop: "15px",
  fontWeight: "600",
  color: "#1e293b",
};

const inputStyle = {
  width: "100%",
  padding: "14px",
  border: "1px solid #d1d5db",
  borderRadius: "10px",
  fontSize: "15px",
  outline: "none",
  boxSizing: "border-box",
};

export default Booking;