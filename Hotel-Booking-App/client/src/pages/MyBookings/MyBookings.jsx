function MyBookings() {
  return (
   <div className="my-bookings">

<div className="booking-container">

<h1 className="booking-title">
📖 My Bookings
</h1>

<div className="booking-card">

<div className="booking-left">

<h2>🏨 Royal Palace Hotel</h2>

<p>📍 Jaipur</p>

<p>📅 20 July - 22 July</p>

<p>👤 Guests : 2</p>

<p>🛏 Deluxe Room</p>

<span className="status">
✅ Confirmed
</span>

</div>

<div className="booking-right">

<button className="invoice-btn">
📄 Download Invoice
</button>

</div>

</div>

</div>

</div>)
}

export default MyBookings;