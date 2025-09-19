import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import ProtectedRoute from "./routes/ProtectedRoute";
import SearchBookPage from "./components/BookingForm";
import AddVehiclePage from "./components/AddVehiclePage";
import LoginPage from "./pages/LoginPage";
import Register from "./pages/RegisterPage";
import Navbar from "./components/Navbar";
import PublicRoute from "./routes/PublicRoute";
import { ToastContainer } from "react-toastify";

function App() {
  return (
    <Router>
      {/* Navbar */}
      <Navbar />

      {/* Routes */}
      <Routes>
        <Route
          path="/"
          element={
            <PublicRoute>
              <Register />
            </PublicRoute>
          }
        />
        <Route
          path="/login"
          element={
            <PublicRoute>
              <LoginPage />
            </PublicRoute>
          }
        />
        <Route
          path="/search"
          element={
            <ProtectedRoute allowedRoles={["admin", "user"]}>
              <SearchBookPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/add-vehicle"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AddVehiclePage />
            </ProtectedRoute>
          }
        />
        <Route path="/unauthorized" element={<h2>Unauthorized</h2>} />
        <Route path="*" element={<h2>404 - Not Found</h2>} />
      </Routes>
      <ToastContainer position="top-right" autoClose={3000} />
    </Router>
  );
}

export default App;
