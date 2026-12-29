import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Payment() {
  const navigate = useNavigate();
  const [method, setMethod] = useState("UPI");

const handlePayment = () => {
  const booking = JSON.parse(localStorage.getItem("currentBooking"));

  const paymentDetails = {
    bookingId: "BK" + Date.now(),
    paymentMethod: method,
    amount: booking
      ? booking.totalAmount + Math.round(booking.totalAmount * 0.18) + 250
      : 5560,
    paymentStatus: "Paid",
  };

  localStorage.setItem(
    "paymentDetails",
    JSON.stringify(paymentDetails)
  );
// Current booking
const currentBooking = JSON.parse(localStorage.getItem("currentBooking"));

// Purani bookings
const myBookings =
  JSON.parse(localStorage.getItem("myBookings")) || [];

// Nayi booking add karo
myBookings.push({
  ...currentBooking,
  ...paymentDetails,
  bookingDate: new Date().toLocaleDateString(),
});

// Save
localStorage.setItem(
  "myBookings",
  JSON.stringify(myBookings)
);
  alert("Payment Successful ✅");
  navigate("/booking-success");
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
          maxWidth: "760px",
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
            fontSize: "42px",
            marginBottom: "10px",
          }}
        >
          Secure Payment
        </h1>

        <p
          style={{
            textAlign: "center",
            color: "#666",
            marginBottom: "35px",
          }}
        >
          Choose your preferred payment method
        </p>

        <div
          style={{
            background: "#f8fafc",
            border: "1px solid #e5e7eb",
            borderRadius: "15px",
            padding: "25px",
          }}
        >
          <h2
            style={{
              color: "#1e3a8a",
              marginBottom: "20px",
            }}
          >
            Payment Methods
          </h2>

          <label style={optionStyle}>
            <input
              type="radio"
              value="UPI"
              checked={method === "UPI"}
              onChange={(e) => setMethod(e.target.value)}
            />
            <span>📱 UPI Payment</span>
          </label>

          <label style={optionStyle}>
            <input
              type="radio"
              value="Card"
              checked={method === "Card"}
              onChange={(e) => setMethod(e.target.value)}
            />
            <span>💳 Credit / Debit Card</span>
          </label>

          <label style={optionStyle}>
            <input
              type="radio"
              value="Net Banking"
              checked={method === "Net Banking"}
              onChange={(e) => setMethod(e.target.value)}
            />
            <span>🏦 Net Banking</span>
          </label>

          <label style={optionStyle}>
            <input
              type="radio"
              value="Wallet"
              checked={method === "Wallet"}
              onChange={(e) => setMethod(e.target.value)}
            />
            <span>👛 Wallet</span>
          </label>

          <div
            style={{
              marginTop: "30px",
              background: "#eff6ff",
              padding: "20px",
              borderRadius: "12px",
              border: "1px solid #bfdbfe",
            }}
          >
            <h3
              style={{
                color: "#2563eb",
                marginBottom: "15px",
              }}
            >
              Payment Summary
            </h3>

            <PaymentRow title="Room Charges" value="₹4500" />
            <PaymentRow title="GST" value="₹810" />
            <PaymentRow title="Service Charge" value="₹250" />

            <hr
              style={{
                margin: "15px 0",
                border: "1px dashed #ccc",
              }}
            />

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontWeight: "bold",
                fontSize: "22px",
                color: "#1e3a8a",
              }}
            >
              <span>Total</span>
              <span>₹5560</span>
            </div>
          </div>
        </div>

        <button
          onClick={handlePayment}
          style={{
            width: "100%",
            marginTop: "35px",
            padding: "17px",
            background: "linear-gradient(90deg,#2563eb,#1d4ed8)",
            color: "#fff",
            border: "none",
            borderRadius: "12px",
            fontSize: "18px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Pay Securely →
        </button>

        <p
          style={{
            textAlign: "center",
            marginTop: "20px",
            color: "#64748b",
            fontSize: "15px",
          }}
        >
          🔒 Your payment is secured with 256-bit SSL Encryption
        </p>
      </div>
    </div>
  );
}

function PaymentRow({ title, value }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        marginBottom: "12px",
      }}
    >
      <span>{title}</span>
      <strong>{value}</strong>
    </div>
  );
}

const optionStyle = {
  display: "flex",
  alignItems: "center",
  gap: "12px",
  padding: "15px",
  marginBottom: "15px",
  border: "1px solid #dbeafe",
  borderRadius: "10px",
  cursor: "pointer",
  background: "#fff",
  fontSize: "17px",
};

export default Payment;