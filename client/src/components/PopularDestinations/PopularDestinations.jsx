import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getHotels } from "../../services/hotelService";
import "./PopularDestinations.css";

function PopularDestinations() {
  const [cities, setCities] = useState([]);

  useEffect(() => {
    fetchCities();
  }, []);

  async function fetchCities() {
    try {
      const hotels = await getHotels();

      const groupedCities = hotels.reduce((acc, hotel) => {
        if (!acc[hotel.city]) {
          acc[hotel.city] = {
            city: hotel.city,
            image: hotel.image,
            count: 1,
          };
        } else {
          acc[hotel.city].count++;
        }

        return acc;
      }, {});

      setCities(Object.values(groupedCities));
    } catch (error) {
      console.log(error);
    }
  }

  const firstRow = cities.slice(0, 5);
  const secondRow = cities.slice(5, 10);

  const renderCards = (data) =>
    data.map((city, index) => (
      <div className="destinationCard" key={index}>
        <img src={city.image} alt={city.city} />

        <div className="destination-overlay">
          <h3>{city.city}</h3>

          <p>{city.count} Luxury Hotels</p>

          <Link to={`/hotels?city=${city.city}`}>
            <button>Explore →</button>
          </Link>
        </div>
      </div>
    ));

  return (
    <section className="destinations">
      <h2>Explore Popular Destinations</h2>

      <p>Discover India's most loved travel destinations</p>

      <div className="destinationRow">
        {renderCards(firstRow)}
      </div>

      <div className="destinationRow">
        {renderCards(secondRow)}
      </div>
    </section>
  );
}

export default PopularDestinations;