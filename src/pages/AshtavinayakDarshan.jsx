import Header from "../components/Header";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

import ganesha from "../assets/images/ganesha.jpg";
import mayureshwar from "../assets/images/mayureshwar.jpg";
import siddhivinayak from "../assets/images/siddhivinayak.jpg";
import Ranjangaon from "../assets/images/Ranjangaon.jpg";

// AOS animation
import AOS from "aos";
import "aos/dist/aos.css";

export default function AshtavinayakDarshan() {
  const [selectedTour, setSelectedTour] = useState("");
  // ✅ ADD THIS FUNCTION HERE
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    formData.append("tour_name", selectedTour);

    await fetch("http://localhost/tours-and-travels/admin/save_booking.php", {
      method: "POST",
      body: formData
    });

    alert("Booking submitted successfully!");
    e.target.reset();
  };
  useEffect(() => {
    window.scrollTo(0, 0);
    AOS.init({ duration: 900, once: true });
  }, []);

  return (
    <>
      {/* -------- HERO -------- */}
      <div id="singleCarousel" className="carousel slide position-relative" data-aos="fade-in">

        <div className="carousel-inner">
          <div className="carousel-item active position-relative">
            <img
              src={ganesha}
              className="d-block w-100"
              alt="Ashtavinayak Darshan"
              style={{ height: "600px", objectFit: "cover", animation: "zoomEffect 12s ease-in-out infinite alternate" }}
            />

            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                background: "rgba(0, 0, 0, 0.4)",
              }}
            ></div>

            <div
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                textAlign: "center",
                color: "white",
              }}
              data-aos="zoom-in"
            >
              <h1 style={{
                fontFamily: "'Dancing Script', cursive",
                fontSize: "4rem",
                fontWeight: 900,
                color: "#ffc107",
                opacity: 0,
                transform: "translateY(20px)",
                animation: "fadeUp 2s forwards",
                animationDelay: "0.5s"
              }}>
                Ashtavinayak Darshan
              </h1>
              <p style={{
                fontSize: "1.3rem",
                fontWeight: 600,
                color: "white",
                opacity: 0,
                transform: "translateY(20px)",
                animation: "fadeUp 2s forwards",
                animationDelay: "1s"
              }}
                className="d-none d-md-block">
                A Sacred Pilgrimage of Eight Ganesh Temples in Maharashtra
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* -------- OVERVIEW -------- */}
      <div className="container my-5" data-aos="fade-up">
        <h2 className="text-center mb-4" style={{ color: "#ffc107" }}>
          Ashtavinayak Darshan – Overview
        </h2>

        <div className="row align-items-start">

          {/* COLUMN 1 */}
          <div className="col-md-4" data-aos="fade-up">
            <h4 className="purpose-title">Best For</h4>

            <div className="purpose-box">
              <img src="https://cdn-icons-png.flaticon.com/512/14039/14039428.png" alt="Couples" className="purpose-icon" />
              <div>
                <strong>Pilgrims</strong>
                <p>Spiritual Devotees</p>
                <div className="progress-bar-bg">
                  <div className="progress-bar-fill" style={{ width: "95%" }}></div>
                </div>
              </div>
            </div>

            <div className="purpose-box">
              <img src="https://cdn-icons-png.flaticon.com/512/15869/15869521.png" alt="Family" className="purpose-icon" />
              <div>
                <strong>Family Groups</strong>
                <p>Comfortable Pilgrimage Journey</p>
                <div className="progress-bar-bg">
                  <div className="progress-bar-fill" style={{ width: "88%" }}></div>
                </div>
              </div>
            </div>

          </div>

          {/* COLUMN 2 */}
          <div className="col-md-4" data-aos="fade-up">
            <h4>Temples in the Circuit</h4>
            <ul style={{ listStyle: "none", paddingLeft: 0 }}>
              <li>• Mayureshwar, Morgaon</li>
              <li>• Siddhivinayak, Siddhatek</li>
              <li>• Ballaleshwar, Pali</li>
              <li>• Varadvinayak, Mahad</li>
            </ul>
          </div>

          {/* COLUMN 3 */}
          <div className="col-md-4" data-aos="fade-up">
            <h4>Remaining Temples</h4>
            <ul style={{ listStyle: "none", paddingLeft: 0 }}>
              <li>• Chintamani, Theur</li>
              <li>• Girijatmaj, Lenyadri</li>
              <li>• Vighneshwar, Ozar</li>
              <li>• Mahaganapati, Ranjangaon</li>
            </ul>
          </div>
        </div>
      </div>

      {/* -------- INFO TEXT -------- */}
      <div className="container my-4" data-aos="fade-up">
        <h2 className="text-center mb-4">Why Visit the Ashtavinayak Temples?</h2>

        <p>
          The Ashtavinayak pilgrimage covers eight ancient Ganesh temples across Maharashtra.
          Each temple has a unique idol form, origin story, and spiritual significance.
          The journey is traditionally completed by revisiting the first temple, Morgaon,
          symbolizing the completion of spiritual devotion.
        </p>
        <p>
          Pilgrims across India undertake this divine journey to seek blessings of wisdom,
          prosperity, and removal of obstacles. The trip also offers views of scenic mountains,
          caves, and historic villages, making it a perfect blend of devotion, culture, and travel.
        </p>
      </div>

      {/* -------- CARDS -------- */}
      <div className="container my-5">
        <h2 className="text-center mb-4" data-aos="fade-up">
          Ashtavinayak Yatra Packages
        </h2>

        <div className="row g-4">

          {/* CARD 1 */}
          <div className="col-md-4" data-aos="zoom-in">
            <div className="card h-100 shadow-sm">
              <img src={mayureshwar} className="card-img-top" alt="2 Days Package" />
              <div className="card-body text-center">
                <h5 className="card-title">2 Days Budget Yatra</h5>
                <p className="card-text">All 8 Temples | Group Tour<br />₹ 4,999</p>
                <div className="d-flex justify-content-center gap-3 mt-3">
                  <button
                    className="btn px-3" data-bs-toggle="modal"
                    data-bs-target="#infoModal1" >
                    More Info
                  </button>

                  <button className="btn btn-warning px-3" data-bs-toggle="modal"
                    data-bs-target="#bookingModal1" onClick={() => setSelectedTour("Ashtavinayak -2Days Yatra")}>
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* CARD 2 */}
          <div className="col-md-4" data-aos="zoom-in" data-aos-delay="200">
            <div className="card h-100 shadow-sm">
              <img src={siddhivinayak} className="card-img-top" alt="Deluxe Tour" />
              <div className="card-body text-center">
                <h5 className="card-title">3 Days Comfortable Yatra</h5>
                <p className="card-text">Hotel Stay + Meals + Travel<br />₹ 7,999</p>
                <div className="d-flex justify-content-center gap-3 mt-3">
                  <button
                    className="btn px-3" data-bs-toggle="modal"
                    data-bs-target="#infoModal2" >
                    More Info
                  </button>

                  <button className="btn btn-warning px-3" data-bs-toggle="modal"
                    data-bs-target="#bookingModal1" onClick={() => setSelectedTour("Ashtavinayak -3Days Yatra")}>
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* CARD 3 */}
          <div className="col-md-4" data-aos="zoom-in" data-aos-delay="400">
            <div className="card h-100 shadow-sm">
              <img src={Ranjangaon} className="card-img-top" alt="VIP Tour" />
              <div className="card-body text-center">
                <h5 className="card-title">VIP Darshan Tour</h5>
                <p className="card-text">Priority Entry + AC Travel<br />₹ 12,999</p>
                <div className="d-flex justify-content-center gap-3 mt-3">
                  <button
                    className="btn px-3" data-bs-toggle="modal"
                    data-bs-target="#infoModal3" >
                    More Info
                  </button>

                  <button className="btn btn-warning px-3" data-bs-toggle="modal"
                    data-bs-target="#bookingModal1" onClick={() => setSelectedTour("Ashtavinayak -VIP Yatra")}>
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>


      {/* BOOKING FORM MODAL */}
      <div className="modal fade" id="bookingModal1" tabIndex="-1">
        <div className="modal-dialog">
          <div className="modal-content">

            <div className="modal-header">
              <h5 className="modal-title">Book Your Tour</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
            </div>

            <div className="modal-body">
              <form onSubmit={handleSubmit}>
                <input type="text" name="full_name" className="form-control mb-3" placeholder="Full Name" required />

                <input type="email" name="email" className="form-control mb-3" placeholder="Email" required />

                <input type="text" name="phone" className="form-control mb-3" placeholder="Phone Number" required />

                <input type="number" name="travellers" className="form-control mb-3" placeholder="Total Travellers" />

                <input type="date" name="travel_date" className="form-control mb-3" />

                <textarea name="requirements" className="form-control mb-3" placeholder="Additional Requirements"></textarea>


                <button type="submit" className="btn btn-warning w-100">
                  Submit Booking
                </button>
              </form>
            </div>

          </div>
        </div>
      </div>


      {/* MORE INFO MODAL – ASHTAVINAYAK YATRA */}
      <div className="modal fade" id="infoModal1" tabIndex="-1">
        <div className="modal-dialog modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Ashtavinayak Yatra Package – Tour Details</h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
              ></button>
            </div>

            <div className="modal-body">

              <p><strong>Duration:</strong> 2 Days / 1 Night</p>
              <p><strong>Tour Type:</strong> Religious Group Yatra</p>

              <hr />

              <p><strong>Temples Covered:</strong> All 8 Ashtavinayak Temples</p>
              <p><strong>Tour Mode:</strong> Group Tour</p>
              <p><strong>Travel:</strong> Non-AC / AC Bus (as per package)</p>
              <p><strong>Food:</strong> Not Included</p>

              <p>
                <strong>Package Cost:</strong> ₹ 4,999 per person
              </p>

              <p>
                <strong>Other Inclusions:</strong> Transportation, Temple Darshan
                Assistance, Parking, Toll, Driver Allowance
              </p>

              <small style={{ color: "gray" }}>
                *Note: Accommodation, meals, special pooja charges, and personal
                expenses are not included unless mentioned.
              </small>

            </div>
          </div>
        </div>
      </div>


      {/* MORE INFO MODAL – ASHTAVINAYAK YATRA (COMFORT PACKAGE) */}
      <div className="modal fade" id="infoModal2" tabIndex="-1">
        <div className="modal-dialog modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">
                Ashtavinayak Yatra Package – Comfortable Tour Details
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
              ></button>
            </div>

            <div className="modal-body">

              <p><strong>Duration:</strong> 3 Days / 2 Nights</p>
              <p><strong>Tour Type:</strong> Religious Comfortable Yatra</p>

              <hr />

              <p><strong>Temples Covered:</strong> All 8 Ashtavinayak Temples</p>
              <p><strong>Tour Mode:</strong> Group Tour</p>
              <p><strong>Stay:</strong> Hotel Accommodation (Twin Sharing)</p>
              <p><strong>Travel:</strong> AC Bus / Tempo Traveller</p>
              <p><strong>Food:</strong> Breakfast, Lunch & Dinner</p>

              <p>
                <strong>Package Cost:</strong> ₹ 7,999 per person
              </p>

              <p>
                <strong>Other Inclusions:</strong> Hotel Stay, All Meals,
                Transportation, Temple Darshan Assistance, Parking, Toll,
                Driver Allowance
              </p>

              <small style={{ color: "gray" }}>
                *Note: Special pooja charges, personal expenses, and items not
                mentioned in inclusions are excluded.
              </small>

            </div>
          </div>
        </div>
      </div>


      {/* MORE INFO MODAL – ASHTAVINAYAK VIP DARSHAN TOUR */}
      <div className="modal fade" id="infoModal3" tabIndex="-1">
        <div className="modal-dialog modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">
                Ashtavinayak VIP Darshan Tour – Tour Details
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
              ></button>
            </div>

            <div className="modal-body">

              <p><strong>Duration:</strong> 3 Days / 2 Nights</p>
              <p><strong>Tour Type:</strong> Religious VIP Darshan Yatra</p>

              <hr />

              <p><strong>Temples Covered:</strong> All 8 Ashtavinayak Temples</p>
              <p><strong>Tour Mode:</strong> Small Group / VIP Tour</p>
              <p><strong>Travel:</strong> AC Luxury Bus / AC Tempo Traveller</p>
              <p><strong>Food:</strong> Breakfast, Lunch & Dinner</p>

              <p>
                <strong>Package Cost:</strong> ₹ 12,999 per person
              </p>

              <p>
                <strong>Other Inclusions:</strong> VIP / Priority Darshan,
                Hotel Accommodation, All Meals, Dedicated Tour Manager,
                Transportation, Parking, Toll, Driver Allowance
              </p>

              <small style={{ color: "gray" }}>
                *Note: Special pooja charges, personal expenses, and items not
                mentioned in inclusions are excluded.
              </small>

            </div>
          </div>
        </div>
      </div>

      {/* <Contact /> */}
      <Footer />
      <style>
        {`
          @keyframes zoomEffect {
            0% { transform: scale(1); }
            100% { transform: scale(1.1); }
          }

          @keyframes fadeUp {
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
    </>
  );
}
