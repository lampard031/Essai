import React from "react";
import "./App.css";
import { BrowserRouter } from "react-router-dom";

// Import components
import Header from "./components/Header";
import Hero from "./components/Hero";
import WinnersCarousel from "./components/WinnersCarousel";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Header />
        <main>
          <Hero />
          <WinnersCarousel />
          {/* Services, Contact sections will be added in next iteration */}
        </main>
      </BrowserRouter>
    </div>
  );
}

export default App;