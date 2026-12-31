import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function AvailableProperties() {
  const navigate = useNavigate();

  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAvailableProperties();
  }, []);

  const loadAvailableProperties = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/properties/available"
      );

      setProperties(response.data);
    } catch (error) {
      console.error(
        "Available properties error:",
        error
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="available-properties-page">

      <div className="available-properties-header">

        <h1>
          Available Properties
        </h1>

        <p>
          Properties currently available
        </p>

        <button
          className="back-button"
          onClick={() => navigate("/dashboard")}
        >
          ← Back to Dashboard
        </button>

      </div>

      {loading ? (

        <div className="property-message">
          <h2>Loading Properties...</h2>
        </div>

      ) : properties.length === 0 ? (

        <div className="property-message">
          <h2>No Available Properties</h2>

          <p>
            No properties are currently available.
          </p>
        </div>

      ) : (

        <div className="available-property-grid">

          {properties.map((property) => (

            <div
              className="available-property-card"
              key={property._id}
            >

              {property.image && (
                <img
                  src={property.image}
                  alt={property.title}
                  className="available-property-image"
                />
              )}

              <div className="available-property-content">

                <h2>
                  {property.title}
                </h2>

                <p>
                  <strong>Type:</strong>{" "}
                  {property.type}
                </p>

                <p>
                  <strong>Price:</strong>{" "}
                  ₹{property.price}
                </p>

                <p>
                  <strong>Area:</strong>{" "}
                  {property.area}
                </p>

                <p>
                  <strong>Bedrooms:</strong>{" "}
                  {property.bedrooms}
                </p>

                <p>
                  <strong>Location:</strong>{" "}
                  {property.location}
                </p>

                <p>
                  <strong>Description:</strong>{" "}
                  {property.description}
                </p>

                {/* Enquiry Button */}
                <button
                  className="enquiry-btn"
                  onClick={() =>
                    navigate("/enquiry", {
                      state: {
                        property: property,
                      },
                    })
                  }
                >
                  Enquiry Form
                </button>

                {/* Booking Button */}
                <button
                  className="booking-btn"
                  onClick={() =>
                    navigate("/booking", {
                      state: {
                        property: property,
                      },
                    })
                  }
                >
                  Booking Form
                </button>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default AvailableProperties;