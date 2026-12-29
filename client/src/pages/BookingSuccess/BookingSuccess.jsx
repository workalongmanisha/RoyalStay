import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { jsPDF } from "jspdf";

function BookingSuccess() {
  const [booking, setBooking] = useState(null);
  const [payment, setPayment] = useState(null);

  useEffect(() => {
    const bookingData = JSON.parse(
      localStorage.getItem("currentBooking")
    );

    const paymentData = JSON.parse(
      localStorage.getItem("paymentDetails")
    );

    setBooking(bookingData);
    setPayment(paymentData);
  }, []);

  if (!booking || !payment) {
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

  const downloadInvoice = () => {
    const doc = new jsPDF();

    doc.setFontSize(20);
    doc.text("RoyalStay Hotel Invoice", 20, 20);

    doc.setFontSize(12);

    doc.text(`Booking ID : ${payment.bookingId}`, 20, 40);
    doc.text(`Hotel : ${booking.hotelName}`, 20, 50);
    doc.text(`Customer : ${booking.customerName}`, 20, 60);
    doc.text(`Email : ${booking.email}`, 20, 70);
    doc.text(`Phone : ${booking.phone}`, 20, 80);

    doc.text(`Check In : ${booking.checkIn}`, 20, 90);
    doc.text(`Check Out : ${booking.checkOut}`, 20, 100);

    doc.text(`Guests : ${booking.guests}`, 20, 110);
    doc.text(`Rooms : ${booking.rooms}`, 20, 120);

    doc.text(`Payment Method : ${payment.paymentMethod}`, 20, 130);
    doc.text(`Amount Paid : ₹${payment.amount}`, 20, 140);

    doc.text(`Status : ${payment.paymentStatus}`, 20, 150);

    doc.save("RoyalStay-Invoice.pdf");
  };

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
          maxWidth: "720px",
          background: "#fff",
          borderRadius: "20px",
          padding: "45px",
          textAlign: "center",
          boxShadow: "0 20px 45px rgba(0,0,0,.25)",
        }}
      >
        <div
          style={{
            width: "110px",
            height: "110px",
            borderRadius: "50%",
            background: "#22c55e",
            color: "#fff",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            fontSize: "55px",
            margin: "0 auto 25px",
          }}
        >
          ✓
        </div>

        <h1
          style={{
            color: "#16a34a",
            fontSize: "40px",
          }}
        >
          Booking Confirmed!
        </h1>

        <p
          style={{
            color: "#666",
            marginBottom: "30px",
          }}
        >
          Thank you for choosing <b>RoyalStay Hotels.</b>
        </p>

        <div
          style={{
            background: "#f8fafc",
            borderRadius: "15px",
            padding: "25px",
            textAlign: "left",
            border: "1px solid #ddd",
          }}
        >
          <Row title="Booking ID" value={payment.bookingId} />
          <Row title="Hotel" value={booking.hotelName} />
          <Row title="Customer" value={booking.customerName} />
          <Row title="Email" value={booking.email} />
          <Row title="Phone" value={booking.phone} />
          <Row title="Check In" value={booking.checkIn} />
          <Row title="Check Out" value={booking.checkOut} />
          <Row title="Guests" value={booking.guests} />
          <Row title="Rooms" value={booking.rooms} />
          <Row title="Payment Method" value={payment.paymentMethod} />
          <Row title="Amount Paid" value={`₹${payment.amount}`} />
          <Row title="Payment Status" value={payment.paymentStatus} />
        </div>

        <div
          style={{
            marginTop: "35px",
            display: "flex",
            gap: "15px",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <button
            onClick={downloadInvoice}
            style={{
              padding: "15px 25px",
              border: "none",
              borderRadius: "10px",
              background: "#2563eb",
              color: "#fff",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            📄 Download Invoice
          </button>

          <Link to="/my-bookings">
            <button
              style={{
                padding: "15px 25px",
                border: "none",
                borderRadius: "10px",
                background: "#f59e0b",
                color: "#fff",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              📚 My Bookings
            </button>
          </Link>

          <Link to="/">
            <button
              style={{
                padding: "15px 25px",
                border: "none",
                borderRadius: "10px",
                background: "#16a34a",
                color: "#fff",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              🏠 Back To Home
            </button>
          </Link>
        </div>

        <p
          style={{
            marginTop: "25px",
            color: "#64748b",
          }}
        >
          📧 Your booking confirmation has been generated successfully.
        </p>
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
        marginBottom: "14px",
        fontSize: "17px",
      }}
    >
      <span style={{ color: "#555" }}>{title}</span>
      <strong>{value}</strong>
    </div>
  );
}

export default BookingSuccess;