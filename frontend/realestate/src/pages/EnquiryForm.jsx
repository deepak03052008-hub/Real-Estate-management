import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

function EnquiryForm() {

  const navigate = useNavigate();
  const location = useLocation();

  const property = location.state?.property;

  const [formData, setFormData] = useState({
    customerName: "",
    email: "",
    phone: "",
    message: "",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    setMessage("");
    setError("");

    try {

      await axios.post(
        "http://localhost:5000/api/enquiries",
        {
          ...formData,
          propertyId: property?._id,
          propertyTitle: property?.title,
        }
      );

      setMessage(
        "Enquiry submitted successfully!"
      );

      setFormData({
        customerName: "",
        email: "",
        phone: "",
        message: "",
      });

    } catch (error) {

      setError(
        error.response?.data?.message ||
        "Failed to submit enquiry"
      );

    }
  };

  return (
    <div className="form-page">

      <div className="form-box">

        <h1>
          Enquiry Form
        </h1>

        {property && (
          <div className="selected-property">

            <h3>
              Property
            </h3>

            <p>
              <strong>
                {property.title}
              </strong>
            </p>

            <p>
              ₹{property.price}
            </p>

            <p>
              {property.location}
            </p>

          </div>
        )}

        {message && (
          <p className="success-message">
            {message}
          </p>
        )}

        {error && (
          <p className="error-message">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit}>

          <label>
            Customer Name
          </label>

          <input
            type="text"
            name="customerName"
            placeholder="Enter customer name"
            value={formData.customerName}
            onChange={handleChange}
            required
          />

          <label>
            Email
          </label>

          <input
            type="email"
            name="email"
            placeholder="Enter email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label>
            Phone
          </label>

          <input
            type="tel"
            name="phone"
            placeholder="Enter phone number"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <label>
            Message
          </label>

          <textarea
            name="message"
            placeholder="Enter your enquiry"
            value={formData.message}
            onChange={handleChange}
            rows="5"
            required
          />

          <button type="submit">
            Submit Enquiry
          </button>

        </form>

        <button
          className="back-button"
          onClick={() =>
            navigate("/available-properties")
          }
        >
          ← Back
        </button>

      </div>

    </div>
  );
}

export default EnquiryForm;