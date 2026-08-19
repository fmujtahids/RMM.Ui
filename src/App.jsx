import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import AppRoutes from "./Routes/AppRoutes";
import Navbar from "./Components/NavBar";
import Footer from "./Components/Footer";

function App() {
  return (
    <div>
      <Navbar />

      <main className="container">
        <AppRoutes />
      </main>

      <Footer />
    </div>
  );
}

export default App;
