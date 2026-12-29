import { useEffect, useState } from "react";
import { getHotels, deleteHotel } from "../../services/adminService";
import { useNavigate } from "react-router-dom";

function OwnerDashboard() {
  const [hotels, setHotels] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadHotels();
  }, []);

  const loadHotels = async () => {
    const data = await getHotels();
    setHotels(data);
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this hotel?"
    );

    if (!confirmDelete) return;

    try {
      await deleteHotel(id);

      alert("Hotel Deleted Successfully ✅");

      loadHotels();
    } catch (err) {
      console.log(err);
      alert("Delete Failed");
    }
  };

  // ✅ Edit Function
  const handleEdit = (hotel) => {
    localStorage.setItem(
      "editHotel",
      JSON.stringify(hotel)
    );

    navigate("/add-hotel");
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>Owner Dashboard</h1>

      <h2>Total Hotels : {hotels.length}</h2>

      <button
        onClick={() => navigate("/add-hotel")}
        style={{
          padding: "12px 20px",
          background: "#2563eb",
          color: "#fff",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          marginBottom: "20px",
          fontWeight: "bold",
          fontSize: "16px",
        }}
      >
        ➕ Add Hotel
      </button>

      <table
        border="1"
        cellPadding="10"
        style={{
          width: "100%",
          borderCollapse: "collapse",
          marginTop: "30px",
        }}
      >
        <thead>
          <tr>
            <th>Hotel</th>
            <th>City</th>
            <th>Price</th>
            <th>Rating</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {hotels.map((hotel) => (
            <tr key={hotel._id}>
              <td>{hotel.name}</td>
              <td>{hotel.city}</td>
              <td>₹{hotel.price}</td>
              <td>{hotel.rating}</td>

              <td>
             

                <button
                  onClick={() => handleDelete(hotel._id)}
                  style={deleteBtn}
                >
                  🗑 
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const editBtn = {
  background: "#2563eb",
  color: "#fff",
  border: "none",
  padding: "8px 14px",
  borderRadius: "6px",
  marginRight: "10px",
  cursor: "pointer",
};

const deleteBtn = {
  
  
  border: "none",
  padding: "8px 14px",
  borderRadius: "6px",
  cursor: "pointer",
};

export default OwnerDashboard;