import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import Home from "./components/Home";
import Blog from "./components/Blog";
import Contact from "./components/Contact";
import About from "./components/About";
import Footer from "./components/Footer";
import Center from "./components/Center";

export default function App() {
  return (
    <Router>
      <Header />
      {/* <Navbar /> */}
      <div className="container mx-auto p-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
          <Route path="/centers" element={<Center />} />
        </Routes>
      </div>
      <Footer/>
    </Router>
  );
}
