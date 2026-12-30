import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { getHotels } from "../../services/hotelService.js";
import "./Hotels.css";

function Hotels() {

  const [hotels, setHotels] = useState([]);
  const [searchParams] = useSearchParams();

  const city = searchParams.get("city");

  const [search, setSearch] = useState("");

  const [showFilter, setShowFilter] = useState(false);

  const [filters, setFilters] = useState({
    sort: "recommended",
    price: "all",
    pool: false,
    parking: false,
    wifi: false,
    breakfast: false,
    ac: false,
    restaurant: false,
    gym: false,
    spa: false,
    roomService: false,
    petFriendly: false,
    rating: ""
  });

  useEffect(() => {
    fetchHotels();
  }, []);

async function fetchHotels() {
  try {
    const data = await getHotels();

    console.log("API DATA =", data);

    setHotels(data);
  } catch (error) {
    console.log(error);
  }
}

  function resetFilters() {

    setFilters({
      sort: "recommended",
      price: "all",
      pool: false,
      parking: false,
      wifi: false,
      breakfast: false,
      ac: false,
      restaurant: false,
      gym: false,
      spa: false,
      roomService: false,
      petFriendly: false,
      rating: ""
    });

    setSearch("");

    setShowFilter(false);

  }

  function applyFilters() {
    setShowFilter(false);
  }

  const filteredHotels = hotels.filter((hotel) => {

    const matchesSearch =
      hotel.name.toLowerCase().includes(search.toLowerCase()) ||
      hotel.city.toLowerCase().includes(search.toLowerCase());

    const matchesCity =
      city && city.trim() !== ""
        ? hotel.city.toLowerCase().includes(city.toLowerCase())
        : true;

    return matchesSearch && matchesCity;

  });
    return (
    <section className="hotels">

      <div className="hotel-header">
        <h1>Luxury Hotels</h1>
        <p>Discover Premium Hotels Across India</p>
      </div>

      <div className="hotelSearchBar">

        <input
          type="text"
          placeholder="Search Hotel or City..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button className="searchBtn">
          Search
        </button>

        <div className="filterWrapper">

          <button
            className="filterBtn"
            onClick={() => setShowFilter(!showFilter)}
          >
            ⚙ Filter ▼
          </button>

          {showFilter && (

            <div className="filterBox">

              <h4>Sort By</h4>

              <label><input type="radio" name="sort" /> Recommended</label>
              <label><input type="radio" name="sort" /> Price Low → High</label>
              <label><input type="radio" name="sort" /> Price High → Low</label>
              <label><input type="radio" name="sort" /> Rating High → Low</label>
              <label><input type="radio" name="sort" /> Newest</label>

              <hr />

              <h4>Price Range</h4>

              <label><input type="checkbox" /> Under ₹5,000</label>
              <label><input type="checkbox" /> ₹5,000 - ₹10,000</label>
              <label><input type="checkbox" /> ₹10,000 - ₹20,000</label>
              <label><input type="checkbox" /> Above ₹20,000</label>

              <hr />

              <h4>Amenities</h4>

              <label><input type="checkbox" /> Pool</label>
              <label><input type="checkbox" /> Parking</label>
              <label><input type="checkbox" /> Free WiFi</label>
              <label><input type="checkbox" /> Air Conditioning</label>
              <label><input type="checkbox" /> Breakfast</label>
              <label><input type="checkbox" /> Restaurant</label>
              <label><input type="checkbox" /> Gym</label>
              <label><input type="checkbox" /> Spa</label>
              <label><input type="checkbox" /> Room Service</label>
              <label><input type="checkbox" /> Pet Friendly</label>

              <hr />

              <h4>Guest Rating</h4>

              <label><input type="radio" name="rating" /> ⭐⭐⭐⭐⭐</label>
              <label><input type="radio" name="rating" /> ⭐⭐⭐⭐ & Above</label>
              <label><input type="radio" name="rating" /> ⭐⭐⭐ & Above</label>

              <div className="filterButtons">

                <button
                  className="resetBtn"
                  onClick={resetFilters}
                >
                  Reset
                </button>

                <button
                  className="applyBtn"
                  onClick={applyFilters}
                >
                  Apply Filters
                </button>

              </div>

            </div>

          )}

        </div>

      </div>

      <div className="hotel-grid">

        {filteredHotels.length > 0 ? (

          filteredHotels.map((hotel) => (

            <div className="hotel-card" key={hotel.id}>

              <div className="hotel-image">

                <img
                  src={hotel.image}
                  alt={hotel.name}
                />

                <span className="offer">
                  30% OFF
                </span>

              </div>

              <div className="hotel-content">

                <h2>{hotel.name}</h2>

                <p>📍 {hotel.city}</p>

                <p>⭐ {hotel.rating}</p>

                <p>🛏 Deluxe Room</p>

                <p>🍽 Free Breakfast Included</p>

                <p>📶 Free WiFi</p>

                <p>🚗 Free Parking</p>

                <h3>₹ {hotel.price} / Night</h3>

                <Link to={`/hotel/${hotel._id}`}>
                  <button>
                    View Details
                  </button>
                </Link>

              </div>

            </div>

          ))

        ) : (

          <h2 className="noHotel">
            No Hotels Found
          </h2>

        )}

      </div>

    </section>
  );

}

export default Hotels;