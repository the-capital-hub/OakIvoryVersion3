import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";

import Home from "./pages/Home/Home";
import AboutPage from "./pages/About/AboutPage";

import "./styles/variables.css";
import "./styles/global.css";
import "./styles/animations.css";
import ServicesPage from "./pages/Services/ServicesPage";
import ExperiencePage from "./pages/Experience/ExperiencePage";
import ContactPage from "./pages/Contact/ContactPage";
import DoctorsPage from "./pages/Doctors/DoctorsPage";
import BookingPage from "./pages/Booking/BookingPage";
import CosmeticPage from "./pages/Cosmetic/CosmeticPage";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop";
function App() {
  return (
    <BrowserRouter>

      <Navbar />
      <ScrollToTop/>

      <Routes>
        

        {/* HOME */}
        <Route
          path="/"
          element={<Home />}
        />

        {/* ABOUT */}
        <Route
          path="/about"
          element={<AboutPage />}
        />
        <Route
  path="/services"
  element={<ServicesPage />}
/>
<Route
  path="/doctors"
  element={<DoctorsPage />}
/>


<Route
  path="/experience"
  element={<ExperiencePage />}
/>

<Route
  path="/contact"
  element={<ContactPage />}
/>
<Route
  path="/booking"
  element={<BookingPage />}
/>
<Route
  path="/cosmetic"
  element={<CosmeticPage />}
/>

      </Routes>

      <Footer />

    </BrowserRouter>
  );
}

export default App;