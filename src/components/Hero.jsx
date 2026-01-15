import React from "react";
import "./Hero.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "bootstrap/dist/css/bootstrap.min.css";
import img1 from "../assets/images/img-1.jpg";
import img2 from "../assets/images/img-2.jpg";
import img3 from "../assets/images/img-3.jpg";
import plane_background from "../assets/images/plane-background.png";
import vid1 from "../assets/videos/vid1.mp4";
import vid2 from "../assets/videos/vid2.mp4";


export default function Hero() {
  return (
    <>

     
      <section
        id="home"
        style={{
          height: "650px",
          position: "relative",
          overflow: "hidden",
          color: "white",
          display: "flex",
          alignItems: "center",
        }}
      >
        {/* Video Carousel */}
        <div
          id="heroCarousel"
          className="carousel slide carousel-fade"
          data-bs-ride="carousel"
          data-bs-interval="5000"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            zIndex: 0,
            overflow: "hidden",
          }}
        >
          {/* Indicators */}
          <div className="carousel-indicators">
            <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="0" className="active"></button>
            <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="1"></button>
          </div>

          {/* Carousel Slides */}
          <div className="carousel-inner h-100">
            <div className="carousel-item active h-100">
              <video
                src={vid1}
                autoPlay
                muted
                loop
                playsInline
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>

            <div className="carousel-item h-100">
              <video
                src={vid2}
                autoPlay
                muted
                loop
                playsInline
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
          </div>




          {/* Black overlay on top of videos */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              background: "rgba(0,0,0,0.5)", // adjust for darkness
              zIndex: 1,
            }}
          ></div>
        </div>

        {/* Left-aligned content */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            maxWidth: "800px",
            padding: "0 40px",
            textAlign: "left",
          }}
        >
          <h1 style={{ fontSize: "52px", fontWeight: 800, marginBottom: "20px" }}>
            EXPLORE <br /> DREAM DESTINATION
          </h1>
          <p style={{ fontSize: "16px", lineHeight: 1.6, marginBottom: "25px" }}>
            Experience various exciting tour and travel packages and make hotel
            reservations, find packages, vacation search cheap hotels and events.
          </p>
          <a
            href="#about"
            style={{
              display: "inline-block",
              background: "#fff",
              color: "#0d6efd",
              padding: "10px 24px",
              borderRadius: "6px",
              fontWeight: 600,
              textDecoration: "none",
            }}
          >
            Read more
          </a>
        </div>

        <style>
          {`
          
      @media(max-width: 576px) {
        #home h1 {
          font-size: 33px !important;
          line-height: 1.2 !important;
        }
        #home p {
          font-size: 18px !important;
          max-width: 100% !important;
        }
     
      }
    `}
        </style>
      </section>

      {/* About Info Section */}
      <section className="about-section py-5">
        <div className="container" id="about">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <p className="about-label">About us</p>
              <h1 className="about-title">
                We create journeys for <br />
                <span className="highlight">the excited traveler</span>
              </h1>

              <div className="feature d-flex align-items-start mt-4">
                <div className="icon-box">
                  <i className="bi bi-geo-alt-fill"></i>
                </div>
                <div className="ms-3">
                  <h5>Best of hotel</h5>
                  <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Cum aut, doloremque earum expedita
                    tenetur voluptates libero. Laudantium ea, aperiam est dolores vero laboriosam voluptatem
                    maxime facilis veniam ipsa ex possimus!
                  </p>
                </div>
              </div>

              <div className="feature d-flex align-items-start mt-4">
                <div className="icon-box">
                  <i className="bi bi-airplane-fill"></i>
                </div>
                <div className="ms-3">
                  <h5>World class travel</h5>
                  <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Laborum magni aut tenetur
                    inventore deleniti dignissimos, earum aliquid tempore dolorem eaque asperiores neque rem
                    nisi quidem porro quod doloremque laudantium provident!
                  </p>
                </div>
              </div>

              <hr className="my-4" />


            </div>

            <div className="col-lg-6 text-center position-relative about-images-wrapper d-none d-lg-block">
              <img src={plane_background} className="bg-plane-img" alt="bg plane" />
              <img src={img3} className="img-big-circle" alt="big" />
              <img src={img1} className="img-medium-circle" alt="medium" />
              <img src={img2} className="img-small-circle" alt="small" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
