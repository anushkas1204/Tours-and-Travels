import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import stone from "../assets/images/stone.jpg";
import jaipur from "../assets/images/jaipur.jpg";
import durga from "../assets/images/durga-puja.jpg";
import ganesha from "../assets/images/ganeshaa.jpg";
import tiger from "../assets/images/tiger.jpg";
import beach from "../assets/images/beach1.jpg";
// AOS animation
import AOS from "aos";
import "aos/dist/aos.css";
function Tours() {
  const tours = [
    {
      title: "North India Tour Packages",
      img: jaipur,
      overlayTitle: "North India Tour Packages",
      overlayCount: "20 TOURS",
      link: "/north-india"
    },
    {
      title: "Temple Tours of India",
      img: durga,
      overlayTitle: "Temple Tours of India",
      overlayCount: "32 TOURS",
      link: "/temple-tours"
    },
    {
      title: "South India Tour Packages",
      img: stone,
      overlayTitle: "South India Tour Packages",
      overlayCount: "12 TOURS",
      link: "/south-india"
    },
    {
      title: "AshtavinayakDarshan",
      img: ganesha,
      overlayTitle: "AshtavinayakDarshan",
      overlayCount: "3 tours",
      link: "/AshtavinayakDarshan"
    },
    {
      title: "Adventure / Nature Tours",
      img: tiger,
      overlayTitle: "Adventure / Nature Tours",
      overlayCount: "12 TOURS",
      link: "/nature-tours"
    },
    {
      title: "Beach & Relaxation",
      img: beach,
      overlayTitle: "Beach & Relaxation",
      overlayCount: "12 TOURS",
      link: "/beach-tours"
    },
  ];
  useEffect(() => {
    window.scrollTo(0, 0);
    AOS.init({ duration: 900, once: true });
  }, []);
  return (
    <section id="tours">
      <div className="container">
        <h2 data-aos="fade-up">Popular Packages</h2>
        <div className="row justify-content-center">

          {tours.map((tour, index) => (
            <div key={index} className="col-md-4 mb-4" data-aos="fade-up" data-aos-delay={`${index * 150}`}>
              <div className="card" data-aos="zoom-in" style={{ overflow: 'hidden', position: 'relative' }} >

                <div className="image-container" style={{ position: 'relative', overflow: 'hidden', height: "280px" }}>
                  <img
                    src={tour.img}
                    className="card-img-top"
                    alt={tour.title}
                    style={{
                      height: "280px",
                      width: '100%',
                      objectFit: "cover",
                      transition: 'transform 0.5s ease',
                    }}
                  />

                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: 'rgba(0, 0, 0, 0.4)',
                    color: '#fff',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    textAlign: 'center',
                  }}>
                    <h5 style={{ fontWeight: 'bold', fontSize: '1.5rem', marginBottom: '10px' }}>
                      {tour.overlayTitle}
                    </h5>

                    {/* Redirect Button */}
                    <Link to={tour.link} style={{ textDecoration: "none" }}>
                      <button style={{
                        backgroundColor: '#007bff',
                        // backgroundColor: '#fcb900',
                        border: 'none',
                        padding: '8px 20px',
                        color: '#ffff',
                        fontWeight: '700',
                        fontSize: '1rem',
                        borderRadius: '4px',
                        cursor: 'pointer',
                      }}>
                        {tour.overlayCount}
                      </button>
                    </Link>
                  </div>
                </div>

              </div>
            </div>
          ))}

        </div>
      </div>

      <style>{`
        .image-container:hover img {
          transform: scale(1.15);
        }

        
      `}</style>
    </section>
  );
}

export default Tours;
