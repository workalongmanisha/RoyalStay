import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getHotelById } from "../../services/hotelService";
import "./HotelDetails.css";

function HotelDetails() {
  const { id } = useParams();
  const [hotel, setHotel] = useState(null);
const navigate = useNavigate();
  useEffect(() => {
    fetchHotel();
  }, [id]);

  async function fetchHotel() {
    try {
      const data = await getHotelById(id);
      setHotel(data);
    } catch (error) {
      console.log(error);
    }
  }

  if (!hotel) {
    return <h2 style={{ textAlign: "center", marginTop: "100px" }}>Loading...</h2>;
  }

  return (
    <section className="hotelDetails">

      <div className="hotelBanner">
        <img src={hotel.image} alt={hotel.name} />
      </div>

      <div className="hotelInfo">

        <div className="left">

          <h1>{hotel.name}</h1>

          <p>📍 {hotel.city}</p>

          <p>⭐ {hotel.rating} Rating</p>

          <h2>₹ {hotel.price} / Night</h2>

          <p>
            Experience luxury, comfort and premium hospitality at one of the
            finest hotels in {hotel.city}. Enjoy world-class amenities and
            unforgettable stays.
          </p>

          <h3>Amenities</h3>

          <ul>
            <li>✅ Free WiFi</li>
            <li>✅ Swimming Pool</li>
            <li>✅ Restaurant</li>
            <li>✅ Spa</li>
            <li>✅ Parking</li>
            <li>✅ Gym</li>
          </ul>

        </div>

        <div className="right">

          <div className="bookingCard">

            <h2>₹ {hotel.price}</h2>

            <p>Per Night</p>
<button
  onClick={() => {
    localStorage.setItem(
      "selectedHotel",
      JSON.stringify(hotel)
    );
    window.location.href = `/booking/${hotel._id}`;
  }}
>
  Book Now
</button>

          </div>

        </div>

      </div>

    </section>
  );
}

export default HotelDetails;