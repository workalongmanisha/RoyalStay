import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addHotel } from "../../services/adminService";

function AddHotel() {
  const navigate = useNavigate();

  const [hotel, setHotel] = useState({
    name: "",
    city: "",
    image: "",
    price: "",
    rating: "",
    description: "",
    amenities: "",
  });

  const handleChange = (e) => {
    setHotel({
      ...hotel,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const hotelData = {
        ...hotel,

        
        image: hotel.image,

        price: Number(hotel.price),
        rating: Number(hotel.rating),

        amenities: hotel.amenities
          .split(",")
          .map((item) => item.trim()),
      };

      await addHotel(hotelData);

      alert("Hotel Added Successfully ✅");

      navigate("/owner-dashboard");
    } catch (err) {
      console.log(err);

      alert(err.response?.data?.message || err.message);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f4f7fc",
        padding: "40px",
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          maxWidth: "700px",
          margin: "auto",
          background: "#fff",
          padding: "30px",
          borderRadius: "15px",
          boxShadow: "0 10px 30px rgba(0,0,0,.15)",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            color: "#1e3a8a",
            marginBottom: "30px",
          }}
        >
          Add New Hotel
        </h1>

        <input
          type="text"
          name="name"
          placeholder="Hotel Name"
          value={hotel.name}
          onChange={handleChange}
          style={inputStyle}
          required
        />

        <input
          type="text"
          name="city"
          placeholder="City"
          value={hotel.city}
          onChange={handleChange}
          style={inputStyle}
          required
        />

<input
  type="text"
  name="image"
  placeholder="Image URL"
  value={hotel.image}
  onChange={handleChange}
  style={inputStyle}
  required
/>

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={hotel.price}
          onChange={handleChange}
          style={inputStyle}
          required
        />

        <input
          type="number"
          step="0.1"
          name="rating"
          placeholder="Rating"
          value={hotel.rating}
          onChange={handleChange}
          style={inputStyle}
          required
        />

        <textarea
          name="description"
          placeholder="Description"
          value={hotel.description}
          onChange={handleChange}
          style={{
            ...inputStyle,
            height: "120px",
          }}
        />

        <input
          type="text"
          name="amenities"
          placeholder="Amenities (Comma Separated)"
          value={hotel.amenities}
          onChange={handleChange}
          style={inputStyle}
        />

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "15px",
            background: "#2563eb",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            fontSize: "18px",
            cursor: "pointer",
          }}
        >
          Save Hotel
        </button>
      </form>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "14px",
  marginBottom: "18px",
  border: "1px solid #ddd",
  borderRadius: "8px",
  fontSize: "16px",
  boxSizing: "border-box",
};

export default AddHotel;