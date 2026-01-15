import Header from "../components/Header";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import AOS from "aos";
import "aos/dist/aos.css";
import wildlife from "../assets/images/wildlife.jpg";
import trek from "../assets/images/trek.jpg";
import rafting from "../assets/images/rafting.jpg";
import safari from "../assets/images/safari.jpg";

export default function NatureAdventure() {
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
              src={wildlife}
              className="d-block w-100"
              alt="Nature and Adventure"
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
              }}> Nature & Adventure Tours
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
                Discover Mountains, Forests, Oceans & Wildlife
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION INFO */}
      <div className="container my-5" data-aos="fade-up">
        <h2 className="text-center mb-4" style={{ color: "#ffc107" }}>Nature & Adventure Tour Overview</h2>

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
            <h4>Popular Adventure Destinations</h4>
            <ul style={{ listStyle: "none", paddingLeft: 0 }}>
              <li>• Rishikesh – Rafting & Camping</li>
              <li>• Manali – Trekking & Paragliding</li>
              <li>• Ladakh – Biking & High-Altitude Adventures</li>
              <li>• Jim Corbett – Wildlife Safari - Uttarakhand</li>
              <li>• Andaman – Scuba Diving & Water Sports</li>
            </ul>
          </div>

          {/* COLUMN 3 */}
          <div className="col-md-4" data-aos="fade-up">
            <h4>Activities Included</h4>
            <ul style={{ listStyle: "none", paddingLeft: 0, columns: 2 }}>
              <li>• Trekking</li>
              <li>• Rafting</li>
              <li>• Safari</li>
              <li>• Camping</li>
              <li>• Scuba Diving</li>
              <li>• Ziplining</li>
              <li>• Biking</li>
              <li>• Paragliding</li>
            </ul>
          </div>

        </div>
      </div>

      {/* DESCRIPTION SECTION */}
      <div className="container my-4" data-aos="fade-up">
        <h2 className="text-center mb-4">Why Choose Adventure Tours?</h2>
        <p>
          India's adventure destinations offer a blend of thrill, nature, and peace. From the
          Himalayas’ snowy landscapes to deep jungles and pristine beaches, there's a unique
          experience waiting for every traveler.Whether you love hiking mountains, exploring wildlife, or diving into clear oceans,
          India promises unforgettable nature and adventure experiences—all with breathtaking
          scenery and rich culture.
        </p>

      </div>

      {/* TOUR CARDS */}
      <div className="container my-5">
        <h2 className="text-center mb-4" data-aos="fade-up">Popular Adventure Tour Packages</h2>

        <div className="row g-4">

          {/* CARD 1 */}
          <div className="col-md-4" data-aos="zoom-in">
            <div className="card h-100 shadow-sm">
              <img src={trek} className="card-img-top" alt="Trekking Tour" />
              <div className="card-body text-center">
                <h5 className="card-title">Himalayan Trekking Tour</h5>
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
                    data-bs-target="#bookingModal1" onClick={() => setSelectedTour("Himalayan Trekking Tour")}>
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* CARD 2 */}
          <div className="col-md-4" data-aos="zoom-in" data-aos-delay="200">
            <div className="card h-100 shadow-sm">
              <img src={rafting} className="card-img-top" alt="River Rafting" />
              <div className="card-body text-center">
                <h5 className="card-title">Rishikesh Rafting & Camping</h5>
                <p className="card-text">
                  3 Days | ₹ 15,000
                </p>
                <div className="d-flex justify-content-center gap-3 mt-3">
                  <button
                    className="btn px-3" data-bs-toggle="modal"
                    data-bs-target="#infoModal2" >
                    More Info
                  </button>

                  <button className="btn btn-warning px-3" data-bs-toggle="modal"
                    data-bs-target="#bookingModal1" onClick={() => setSelectedTour("Rishikesh Rafting & Camping")}>
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* CARD 3 */}
          <div className="col-md-4" data-aos="zoom-in" data-aos-delay="400">
            <div className="card h-100 shadow-sm">
              <img src={safari} className="card-img-top" alt="Wildlife Safari" />
              <div className="card-body text-center">
                <h5 className="card-title">Jim Corbett Wildlife Safari</h5>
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
                    data-bs-target="#bookingModal1" onClick={() => setSelectedTour("Jim Corbett Wildlife Safari")}>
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

      {/* MORE INFO MODAL – HIMALAYAN TREKKING TOUR */}
      <div className="modal fade" id="infoModal1" tabIndex="-1">
        <div className="modal-dialog modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">
                Himalayan Trekking Tour – Tour Details
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
              ></button>
            </div>

            <div className="modal-body">

              <p><strong>Duration:</strong> 5 Days / 4 Nights</p>
              <p><strong>Tour Type:</strong> Adventure / Trekking Tour</p>

              <hr />

              <p><strong>Region:</strong> Himalayan Region</p>
              <p><strong>Trek Level:</strong> Moderate</p>
              <p><strong>Accommodation:</strong> Camps / Guesthouse</p>
              <p><strong>Travel:</strong> Shared Vehicle for Transfers</p>
              <p><strong>Food:</strong> All Meals During Trek</p>

              <p>
                <strong>Package Cost:</strong> ₹ 15,000 per person
              </p>

              <p>
                <strong>Other Inclusions:</strong> Trek Guide, Support Staff,
                Camping Equipment, Permits, First Aid, Sightseeing (as per
                itinerary)
              </p>

              <small style={{ color: "gray" }}>
                *Note: Personal trekking gear, insurance, emergency evacuation,
                and personal expenses are not included.
              </small>

            </div>
          </div>
        </div>
      </div>


      {/* MORE INFO MODAL – RISHIKESH RAFTING & CAMPING */}
      <div className="modal fade" id="infoModal2" tabIndex="-1">
        <div className="modal-dialog modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">
                Rishikesh Rafting & Camping – Tour Details
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
              ></button>
            </div>

            <div className="modal-body">

              <p><strong>Duration:</strong> 3 Days / 2 Nights</p>
              <p><strong>Tour Type:</strong> Adventure & Camping Tour</p>

              <hr />

              <p><strong>Location:</strong> Rishikesh</p>
              <p><strong>Activities:</strong> River Rafting, Camping, Bonfire</p>
              <p><strong>Accommodation:</strong> Riverside Camps</p>
              <p><strong>Travel:</strong> Shared Vehicle for Transfers</p>
              <p><strong>Food:</strong> Breakfast, Lunch & Dinner</p>

              <p>
                <strong>Package Cost:</strong> ₹ 15,000 per person
              </p>

              <p>
                <strong>Other Inclusions:</strong> Rafting Equipment, Certified
                Instructor, Safety Gear, Camping Setup, Sightseeing (as per
                itinerary)
              </p>

              <small style={{ color: "gray" }}>
                *Note: Personal adventure gear, insurance, medical expenses,
                and personal expenses are not included.
              </small>

            </div>
          </div>
        </div>
      </div>

      {/* MORE INFO MODAL – JIM CORBETT WILDLIFE SAFARI */}
      <div className="modal fade" id="infoModal3" tabIndex="-1">
        <div className="modal-dialog modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">
                Jim Corbett Wildlife Safari – Tour Details
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
              ></button>
            </div>

            <div className="modal-body">

              <p><strong>Duration:</strong> 5 Days / 4 Nights</p>
              <p><strong>Tour Type:</strong> Wildlife & Nature Safari</p>

              <hr />

              <p><strong>Location:</strong> Jim Corbett National Park</p>
              <p><strong>Safari Type:</strong> Jeep Safari</p>
              <p><strong>Accommodation:</strong> Jungle Resort / Hotel</p>
              <p><strong>Travel:</strong> AC Vehicle for Transfers</p>
              <p><strong>Food:</strong> Breakfast & Dinner</p>

              <p>
                <strong>Package Cost:</strong> ₹ 15,000 per person
              </p>

              <p>
                <strong>Other Inclusions:</strong> Jungle Safari Permits,
                Naturalist / Guide, Sightseeing, Parking, Toll, Driver
                Allowance
              </p>

              <small style={{ color: "gray" }}>
                *Note: Camera fees, additional safaris, lunch, and personal
                expenses are not included.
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
