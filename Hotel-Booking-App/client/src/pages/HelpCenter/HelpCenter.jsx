import "./HelpCenter.css";

function HelpCenter() {
  return (
    <section className="page">
      <h1>Help Center</h1>

      <div className="box">
        <h3>Frequently Asked Questions</h3>

        <p><b>How do I book a hotel?</b></p>
        <p>Select your hotel → View Details → Book Now → Payment.</p>

        <p><b>Can I cancel my booking?</b></p>
        <p>Yes, you can cancel eligible bookings from My Bookings.</p>

        <p><b>How do I contact support?</b></p>
        <p>Email: support@royalstay.com</p>

        <p><b>Payment Methods</b></p>
        <p>UPI, Credit Card, Debit Card and Net Banking.</p>
      </div>
    </section>
  );
}

export default HelpCenter;