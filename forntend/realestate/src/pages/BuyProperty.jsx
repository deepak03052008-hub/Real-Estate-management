import { useLocation, useNavigate } from "react-router-dom";

function BuyProperty() {
  const location = useLocation();
  const navigate = useNavigate();

  const property = location.state?.property;

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  if (!property) {
    return (
      <div className="buy-property-page">
        <div className="buy-property-box">
          <h2>Property not found</h2>

          <button
            onClick={() =>
              navigate("/available-properties")
            }
          >
            Back to Properties
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="buy-property-page">

      <div className="buy-property-box">

        <h1>Buy Property</h1>

        <div className="selected-property">

          <h2>{property.title}</h2>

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

        </div>

        <hr />

        <h2>Buyer Details</h2>

        <div className="buyer-details">

          <p>
            <strong>Username:</strong>{" "}
            {user?.name || "User"}
          </p>

          <p>
            <strong>Phone Number:</strong>{" "}
            {user?.phone || "Phone number not available"}
          </p>

          <p>
            <strong>Email:</strong>{" "}
            {user?.email || "Email not available"}
          </p>

        </div>

        <button
          className="confirm-buy-btn"
          onClick={() => {
            alert("Property purchase request submitted!");
          }}
        >
          Confirm Buy
        </button>

        <button
          className="back-button"
          onClick={() =>
            navigate("/available-properties")
          }
        >
          Back to Properties
        </button>

      </div>
    </div>
  );
}

export default BuyProperty;