import { useState } from "react";
import { useNavigate } from "react-router-dom";
import DatePicker from "react-datepicker";
import { FaMapMarkerAlt, FaCalendarAlt, FaSearch } from "react-icons/fa";
import "react-datepicker/dist/react-datepicker.css";
function SearchForm() {
 const [city, setCity] = useState("");

const [dates, setDates] = useState([null, null]);

const [startDate, endDate] = dates;

const navigate = useNavigate();
const handleSearch = () => {
  if (city.trim()) {
    navigate(`/hotels?city=${city}`);
  } else {
    navigate("/hotels");
  }
};
return (
  <div
    style={{
      maxWidth: "1150px",
      margin: " 40px auto",
      background: "#fff",
      borderRadius: "60px",
      padding: "12px",
      display: "flex",
      alignItems: "center",
      gap: "15px",
      position: "relative",
      zIndex: 100,
    }}
  >
    {/* City */}

    <div
      style={{
        flex: 2,
        display: "flex",
        alignItems: "center",
        gap: "12px",
        paddingLeft: "20px",
        borderRight: "1px solid #ddd",
      }}
    >
      <FaMapMarkerAlt color="#2563eb" size={22} />

     <input
  type="text"
  placeholder="Search City..."
  value={city}
  onChange={(e) => setCity(e.target.value)}
  style={{
    width: "100%",
    border: "none",
    outline: "none",
    background: "transparent", // <-- black background hata dega
    color: "#000",             // text black
    fontSize: "17px",
    fontWeight: "500",
    boxShadow: "none",
  }}
/>
    </div>

    {/* Calendar */}

    <div
      style={{
        flex: 1,
        display: "flex",
        justifyContent: "center",
      }}
    >
      <DatePicker
        selected={startDate}
        onChange={(update) => setDates(update)}
        startDate={startDate}
        endDate={endDate}
        selectsRange
        customInput={
          <button
            style={{
              width: "58px",
              height: "58px",
              borderRadius: "50%",
              border: "none",
              background: "#2563eb",
              color: "#fff",
              cursor: "pointer",
              fontSize: "22px",
            }}
          >
            <FaCalendarAlt />
          </button>
        }
      />
    </div>

    {/* Search */}

    <button
      onClick={handleSearch}
      style={{
        width: "240px",
        height: "58px",
        border: "none",
        borderRadius: "40px",
        background: "linear-gradient(90deg,#2563eb,#1d4ed8)",
        color: "#fff",
        fontWeight: "bold",
        fontSize: "17px",
        cursor: "pointer",
      }}
    >
      <FaSearch style={{ marginRight: "8px" }} />

      Search Hotels
    </button>
  </div>
);}

export default SearchForm;