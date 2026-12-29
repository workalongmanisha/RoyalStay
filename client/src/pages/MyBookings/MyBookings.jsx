import { useEffect, useState } from "react";

function MyBookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const data =
      JSON.parse(localStorage.getItem("myBookings")) || [];
    setBookings(data);
  }, []);

  if (bookings.length === 0) {
    return (
      <h2 style={{ textAlign: "center", marginTop: "80px" }}>
        No Bookings Found 😔
      </h2>
    );
  }

  return (
    <div style={{ padding: "40px" }}>
      <h1>My Bookings</h1>

      {bookings.map((item, index) => (
        <div
          key={index}
          style={{
            border: "1px solid #ddd",
            borderRadius: "10px",
            padding: "20px",
            marginBottom: "20px",
          }}
        >
          <h2>{item.hotelName}</h2>

          <p>Booking ID : {item.bookingId}</p>

          <p>Customer : {item.customerName}</p>

          <p>City : {item.city}</p>

          <p>Check In : {item.checkIn}</p>

          <p>Check Out : {item.checkOut}</p>

          <p>Guests : {item.guests}</p>

          <p>Rooms : {item.rooms}</p>

          <p>Payment : {item.paymentStatus}</p>

          <p>Total : ₹{item.amount}</p>
        </div>
      ))}
    </div>
  );
}

export default MyBookings;