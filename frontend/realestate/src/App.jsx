import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import AddProperty from "./pages/AddProperty";
import AvailableProperties from "./pages/AvailableProperties";
import EnquiryForm from "./pages/EnquiryForm";
import BookingForm from "./pages/BookingForm";

import "./App.css";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Navigate to="/register" />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/add-property"
          element={<AddProperty />}
        />

        <Route
          path="/available-properties"
          element={<AvailableProperties />}
        />

        {/* Enquiry Form */}
        <Route
          path="/enquiry"
          element={<EnquiryForm />}
        />

        {/* Booking Form */}
        <Route
          path="/booking"
          element={<BookingForm />}
        />

        <Route
          path="*"
          element={<Navigate to="/register" />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;