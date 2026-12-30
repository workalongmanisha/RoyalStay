import { useEffect, useState } from "react";
import { getBestTime } from "../../services/bestTimeService";
import "./BestTime.css";

function BestTime() {
  const [data, setData] = useState([]);
  const [selectedCity, setSelectedCity] = useState("Jaipur");

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      const result = await getBestTime();
      setData(result);

      if (result.length > 0) {
        setSelectedCity(result[0].city);
      }
    } catch (error) {
      console.log(error);
    }
  }

  const currentCity = data.find(
    (item) => item.city === selectedCity
  );

  return (
    <section className="bestTime">

      <div className="heading">
        <h2>Discover the Best Time to Book</h2>
      
      </div>

      <div className="cityTabs">
        {data.map((item) => (
          <button
            key={item.city}
            className={selectedCity === item.city ? "active" : ""}
            onClick={() => setSelectedCity(item.city)}
          >
            {item.city}
          </button>
        ))}
      </div>

      {currentCity && (
        <div className="bestTimeCard">

          <div className="leftImage">
            <img
              src={currentCity.image}
              alt={currentCity.city}
            />
          </div>

          <div className="rightData">

            <h3>{currentCity.city}</h3>

          {(currentCity.months || []).map((month, index) => (
              <div className="monthRow" key={index}>
                <span>{month.month}</span>
                <strong>{month.price}</strong>
              </div>
            ))}

          </div>

        </div>
      )}

    </section>
  );
}

export default BestTime;