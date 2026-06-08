// src/Root.jsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import App from "./App";
import NavBar from "./components/NavBar";
import Footer from "./components/footer";

function Root() {
  useEffect(() => {
    // Memaksa scroll ke atas saat komponen dimuat (refresh)
    window.scrollTo(0, 0);
    
    // Mencegah browser mengembalikan posisi scroll sebelumnya
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  return (
    <Router>
      <div className="min-h-screen flex flex-col relative overflow-x-hidden">
        <NavBar />
        <main className="flex-grow pt-24">
          <Routes>
            <Route path="/" element={<App />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default Root;
