import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./components/Home";
import NorthIndia from "./pages/NorthIndia";
import TempleTours from "./pages/TempleTours";
import SouthIndia from "./pages/SouthIndia";
import AshtavinayakDarshan from "./pages/AshtavinayakDarshan";
import  NatureTours from "./pages/NatureTours";
import Beachtours from "./pages/Beachtours";

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />

        {/* Tour Pages */}
        <Route path="/north-india" element={<NorthIndia />} />
        <Route path="/temple-tours" element={<TempleTours />} />
        <Route path="/south-india" element={<SouthIndia />} />
        <Route path="/AshtavinayakDarshan" element={<AshtavinayakDarshan />} />
        <Route path="/nature-tours" element={<NatureTours />} />
        <Route path="/beach-tours" element={<Beachtours />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
