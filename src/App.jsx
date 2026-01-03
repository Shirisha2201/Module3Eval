import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./components/Login";
import Navbar from "./components/Navbar";
import AdminDashboard from "./pages/AdminDashboard";
import CustomerDashboard from "./pages/CustomerDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import UpdateRestaurant from "./pages/UpdateRestaurant";

function App() {
  return(
    <>
    <Navbar/>
  <Routes>
    <Route path="/" element={<Login/>}/>
    <Route path="/admin" element={
      <ProtectedRoute role="admin"><AdminDashboard/></ProtectedRoute>
    }/>
    <Route path="/admin/update/:id" element={
      <ProtectedRoute role="admin"><UpdateRestaurant/></ProtectedRoute>
    }/>
    <Route path="/customer" element={
      <ProtectedRoute role="customer"><CustomerDashboard/></ProtectedRoute>
    }/>
    <Route path="*" element={<Navigate to="/"/>}/>
    </Routes>
  </>
  );
};
export default App;