import react from "react";
import { BrowserRouter, Routes, Route} from "react-router-dom";
import Navbar from "./Components/Layout/Navbar/Navbar";
import Footer from "./Components/Layout/Footer/Footer";
import Service from "./Components/Pages/Service/Service";
import Home from "./Components/Pages/Home/Home";
import Signup from "./Components/Pages/Auth/Signup";
import Login from "./Components/Pages/Auth/Login";
import AdminHome from "./Components/Pages/AdminDashboard/AdminHome/AdminHome";

function App() {
  return (
    <BrowserRouter>
    <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/service" element={<Service />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin/dashboard" element={<AdminHome />} />
      </Routes>
    <Footer />
    </BrowserRouter>
  )
}

export default App;
