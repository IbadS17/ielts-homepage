import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";
import { DarkModeProvider } from "./contexts/DarkModeContext";
import "./App.css";

function App() {
  return (
    <DarkModeProvider>
      <div className="App">
        <Navbar />
        <main>
          <Hero />
          <Features />
          <Testimonials />
        </main>
        <Footer />
      </div>
    </DarkModeProvider>
  );
}

export default App;
