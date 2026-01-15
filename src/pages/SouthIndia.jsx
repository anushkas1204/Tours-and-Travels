import Header from "../components/Header";
import Footer from "../components/Footer";
import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import kerala from "../assets/images/kerala1.jpg";
import kerala1 from "../assets/images/kerala.jpg";
import ooty from "../assets/images/ooty.jpg";
import rameshwaram from "../assets/images/rameshwaram.jpg";
// AOS animation
import AOS from "aos";
import "aos/dist/aos.css";

export default function SouthIndia() {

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

      {/* ===== HERO SECTION ===== */}
      <div id="singleCarousel" className="carousel slide position-relative" data-aos="fade-in">

        <div className="carousel-inner">
          <div className="carousel-item active position-relative">
            <img
              src={kerala}
              className="d-block w-100"
              alt="South India slider"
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
                South India Tour Packages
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
                Discover Culture, Temples, Beaches & Nature
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ====== OVERVIEW SECTION ===== */}
      <div className="container my-5" data-aos="fade-up">
        <h2 className="text-center mb-4" style={{ color: "#ffc107" }}>South India Tour Packages – Overview</h2>

        <div className="row align-items-start">

          {/* COLUMN 1 – BY PURPOSE */}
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

          {/* COLUMN 2 – POPULAR CIRCUITS */}
          <div className="col-md-4" data-aos="fade-up">
            <h4>Popular South India Circuits</h4>
            <ul style={{ listStyle: "none", paddingLeft: 0 }}>
              <li>• Kerala Backwater Tour</li>
              <li>• Tamil Nadu Temple Circuit</li>
              <li>• Ooty & Kodaikanal Hill Retreat</li>
              <li>• Karnataka Heritage Circuit</li>
              <li>• Rameshwaram Spiritual Yatra</li>
            </ul>
          </div>

          {/* COLUMN 3 – DESTINATIONS */}
          <div className="col-md-4" data-aos="fade-up">
            <h4>Major Destinations Covered</h4>
            <ul style={{ listStyle: "none", paddingLeft: 0, columns: 2 }}>
              <li>• Kerala</li>
              <li>• Ooty</li>
              <li>• Munnar</li>
              <li>• Kochi</li>
              <li>• Rameshwaram</li>
              <li>• Madurai</li>
              <li>• Hampi</li>
              <li>• Kanyakumari</li>
            </ul>
          </div>

        </div>
      </div>

      {/* ==== INFO TEXT SECTION ==== */}
      <div className="container my-4" data-aos="fade-up">
        <h2 className="text-center mb-4">Why Visit South India?</h2>
        <p>
          South India is known for its rich culture, distinctive temple architecture,
          peaceful landscapes, and Ayurveda wellness retreats. The region blends calm beaches,
          hill stations, wildlife, and deep spiritual history. Whether cruising the Kerala backwaters, witnessing temple rituals in Tamil Nadu,
          exploring UNESCO sites in Karnataka, or watching sunset in Kanyakumari — South India
          offers a truly diverse and immersive travel experience.
        </p>

      </div>

      {/* ====== TOUR PACKAGE CARDS ===== */}
      <div className="container my-5">
        <h2 className="text-center mb-4" data-aos="fade-up">Popular South India Tour Packages</h2>

        <div className="row g-4">

          {/* CARD 1 */}
          <div className="col-md-4" data-aos="zoom-in">
            <div className="card h-100 shadow-sm">
              <img
                src={kerala1}
                className="card-img-top"
                alt="Kerala Backwaters"
              />
              <div className="card-body text-center">
                <h5 className="card-title">Kerala Tour</h5>
                <p className="card-text">
                  7 Days | ₹ 25,000
                </p>
                <div className="d-flex justify-content-center gap-3 mt-3">
                  <button
                    className="btn px-3" data-bs-toggle="modal"
                    data-bs-target="#infoModal1" >
                    More Info
                  </button>

                  <button className="btn btn-warning px-3" data-bs-toggle="modal"
                    data-bs-target="#bookingModal1" onClick={() => setSelectedTour("Kerala Tour")}>
                    Book Now
                  </button>
                </div>            
                </div>
            </div>
          </div>

          {/* CARD 2 */}
          <div className="col-md-4" data-aos="zoom-in" data-aos-delay="200">
            <div className="card h-100 shadow-sm">
              <img
                src={ooty}
                className="card-img-top"
                alt="Ooty & Kodaikanal"
              />
              <div className="card-body text-center">
                <h5 className="card-title">Ooty & Kodaikanal Tour</h5>
                <p className="card-text">
                  12 Days | ₹ 15,000
                </p>
                <div className="d-flex justify-content-center gap-3 mt-3">
                  <button
                    className="btn px-3" data-bs-toggle="modal"
                    data-bs-target="#infoModal2" >
                    More Info
                  </button>

                  <button className="btn btn-warning px-3" data-bs-toggle="modal"
                    data-bs-target="#bookingModal1" onClick={() => setSelectedTour("Ooty & Kodaikanal Tour")}>
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* CARD 3 */}
          <div className="col-md-4" data-aos="zoom-in" data-aos-delay="400">
            <div className="card h-100 shadow-sm">
              <img
                src={rameshwaram}
                className="card-img-top"
                alt="Rameshwaram Temple"
              />
              <div className="card-body text-center">
                <h5 className="card-title">Rameshwaram Temple Tour</h5>
                <p className="card-text">
                  6 Days | ₹ 15,000
                </p>
                <div className="d-flex justify-content-center gap-3 mt-3">
                  <button
                    className="btn px-3" data-bs-toggle="modal"
                    data-bs-target="#infoModal3" >
                    More Info
                  </button>

                  <button className="btn btn-warning px-3" data-bs-toggle="modal"
                    data-bs-target="#bookingModal1" onClick={() => setSelectedTour("Rameshwaram Temple Tour")}>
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

