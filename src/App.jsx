import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Profile from "./pages/Profile";
import SkillSeeker from "./pages/SkillSeeker";
import SkillSharer from "./pages/SkillSharer";

export default function App() {
  return (
    <>
      <Navbar />

      <main className="container" style={{ minHeight: "60vh" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/skill-seeker" element={<SkillSeeker />} />
          <Route path="/skill-sharer" element={<SkillSharer />} />
        </Routes>
      </main>

      <Footer />
    </>
  );
}
