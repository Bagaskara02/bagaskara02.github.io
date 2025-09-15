// src/Root.jsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import App from "./App"; 
import NavBar from "./components/NavBar";
import Footer from "./components/footer"; // ✅ Import Footer


function Root() {
  return (
    <Router>
      <div className="container mx-auto px-4 min-h-screen flex flex-col">
        {/* Bagian atas */}
        <NavBar />

        {/* Bagian konten utama */}
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<App />} />
          </Routes>
        </div>

        {/* Bagian bawah */}
        <Footer />
      </div>
    </Router>
  );
}

export default Root;