{/* MORE INFO MODAL – KERALA TOUR */}
<div className="modal fade" id="infoModal1" tabIndex="-1">
  <div className="modal-dialog modal-lg">
    <div className="modal-content">
      <div className="modal-header">
        <h5 className="modal-title">Kerala Tour – Tour Details</h5>
        <button
          type="button"
          className="btn-close"
          data-bs-dismiss="modal"
        ></button>
      </div>

      <div className="modal-body">

        <p><strong>Duration:</strong> 6 Nights / 7 Days</p>
        <p><strong>Tour Type:</strong> Nature & Backwater Tour</p>

        <hr />

        <p><strong>Destinations:</strong> Munnar – Thekkady – Alleppey – Kochi</p>
        <p><strong>Stay:</strong> AC Hotels / Houseboat (Twin Sharing)</p>
        <p><strong>Travel:</strong> AC Car / Tempo Traveller</p>
        <p><strong>Food:</strong> Daily Breakfast</p>

        <p>
          <strong>Other Inclusions:</strong> Backwater Cruise, Sightseeing,
          Parking, Toll, Driver Allowance
        </p>

        <small style={{ color: "gray" }}>
          *Note: Houseboat lunch/dinner (if not mentioned), entry fees,
          and personal expenses are not included.
        </small>

      </div>
    </div>
  </div>
</div>

{/* MORE INFO MODAL – OOTY & KODAIKANAL TOUR */}
<div className="modal fade" id="infoModal2" tabIndex="-1">
  <div className="modal-dialog modal-lg">
    <div className="modal-content">
      <div className="modal-header">
        <h5 className="modal-title">Ooty & Kodaikanal Tour – Tour Details</h5>
        <button
          type="button"
          className="btn-close"
          data-bs-dismiss="modal"
        ></button>
      </div>

      <div className="modal-body">

        <p><strong>Duration:</strong> 5 Nights / 6 Days</p>
        <p><strong>Tour Type:</strong> Hill Station & Nature Tour</p>

        <hr />

        <p><strong>Destinations:</strong> Ooty – Kodaikanal</p>
        <p><strong>Stay:</strong> AC Hotels (Twin Sharing)</p>
        <p><strong>Travel:</strong> AC Car / Tempo Traveller</p>
        <p><strong>Food:</strong> Daily Breakfast</p>

        <p>
          <strong>Other Inclusions:</strong> Sightseeing, Parking, Toll,
          Driver Allowance
        </p>

        <small style={{ color: "gray" }}>
          *Note: Entry fees, boating charges, and personal expenses
          are not included.
        </small>

      </div>
    </div>
  </div>
</div>

{/* MORE INFO MODAL – RAMESHWARAM TEMPLE TOUR */}
<div className="modal fade" id="infoModal3" tabIndex="-1">
  <div className="modal-dialog modal-lg">
    <div className="modal-content">
      <div className="modal-header">
        <h5 className="modal-title">Rameshwaram Temple Tour – Tour Details</h5>
        <button
          type="button"
          className="btn-close"
          data-bs-dismiss="modal"
        ></button>
      </div>

      <div className="modal-body">

        <p><strong>Duration:</strong> 3 Nights / 4 Days</p>
        <p><strong>Tour Type:</strong> Religious / Pilgrimage Tour</p>

        <hr />

        <p><strong>Destinations:</strong> Rameshwaram</p>
        <p><strong>Stay:</strong> AC Hotels (Twin Sharing)</p>
        <p><strong>Travel:</strong> AC Car / Tempo Traveller</p>
        <p><strong>Food:</strong> Daily Breakfast</p>

        <p>
          <strong>Other Inclusions:</strong> Rameshwaram Temple Darshan,
          Sightseeing, Parking, Toll, Driver Allowance
        </p>

        <small style={{ color: "gray" }}>
          *Note: Special pooja charges, entry fees, and personal expenses
          are not included.
        </small>

      </div>
    </div>
  </div>
</div>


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