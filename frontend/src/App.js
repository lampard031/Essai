import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "./context/LanguageContext";

// Import components
import Header from "./components/Header";
import Hero from "./components/Hero";
import WinnersCarousel from "./components/WinnersCarousel";
import Services from "./components/Services";
import Events from "./components/Events";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import AdminPage from "./components/AdminPage";

const HomePage = () => (
  <>
    <Header />
    <main>
      <Hero />
      <WinnersCarousel />
      <Services />
      <Events />
      <Contact />
    </main>
    <Footer />
  </>
);

function App() {
  return (
    <LanguageProvider>
      <div className="App">
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/admin" element={<AdminPage />} />
          </Routes>
        </BrowserRouter>
      </div>
    </LanguageProvider>
  );
}

export default App;