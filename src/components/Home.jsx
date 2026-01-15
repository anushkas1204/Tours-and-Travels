import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Hero from "./Hero";
import About from "./About";
import Tours from "./Tours";
import Contact from "./Contact";
import Footer from "./Footer";

export default function Home() {
  const { search } = useLocation();
  const scrollTarget = new URLSearchParams(search).get("scroll");

  useEffect(() => {
    if (scrollTarget) {
      setTimeout(() => {
        const element = document.getElementById(scrollTarget);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 500);
    }
  }, [scrollTarget]);

  return (
    <>
      <Hero />

  

      <section id="tours">
        <Tours />
      </section>
    <section id="about">
        <About />
      </section>

      <section id="contact">
        <Contact />
      </section>

      <Footer />
    </>
  );
}
