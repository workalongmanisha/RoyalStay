import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home/Home";
import Hotels from "./pages/Hotels/Hotels";
import HotelDetails from "./pages/HotelDetails/HotelDetails";
import Booking from "./pages/Bookings/Booking";
import BookingSuccess from "./pages/BookingSuccess/BookingSuccess";
import Checkout from "./pages/Checkout/Checkout";
import Payment from "./pages/Payment/Payment";
import MyBookings from "./pages/MyBookings/MyBookings";
import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";
import Contact from "./pages/Contact/Contact";
import About from "./pages/About/About";
import HelpCenter from "./pages/HelpCenter/HelpCenter";
import Privacy from "./pages/Privacy/Privacy";
import Terms from "./pages/Terms/Terms";
import OwnerDashboard from "./pages/Admin/OwnerDashboard";
import AddHotel from "./pages/Admin/AddHotel";
import OwnerLogin from "./pages/Admin/OwnerLogin";
function App() {

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/hotels" element={<Hotels />} />
      <Route path="/hotel/:id" element={<HotelDetails />} />
      <Route path="/booking/:id" element={<Booking />} />
      <Route path="/booking-success" element={<BookingSuccess />}/>
      <Route path="/checkout" element={<Checkout />} />
     <Route path="/payment" element={<Payment />} />
     <Route path="/contact" element={<Contact />} />
     <Route path="/about" element={<About />} />
<Route path="/login" element={<Login />} />
<Route path="/register" element={<Register />} />
<Route path="/my-bookings" element={<MyBookings />} />
<Route path="/help-center" element={<HelpCenter />} />
<Route path="/privacy-policy" element={<Privacy />} />
<Route path="/terms" element={<Terms />} />
<Route path="/owner-dashboard" element={<OwnerDashboard />} />
<Route path="/add-hotel" element={<AddHotel />} />
<Route path="/owner-login" element={<OwnerLogin />} />
    </Routes>
  );
}

export default App;