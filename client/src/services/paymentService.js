import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { createPayment } from "../../services/paymentService";

function Payment() {
  const navigate = useNavigate();

  const [method, setMethod] = useState("UPI");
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

  const total = booking.totalAmount + gst + serviceCharge;

  const handlePayment = async () => {
    const paymentData = {
      bookingId: Date.now(),

      hotelId: booking.hotelId,

      hotelName: booking.hotelName,

      customerName: booking.customerName,

      amount: total,

      paymentMethod: method,

      paymentStatus: "Paid",

      paymentDate: new Date().toLocaleString(),
    };

    try {
      await createPayment(paymentData);

      localStorage.setItem(
        "paymentDetails",
        JSON.stringify(paymentData)
      );

      alert("Payment Successful ✅");

      navigate("/booking-success");
    } catch (error) {
      console.log(error);
      alert("Payment Failed");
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
          }}
        >
          Secure Payment
        </h1>

        <p
          style={{
            textAlign: "center",
            color: "#666",
            marginBottom: "30px",
          }}
        >
          Complete your payment securely.
        </p>

        <div
          style={{
            background: "#f8fafc",
            borderRadius: "15px",
            padding: "25px",
          }}
        >
          <h2
            style={{
              color: "#2563eb",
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
              value="Credit Card"
              checked={method === "Credit Card"}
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
              borderRadius: "12px",
              padding: "20px",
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

            <PaymentRow
              title="Hotel"
              value={booking.hotelName}
            />

            <PaymentRow
              title="Customer"
              value={booking.customerName}
            />

            <PaymentRow
              title="Room Charges"
              value={`₹${booking.totalAmount}`}
            />

            <PaymentRow
              title="GST (18%)"
              value={`₹${gst}`}
            />

            <PaymentRow
              title="Service Charge"
              value={`₹${serviceCharge}`}
            />

            <hr style={{ margin: "20px 0" }} />

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontWeight: "bold",
                fontSize: "24px",
                color: "#2563eb",
              }}
            >
              <span>Total</span>

              <span>₹{total}</span>
            </div>
          </div>
        </div>

        <button
          onClick={handlePayment}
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
          Pay Securely →
        </button>

        <p
          style={{
            textAlign: "center",
            marginTop: "20px",
            color: "#64748b",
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