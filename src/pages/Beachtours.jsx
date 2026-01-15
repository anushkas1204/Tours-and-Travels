import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

import beach from "../assets/images/beach.jpg";
import goa from "../assets/images/goa.jpg";
import Varkala from "../assets/images/Varkala.jpg";
import andaman from "../assets/images/andaman.jpg";

export default function BeachRelaxation() {
  const [selectedTour, setSelectedTour] = useState("");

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

      {/* HERO BANNER */}
      <div id="singleCarousel" className="carousel slide position-relative" data-aos="fade-in">


        <div className="carousel-inner">
          <div className="carousel-item active position-relative">
            <img
              src={beach}
              className="d-block w-100"
              alt="Beach Tours India"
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
                Beaches of India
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
                Experience Waves, Sand, Sunsets & Water Sports
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION INFO */}
      <div className="container my-5" data-aos="fade-up">
        <h2 className="text-center mb-4" style={{ color: "#ffc107" }}>Beach Tour Overview</h2>

        <div className="row align-items-start">

          {/* COLUMN 1 */}
          <div className="col-md-4" data-aos="fade-up">
            <h4 className="purpose-title">By Purpose</h4>

            {/* Item 1 */}
            <div className="purpose-box">
              <img src="https://cdn-icons-png.flaticon.com/512/14039/14039428.png" alt="Couples" className="purpose-icon" />
              <div>
                <strong>Couples</strong>
                <p>For Newlywed Vacations</p>

                <div className="progress-bar-bg">
                  <div className="progress-bar-fill" style={{ width: "70%" }}></div>
                </div>
              </div>
            </div>

            {/* Item 2 */}
            <div className="purpose-box">
              <img src="https://cdn-icons-png.flaticon.com/512/15869/15869521.png" alt="Family" className="purpose-icon" />
              <div>
                <strong>Family</strong>
                <p>For Family Vacations</p>

                <div className="progress-bar-bg">
                  <div className="progress-bar-fill" style={{ width: "89%" }}></div>
                </div>
              </div>
            </div>
          </div>

          {/* COLUMN 2 */}
          <div className="col-md-4" data-aos="fade-up">
            <h4>Top Beach Destinations</h4>
            <ul style={{ listStyle: "none", paddingLeft: 0 }}>
              <li>• Goa – Water Sports & Nightlife</li>
              <li>• Andaman – Scuba Diving & Blue Lagoons</li>
              <li>• Kerala (Kovalam, Varkala) – Calm Waves & Nature</li>
              <li>• Gokarna – Peaceful Beaches & Camping</li>
              <li>• Lakshadweep – Crystal Clear Waters</li>
            </ul>
          </div>

          {/* COLUMN 3 – ACTIVITIES */}
          <div className="col-md-4" data-aos="fade-up">
            <h4>Activities Included</h4>
            <ul style={{ listStyle: "none", paddingLeft: 0, columns: 2 }}>
              <li>• Scuba Diving</li>
              <li>• Jet Ski</li>
              <li>• Parasailing</li>
              <li>• Snorkeling</li>
              <li>• Banana Boat</li>
              <li>• Beach Camping</li>
              <li>• Dolphin Safari</li>
              <li>• Sunset Cruise</li>
            </ul>
          </div>

        </div>
      </div>


      {/* ---- INTRO SECTION ---- */}
      <div className="container my-4" data-aos="fade-up">
        <h2 className="text-center mb-4">
          Everything You Need to Know About Beach Holidays
        </h2>
        <p>
          Beach tours in India offer the perfect blend of relaxation, sunshine, and
          adventure. Whether you love soft golden sands, calm sea waves, thrilling
          water sports, or peaceful sunset views, India's coastline has something for
          everyone. From the vibrant beaches of Goa and the untouched beauty of Gokarna
          to the crystal-clear waters of Andaman and the serene shores of Kerala—each
          destination promises a unique tropical experience. Enjoy activities like
          parasailing, scuba diving, snorkeling, dolphin spotting, and beach camping.
          These beach packages are ideal for couples, families, friends, and solo
          travelers looking for calm surroundings or exciting marine fun. Let the sound
          of waves, warm ocean breeze, and scenic coastlines refresh your mind, body,
          and spirit.
        </p>


      </div>

      {/* ---- CARD SECTION ---- */}
      <div className="container my-5">
        <h2 className="text-center mb-4">Our Beach & Coastal Holiday Packages</h2>

        <div className="row g-4">

          {/* CARD 1 - Goa + Gokarna Route */}
          <div className="col-md-4" data-aos="fade-up">
            <div className="card h-100 shadow-sm">
              <img src={goa} className="card-img-top" alt="goa" />
              <div className="card-body text-center">
                <h5 className="card-title">Goa & Gokarna Coastal Escape</h5>
                <p className="card-text">
                  5 Days | ₹ 15,000
                </p>
                <div className="d-flex justify-content-center gap-3 mt-3">
                  <button
                    className="btn px-3" data-bs-toggle="modal"
                    data-bs-target="#infoModal1" >
                    More Info
                  </button>

                  <button className="btn btn-warning px-3" data-bs-toggle="modal"
                    data-bs-target="#bookingModal1" onClick={() => setSelectedTour("Goa & Gokarna Coastal Escape")}>
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* CARD 2 - Kerala Beaches */}
          <div className="col-md-4" data-aos="fade-up" data-aos-delay="200">
            <div className="card h-100 shadow-sm">

              <img src={Varkala} className="card-img-top" alt="Varkala Tour" />
              <div className="card-body text-center">
                <h5 className="card-title">Kerala Beach Retreat</h5>
                <p className="card-text">
                  5 Days | ₹ 15,000
                </p>
                <div className="d-flex justify-content-center gap-3 mt-3">
                  <button
                    className="btn px-3" data-bs-toggle="modal"
                    data-bs-target="#infoModal2" >
                    More Info
                  </button>

                  <button className="btn btn-warning px-3" data-bs-toggle="modal"
                    data-bs-target="#bookingModal1" onClick={() => setSelectedTour("Kerala Beach Retreat")}>
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* CARD 3 - Andaman */}
          <div className="col-md-4" data-aos="fade-up" data-aos-delay="400">
            <div className="card h-100 shadow-sm">

              <img src={andaman} className="card-img-top" alt="andaman Tour" />
              <div className="card-body text-center">
                <h5 className="card-title">Andaman Island Adventure</h5>
                <p className="card-text">
                  5 Days | ₹ 15,000
                </p>
                <div className="d-flex justify-content-center gap-3 mt-3">
                  <button
                    className="btn px-3" data-bs-toggle="modal"
                    data-bs-target="#infoModal3" >
                    More Info
                  </button>

                  <button className="btn btn-warning px-3" data-bs-toggle="modal"
                    data-bs-target="#bookingModal1" onClick={() => setSelectedTour("Andaman Island Adventure")}>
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

      {/* MORE INFO MODAL – GOA & GOKARNA COASTAL ESCAPE */}
      <div className="modal fade" id="infoModal1" tabIndex="-1">
        <div className="modal-dialog modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">
                Goa & Gokarna Coastal Escape – Tour Details
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
              ></button>
            </div>

            <div className="modal-body">

              <p><strong>Duration:</strong> 5 Days / 4 Nights</p>
              <p><strong>Tour Type:</strong> Beach & Leisure Tour</p>

              <hr />

              <p><strong>Destinations:</strong> Goa – Gokarna</p>
              <p><strong>Stay:</strong> Beachside Hotel / Resort</p>
              <p><strong>Travel:</strong> AC Car / Tempo Traveller</p>
              <p><strong>Food:</strong> Daily Breakfast</p>

              <p>
                <strong>Package Cost:</strong> ₹ 15,000 per person
              </p>

              <p>
                <strong>Other Inclusions:</strong> Beach Sightseeing,
                Gokarna Temple Visit, Parking, Toll, Driver Allowance
              </p>

              <small style={{ color: "gray" }}>
                *Note: Water sports, lunch/dinner, entry fees, and personal
                expenses are not included.
              </small>

            </div>
          </div>
        </div>
      </div>
      {/* MORE INFO MODAL – KERALA BEACH RETREAT */}
      <div className="modal fade" id="infoModal2" tabIndex="-1">
        <div className="modal-dialog modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">
                Kerala Beach Retreat – Tour Details
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
              ></button>
            </div>

            <div className="modal-body">

              <p><strong>Duration:</strong> 5 Days / 4 Nights</p>
              <p><strong>Tour Type:</strong> Beach & Relaxation Tour</p>

              <hr />

              <p><strong>Destinations:</strong> Kovalam – Varkala – Alleppey</p>
              <p><strong>Stay:</strong> Beachside Hotel / Resort</p>
              <p><strong>Travel:</strong> AC Car / Tempo Traveller</p>
              <p><strong>Food:</strong> Daily Breakfast</p>

              <p>
                <strong>Package Cost:</strong> ₹ 15,000 per person
              </p>

              <p>
                <strong>Other Inclusions:</strong> Beach Sightseeing,
                Backwater Visit, Parking, Toll, Driver Allowance
              </p>

              <small style={{ color: "gray" }}>
                *Note: Water sports, lunch/dinner, Ayurvedic therapies,
                and personal expenses are not included.
              </small>

            </div>
          </div>
        </div>
      </div>
      {/* MORE INFO MODAL – ANDAMAN ISLAND ADVENTURE */}
      <div className="modal fade" id="infoModal3" tabIndex="-1">
        <div className="modal-dialog modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">
                Andaman Island Adventure – Tour Details
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
              ></button>
            </div>

            <div className="modal-body">

              <p><strong>Duration:</strong> 5 Days / 4 Nights</p>
              <p><strong>Tour Type:</strong> Island & Adventure Tour</p>

              <hr />

              <p><strong>Destinations:</strong> Port Blair – Havelock – Neil Island</p>
              <p><strong>Stay:</strong> Beachside Hotel / Resort</p>
              <p><strong>Travel:</strong> Ferry Transfers & AC Vehicle</p>
              <p><strong>Food:</strong> Daily Breakfast</p>

              <p>
                <strong>Package Cost:</strong> ₹ 15,000 per person
              </p>

              <p>
                <strong>Other Inclusions:</strong> Island Sightseeing,
                Beach Visits, Snorkeling (basic), Ferry Tickets,
                Parking & Transfers
              </p>

              <small style={{ color: "gray" }}>
                *Note: Scuba diving, water sports, lunch/dinner,
                entry fees, and personal expenses are not included.
              </small>

            </div>
          </div>
        </div>
      </div>

      {/* ---- CONTACT + FOOTER ---- */}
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
