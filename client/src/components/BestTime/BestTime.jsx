
import { useEffect, useState } from "react";
import { getBestTime } from "../../services/bestTimeService";
import "./BestTime.css";

function BestTime() {
  const [data, setData] = useState([]);
  const [selectedCity, setSelectedCity] = useState("Jaipur");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      const result = await getBestTime();

      const cities = Array.isArray(result) ? result : [];
      setData(cities);

      if (cities.length > 0) {
        const jaipur = cities.find(
          (item) =>
            item.city?.toLowerCase() === "jaipur"
        );

        setSelectedCity(jaipur ? jaipur.city : cities[0].city);
      }
    } catch (error) {
      console.error("BestTime API Error:", error);
      setData([]);
    } finally {
      setLoading(false);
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

      {loading ? (
        <p className="bestTimeMessage">Loading city data...</p>
      ) : data.length === 0 ? (
        <p className="bestTimeMessage">
          Best time information is currently unavailable.
        </p>
      ) : (
        <>
          <div className="cityTabs">
            {data.map((item) => (
              <button
                type="button"
                key={item._id || item.city}
                className={
                  selectedCity === item.city ? "active" : ""
                }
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

                {Array.isArray(currentCity.months) &&
                currentCity.months.length > 0 ? (
                  currentCity.months.map((month, index) => (
                    <div className="monthRow" key={index}>
                      <span>{month.month}</span>
                      <strong>{month.price}</strong>
                    </div>
                  ))
                ) : (
                  <p className="bestTimeMessage">
                    Monthly prices are not available.
                  </p>
                )}
              </div>
            </div>
          )}
        </>
      )}
    </section>
  );
}

export default BestTime;
