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

import "./App.css";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* Default Page */}
        <Route
          path="/"
          element={<Navigate to="/register" />}
        />

        {/* Register */}
        <Route
          path="/register"
          element={<Register />}
        />

        {/* Login */}
        <Route
          path="/login"
          element={<Login />}
        />

        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        {/* Add Property */}
        <Route
          path="/add-property"
          element={<AddProperty />}
        />

        {/* Available Properties */}
        <Route
          path="/available-properties"
          element={<AvailableProperties />}
        />

        {/* Unknown URL */}
        <Route
          path="*"
          element={<Navigate to="/register" />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;