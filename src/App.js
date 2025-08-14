import "./App.css";
import { Toaster } from "react-hot-toast";
import { Route, Routes } from "react-router-dom";
import SignUp from "./Registration/SignUp";
import Login from "./Registration/Login";
import AdminDashboard from "./Pages/AdminDashbord";
import AddMoviePage from "./Pages/AddMoviePage";
import UpdateMoviePage from "./Pages/UpdateMoviePage";
import AdminProtectedRoute from "./Pages/ProtectedRoute/AdminProtectedRoute";
import LoginprotectedRoute from "./Pages/ProtectedRoute/LoginprotectedRoute";


function App() {
  
  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            <LoginprotectedRoute >
              <SignUp />
            </LoginprotectedRoute>
          }
        />
        <Route
          path="/login"
          element={
            <LoginprotectedRoute
            >
              <Login  />
            </LoginprotectedRoute>
          }
        />
        <Route
          path="/admin-dashbord"
          element={
            <AdminProtectedRoute>
              <AdminDashboard   />
            </AdminProtectedRoute>
          }
        />
        <Route
          path="/addproduct"
          element={
            <AdminProtectedRoute >
              <AddMoviePage />
            </AdminProtectedRoute>
          }
        />
        <Route
          path="/update/:id"
          element={
            <AdminProtectedRoute >
              <UpdateMoviePage />
            </AdminProtectedRoute>
          }
        />
      </Routes>
      <Toaster />
    </>
  );
}

export default App;
