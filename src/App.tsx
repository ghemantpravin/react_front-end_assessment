import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import AllDoctors from "./pages/AllDoctors";
import Register from "./pages/Register";
// import AllUsers from "./pages/AllUsers";
import DoctorDetail from "./pages/DoctorDetail";
import Navbar from "./pages/Navbar";
import Footer from "./pages/Footer";
import AppointmentsPage from "./pages/AllAppointments";
import { AppointmentProvider } from "./context/AppointmentContext";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <AppointmentProvider>
    <div className={`flex flex-col min-h-screen transition-colors duration-300 
    ${darkMode ? "bg-slate-900 text-gray-100" : "bg-white text-gray-900"}`}>
      <Router>
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/doctors" element={<AllDoctors />} />
            <Route path="/doctors/:id" element={<DoctorDetail />} />
            <Route path="/register" element={<Register />} />
            {/* <Route path="/users" element={<AllUsers />} /> */}
            <Route path="/appointments" element={<AppointmentsPage />} />
          </Routes>
        </main>
         <ToastContainer position="top-right" autoClose={3000} />
        <Footer />
      </Router>
    </div>
    </AppointmentProvider>
  );
}

export default App;