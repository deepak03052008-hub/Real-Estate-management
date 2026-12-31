const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const propertyRoutes = require("./routes/propertyRoutes");
const enquiryRoutes = require("./routes/enquiryRoutes");
const bookingRoutes = require("./routes/bookingRoutes");

const app = express();

connectDB();

app.use(cors());

app.use(express.json());

app.get("/", (req, res) => {
  res.send(
    "Real Estate Management Portal Backend Running"
  );
});

// Authentication
app.use(
  "/api/auth",
  authRoutes
);

// Properties
app.use(
  "/api/properties",
  propertyRoutes
);

// Enquiries
app.use(
  "/api/enquiries",
  enquiryRoutes
);

// Bookings
app.use(
  "/api/bookings",
  bookingRoutes
);

const PORT = 5000;

app.listen(PORT, () => {
  console.log(
    `Server running on http://localhost:${PORT}`
  );
});