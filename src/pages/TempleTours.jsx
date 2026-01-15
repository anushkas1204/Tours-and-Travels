import Header from "../components/Header";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import kedarnath from "../assets/images/kedarnath3.jpg";
import char_dham from "../assets/images/chardham.jpg";
import don_dham from "../assets/images/kedarnath1.jpg";
import shiva from "../assets/images/shiva.jpg";

// AOS animation
import AOS from "aos";
import "aos/dist/aos.css";

export default function TempleTours() {
  const [selectedTour, setSelectedTour] = useState("");


  useEffect(() => {
    window.scrollTo(0, 0);
    AOS.init({ duration: 900, once: true });
  }, []);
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
  return (
    <>
      {/* <Header /> */}

      {/* -------- HERO SECTION -------- */}
      <div id="singleCarousel" className="carousel slide position-relative" data-aos="fade-in">

        <div className="carousel-inner">
          <div className="carousel-item active position-relative">
            <img
              src={kedarnath}
              className="d-block w-100"
              alt="single slider"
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
                Temple Tour Packages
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
                Explore the Best Temple Tours of India
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* -------- OVERVIEW SECTION -------- */}
      <div className="container my-5" data-aos="fade-up">
        <h2 className="text-center mb-4" style={{ color: "#ffc107" }}>Temple Tours of India – Overview</h2>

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
            <h4>Popular Temple Circuits</h4>
            <ul style={{ listStyle: "none", paddingLeft: 0 }}>
              <li>• Char Dham Yatra – Uttarakhand</li>
              <li>• Do Dham Yatra – Kedarnath & Badrinath</li>
              <li>• 12 Jyotirlinga Circuit</li>
              <li>• Chota Char Dham Package</li>
            </ul>
          </div>

          {/* COLUMN 3 */}
          <div className="col-md-4" data-aos="fade-up">
            <h4>Major Destinations Covered</h4>
            <ul style={{ listStyle: "none", paddingLeft: 0, columns: 2 }}>
              <li>• Kedarnath</li>
              <li>• Badrinath</li>
              <li>• Gangotri</li>
              <li>• Yamunotri</li>
              <li>• Varanasi</li>
              <li>• Somnath</li>
              <li>• Mahakaleshwar</li>
              <li>• Rameshwaram</li>
            </ul>
          </div>
        </div>
      </div>

      {/* -------- INFO TEXT SECTION -------- */}
      <div className="container my-4" data-aos="fade-up">
        <h2 className="text-center mb-4">Everything You Need to Know About the Spiritual Yatra</h2>

        <p>
          Temple Tours of India offer a deeply spiritual journey through the country’s most
          sacred destinations. The popular Char Dham Yatra takes devotees to Yamunotri,
          Gangotri, Kedarnath, and Badrinath—four holy shrines nestled in the Himalayas.
          For a shorter pilgrimage, the Do Dham Yatra covers either Kedarnath–Badrinath
          or Yamunotri–Gangotri, making it ideal for families and senior travellers.
        </p>
        <p>
          The Jyotirlinga Darshan Tour is another important pilgrimage, featuring ancient
          Shiva temples such as Somnath, Mahakaleshwar, Kashi Vishwanath, Trimbakeshwar,
          and Bhimashankar. Each destination reflects India’s timeless devotion, rich
          mythology, and stunning architectural heritage. Together, these tours offer a

          perfect blend of faith, culture, and natural beauty.
        </p>
      </div>

      {/* -------- CARDS SECTION -------- */}
      <div className="container my-5">
        <h2 className="text-center mb-4" data-aos="fade-up">Our Temple Tour Packages</h2>

        <div className="row g-4">

          {/* CARD 1 */}
          <div className="col-md-4" data-aos="zoom-in">
            <div className="card h-100 shadow-sm">
              <img src={char_dham} className="card-img-top" alt="Char Dham Yatra" />
              <div className="card-body text-center">
                <h5 className="card-title">Char Dham Yatra</h5>
                <p className="card-text">
                  Visit Yamunotri, Gangotri, Kedarnath, and Badrinath…<br />
                  12 Days | ₹ 15,000
                </p>
                <div className="d-flex justify-content-center gap-3 mt-3">
                  <button
                    className="btn px-3" data-bs-toggle="modal"
                    data-bs-target="#infoModal1" >
                    More Info
                  </button>

                  <button className="btn btn-warning px-3" data-bs-toggle="modal"
                    data-bs-target="#bookingModal1" onClick={() => setSelectedTour("Char Dham Yatra")}>
                    Book Now
                  </button>
                </div>


              </div>
            </div>
          </div>

          {/* CARD 2 */}
          <div className="col-md-4" data-aos="zoom-in" data-aos-delay="200">
            <div className="card h-100 shadow-sm">
              <img src={don_dham} className="card-img-top" alt="Do Dham" />
              <div className="card-body text-center">
                <h5 className="card-title">Do Dham Yatra</h5>
                <p className="card-text">
                  Perfect for families and senior travellers…<br />
                  8 Days | ₹ 7,000
                </p>


                <div className="d-flex justify-content-center gap-3 mt-3">
                  <button
                    className="btn px-3" data-bs-toggle="modal"
                    data-bs-target="#infoDoDhamModal" >
                    More Info
                  </button>

                  <button className="btn btn-warning px-3" data-bs-toggle="modal"
                    data-bs-target="#bookingModal1" onClick={() => setSelectedTour("Do Dham Yatra")}>
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* CARD 3 */}
          <div className="col-md-4" data-aos="zoom-in" data-aos-delay="400">
            <div className="card h-100 shadow-sm">
              <img src={shiva} className="card-img-top" alt="Jyotirlinga Tour" />
              <div className="card-body text-center">
                <h5 className="card-title">Jyotirlinga Darshan</h5>
                <p className="card-text">
                  Explore holy Shiva temples across India…<br />
                  15 Days | ₹ 20,000
                </p>

                <div className="d-flex justify-content-center gap-3 mt-3">
                  <button
                    className="btn px-3" data-bs-toggle="modal"
                    data-bs-target="#jyotirlingaModal1" >
                    More Info
                  </button>


                  <button className="btn btn-warning px-3" data-bs-toggle="modal"
                    data-bs-target="#bookingModal1" onClick={() => setSelectedTour("Jyotirlinga Darshan")}>
                    Book Now
                  </button>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
      {/* MORE INFO MODAL */}
      <div className="modal fade" id="infoModal1" tabIndex="-1">
        <div className="modal-dialog modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Char Dham Yatra - Tour Details</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
            </div>

            <div className="modal-body">

              <p><strong>Duration:</strong> 12 Nights / 13 Days</p>
              <p><strong>Tour Type:</strong> Religious Yatra (4 Holy Shrines)</p>

              <hr />

              <p><strong>Stay:</strong> AC Accommodation (Twin Sharing)</p>
              <p><strong>Travel:</strong> AC Bus / Tempo Traveller</p>
              <p><strong>Food:</strong> 9 Breakfasts, 9 Dinners (Pure Veg)</p>

              <p><strong>Other Inclusions:</strong> Parking, Toll, Driver Allowance, Tour Guide</p>

              <small style={{ color: "gray" }}>
                *Note: Entry fees and personal expenses not included.
              </small>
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


      {/* ---------- MORE INFO MODAL (Do Dham) ---------- */}
      <div className="modal fade" id="infoDoDhamModal" tabIndex="-1">
        <div className="modal-dialog modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Do Dham Yatra - Tour Details</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
            </div>

            <div className="modal-body">

              <p><strong>Duration:</strong> 6 Nights / 7 Days</p>
              <p><strong>Tour Type:</strong> Pilgrimage Journey (Kedarnath & Badrinath)</p>

              <hr />

              <p><strong>Stay:</strong> Standard / Deluxe Accommodation</p>
              <p><strong>Travel:</strong> AC Bus / Tempo Traveller</p>
              <p><strong>Food:</strong> 5 Breakfasts, 5 Dinners (Pure Veg)</p>

              <p><strong>Other Inclusions:</strong> Parking Fees, Driver Allowance, Local Transfers</p>

              <small style={{ color: "gray" }}>
                *Note: Helicopter tickets for Kedarnath are optional & chargeable.
              </small>
            </div>
          </div>
        </div>
      </div>



      {/* MORE INFO MODAL */}
      <div className="modal fade" id="jyotirlingaModal1" tabIndex="-1">
        <div className="modal-dialog modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Jyotirlinga Yatra - Tour Details</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
            </div>

            <div className="modal-body">

              <p><strong>Duration:</strong> 8 Nights / 9 Days</p>
              <p><strong>Tour Type:</strong> Spiritual Tour of Sacred Jyotirlingas</p>

              <hr />

              <p><strong>Stay:</strong> AC Accommodation (Twin Sharing / Group)</p>
              <p><strong>Travel:</strong> AC Bus / Train / Traveller (As per itinerary)</p>
              <p><strong>Food:</strong> Pure Veg Meals (Breakfast & Dinner)</p>

              <p><strong>Other Inclusions:</strong> Tour Manager, Parking Fees, Toll Taxes & Darshan Assistance</p>

              <small style={{ color: "gray" }}>
                *Note: Ropeway, VIP Darshan & personal expenses are not included.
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
