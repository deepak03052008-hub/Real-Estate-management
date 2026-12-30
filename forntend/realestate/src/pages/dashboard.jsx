import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Dashboard() {
  const navigate = useNavigate();

  const [counts, setCounts] = useState({
    total: 0,
    available: 0,
    sold: 0,
  });

  const loadDashboard = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/properties/dashboard/count"
      );

      setCounts(response.data);
    } catch (error) {
      console.error("Dashboard error:", error);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  return (
    <div className="dashboard">

      <div className="dashboard-header">

        <h1>
          Real Estate Management Portal
        </h1>

        <p>
          Property Management Dashboard
        </p>

        <button
          className="add-property-btn"
          onClick={() => navigate("/add-property")}
        >
          + Add Property
        </button>

      </div>

      <div className="dashboard-cards">

        {/* TOTAL */}

        <div className="dashboard-card total-card">

          <div className="card-icon">
            🏠
          </div>

          <div className="card-content">

            <h3>
              Total Properties
            </h3>

            <h2>
              {counts.total}
            </h2>

            <p>
              All Properties
            </p>

          </div>

        </div>


        {/* AVAILABLE */}

        <div
          className="dashboard-card available-card"
          onClick={() =>
            navigate("/available-properties")
          }
          style={{
            cursor: "pointer",
          }}
        >

          <div className="card-icon">
            ✓
          </div>

          <div className="card-content">

            <h3>
              Available Properties
            </h3>

            <h2>
              {counts.available}
            </h2>

            <p>
              Click to view available
            </p>

          </div>

        </div>


        {/* SOLD */}

        <div className="dashboard-card sold-card">

          <div className="card-icon">
            ✓
          </div>

          <div className="card-content">

            <h3>
              Sold Properties
            </h3>

            <h2>
              {counts.sold}
            </h2>

            <p>
              Successfully Sold
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;