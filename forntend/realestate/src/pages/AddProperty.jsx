import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function AddProperty() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    type: "",
    price: "",
    area: "",
    bedrooms: "",
    location: "",
    description: "",
    image: "",
  });

  const [error, setError] = useState("");


  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };


  const handleSubmit = async (e) => {

    e.preventDefault();

    setError("");

    try {

      await axios.post(
        "http://localhost:5000/api/properties",
        formData
      );


      navigate("/dashboard");

    } catch (error) {

      setError(
        error.response?.data?.message ||
        "Failed to add property"
      );

    }

  };


  return (
    <div className="add-property-page">

      <div className="add-property-box">

        <h1>Add Property</h1>

        <p>
          Enter the property details below
        </p>


        {error && (
          <p
            style={{
              color: "red",
              textAlign: "center",
              marginBottom: "15px",
            }}
          >
            {error}
          </p>
        )}


        <form onSubmit={handleSubmit}>

          <label>
            Property Title
          </label>

          <input
            type="text"
            name="title"
            placeholder="Enter property title"
            value={formData.title}
            onChange={handleChange}
            required
          />


          <label>
            Property Type
          </label>

          <select
            name="type"
            value={formData.type}
            onChange={handleChange}
            required
          >

            <option value="">
              Select Property Type
            </option>

            <option value="House">
              House
            </option>

            <option value="Apartment">
              Apartment
            </option>

            <option value="Villa">
              Villa
            </option>

            <option value="Plot">
              Plot
            </option>

            <option value="Commercial">
              Commercial
            </option>

          </select>


          <label>
            Price
          </label>

          <input
            type="number"
            name="price"
            placeholder="Enter property price"
            value={formData.price}
            onChange={handleChange}
            required
          />


          <label>
            Area
          </label>

          <input
            type="text"
            name="area"
            placeholder="Example: 1200 sq.ft"
            value={formData.area}
            onChange={handleChange}
            required
          />


          <label>
            Bedrooms
          </label>

          <input
            type="number"
            name="bedrooms"
            placeholder="Enter number of bedrooms"
            value={formData.bedrooms}
            onChange={handleChange}
            min="0"
            required
          />


          <label>
            Location
          </label>

          <input
            type="text"
            name="location"
            placeholder="Enter property location"
            value={formData.location}
            onChange={handleChange}
            required
          />


          <label>
            Description
          </label>

          <textarea
            name="description"
            placeholder="Enter property description"
            value={formData.description}
            onChange={handleChange}
            rows="5"
            required
          />


          <label>
            Property Image URL
          </label>

          <input
            type="text"
            name="image"
            placeholder="Enter image URL"
            value={formData.image}
            onChange={handleChange}
          />


          <button type="submit">
            Add Property
          </button>

        </form>


        <button
          className="back-button"
          onClick={() =>
            navigate("/dashboard")
          }
        >
          Back to Dashboard
        </button>

      </div>

    </div>
  );
}

export default AddProperty;