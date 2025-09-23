import React from "react";
import "./App.css";
import { BrowserRouter } from "react-router-dom";

// Import components
import Header from "./components/Header";
import Hero from "./components/Hero";
import WinnersCarousel from "./components/WinnersCarousel";
import Services from "./components/Services";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Header />
        <main>
          <Hero />
          <WinnersCarousel />
          <Services />
          <Contact />
        </main>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;