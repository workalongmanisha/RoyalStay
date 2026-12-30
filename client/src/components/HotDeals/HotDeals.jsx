import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getHotels } from "../../services/hotelService.js";
import "./HotDeals.css";

function HotDeals() {
  const [hotels, setHotels] = useState([]);
const [selectedCity, setSelectedCity] = useState("");

  useEffect(() => {
    fetchHotels();

  }, []);

const fetchHotels = async () => {
  try {
    const data = await getHotels();

    console.log("API DATA =", data);

    setHotels(data);

    if (data.length > 0) {
      setSelectedCity(data[0].city);
    }
  } catch (error) {
    console.log(error);
  }
};
const cities = [...new Set(hotels.map((hotel) => hotel.city))];

const filteredHotels = hotels.filter(
  (hotel) =>
    hotel.city.toLowerCase().trim() ===
    selectedCity.toLowerCase().trim()
    
);
console.log("Selected City =", selectedCity);
console.log("Hotels =", hotels);
console.log("Filtered =", filteredHotels);

console.log(filteredHotels);

  return (
    <section className="hotDeals">

      <div className="heading">
        <h2>🔥 Hot Deals in Popular Cities</h2>
      </div>

      <div className="cityTabs">
        {cities.map((city) => (
          <button
            key={city}
            className={selectedCity === city ? "active" : ""}
            onClick={() => setSelectedCity(city)}
          >
            {city}
          </button>
        ))}
      </div>

      <div className="dealGrid">

        {filteredHotels.length > 0 ? (
         filteredHotels.slice(0, 4).map((hotel) => (
            <div className="dealCard" key={hotel._id}>

              <div className="imageBox">

                <img
                  src={hotel.image}
                  alt={hotel.name}
                />

                <span className="offer">
                  30% OFF
                </span>

              </div>

              <div className="dealContent">

                <h3>{hotel.name}</h3>

                <p>📍 {hotel.city}</p>

                <p>⭐ {hotel.rating}</p>

                <h4>₹ {hotel.price}</h4>

                <Link to={`/hotel/${hotel._id}`}>
                  <button>
                    View Details
                  </button>
                </Link>

              </div>

            </div>
          ))
        ) : (
          <h3>No Hotels Available</h3>
        )}

      </div>

    </section>
  );
}

export default HotDeals;