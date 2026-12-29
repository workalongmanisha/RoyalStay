import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

function Checkout() {
  const [booking, setBooking] = useState(null);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("currentBooking"));
    setBooking(data);
  }, []);

  if (!booking) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontSize: "30px",
          fontWeight: "bold",
        }}
      >
        Loading...
      </div>
    );
  }

  const gst = Math.round(booking.totalAmount * 0.18);
  const serviceCharge = 250;
  const grandTotal = booking.totalAmount + gst + serviceCharge;

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#0f172a,#1e3a8a,#2563eb)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "40px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "850px",
          background: "#fff",
          borderRadius: "20px",
          padding: "40px",
          boxShadow: "0 20px 40px rgba(0,0,0,.25)",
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
          Checkout
        </h1>

        <p
          style={{
            textAlign: "center",
            color: "#666",
            marginBottom: "30px",
          }}
        >
          Please verify your booking details before payment.
        </p>

        <div
          style={{
            background: "#f8fafc",
            borderRadius: "15px",
            padding: "30px",
            border: "1px solid #ddd",
          }}
        >
          <h2
            style={{
              color: "#2563eb",
              marginBottom: "25px",
            }}
          >
            Booking Summary
          </h2>

          <Row title="Hotel" value={booking.hotelName} />
          <Row title="City" value={booking.city} />
          <Row title="Customer" value={booking.customerName} />
          <Row title="Email" value={booking.email} />
          <Row title="Phone" value={booking.phone} />
          <Row title="Check In" value={booking.checkIn} />
          <Row title="Check Out" value={booking.checkOut} />
          <Row title="Guests" value={booking.guests} />
          <Row title="Rooms" value={booking.rooms} />
          <Row title="Room Price" value={`₹${booking.totalAmount}`} />
          <Row title="GST (18%)" value={`₹${gst}`} />
          <Row title="Service Charge" value={`₹${serviceCharge}`} />

          <hr
            style={{
              margin: "25px 0",
            }}
          />

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: "24px",
              fontWeight: "bold",
              color: "#2563eb",
            }}
          >
            <span>Total Amount</span>

            <span>₹{grandTotal}</span>
          </div>
        </div>

        <Link to="/payment">
          <button
            style={{
              width: "100%",
              marginTop: "35px",
              padding: "18px",
              border: "none",
              borderRadius: "12px",
              background: "linear-gradient(90deg,#2563eb,#1d4ed8)",
              color: "#fff",
              fontSize: "18px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Proceed To Payment →
          </button>
        </Link>
      </div>
    </div>
  );
}

function Row({ title, value }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        marginBottom: "16px",
        fontSize: "17px",
      }}
    >
      <span
        style={{
          color: "#555",
          fontWeight: "600",
        }}
      >
        {title}
      </span>

      <span
        style={{
          color: "#111",
          fontWeight: "bold",
        }}
      >
        {value}
      </span>
    </div>
  );
}

export default Checkout;