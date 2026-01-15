import Header from "../components/Header";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import North_India from "../assets/images/northh.jpg";
import agra from "../assets/images/agraa.jpg";
import himachal from "../assets/images/snow1.jpg";
import amritsar from "../assets/images/amritsar.jpg";

// AOS animation
import AOS from "aos";
import "aos/dist/aos.css";

export default function NorthIndia() {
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



      <div id="singleCarousel" className="carousel slide position-relative" data-aos="fade-in">
        <div className="carousel-inner">
          <div className="carousel-item active position-relative">

            <img
              src={North_India}
              className="d-block w-100"
              alt="single slider"
              style={{
                height: "600px", objectFit: "cover", animation: "zoomEffect 12s ease-in-out infinite alternate"
              }}
            />

            {/* Overlay */}
            <div style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              background: "rgba(0,0,0,0.4)"
            }}></div>

            {/* Centered Text */}
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                textAlign: "center",
                color: "white"
              }}
              data-aos="zoom-in"
            >
              <h1
                style={{
                  fontFamily: "'Dancing Script', cursive",
                  fontSize: "4rem",
                  fontWeight: 900,
                  color: "#ffc107",
                  opacity: 0,
                  transform: "translateY(20px)",
                  animation: "fadeUp 2s forwards",
                  animationDelay: "0.5s"
                }}
              >
                North India Tour Packages
              </h1>

              <p
                style={{
                  fontSize: "1.3rem",
                  fontWeight: 600,
                  color: "white",
                  opacity: 0,
                  transform: "translateY(20px)",
                  animation: "fadeUp 2s forwards",
                  animationDelay: "1s"
                }}
                className="d-none d-md-block"
              >
                Explore the Best Tours of North
              </p>
            </div>
          </div>
        </div>
      </div>


      <div className="container my-5" data-aos="fade-up">
        <h2 className="text-center mb-4" style={{color:"#ffc107"}}>North India Tour Packages – Overview</h2>

        <div className="row align-items-start">

          <div className="col-md-4" data-aos="fade-up">
            <h4 className="purpose-title">By Purpose</h4>

            {/* Item 1 */}
            <div className="purpose-box">
               <img src="https://cdn-icons-png.flaticon.com/512/14039/14039428.png" alt="Couples" className="purpose-icon" />
              <div>
                <strong>Couples</strong>
                <p>For Newlywed Vacations</p>

                <div className="progress-bar-bg">
                  <div className="progress-bar-fill" style={{ width: "85%" }}></div>
                </div>
              </div>
            </div>

            {/* Item 2 */}
            <div className="purpose-box">
              <img  src="https://cdn-icons-png.flaticon.com/512/15869/15869521.png"  alt="Family" className="purpose-icon" />
              <div>
                <strong>Family</strong>
                <p>For Family Vacations</p>

                <div className="progress-bar-bg">
                  <div className="progress-bar-fill" style={{ width: "70%" }}></div>
                </div>
              </div>
            </div>

           

          </div>


          {/* COLUMN 2 – POPULAR CIRCUITS */}
          <div className="col-md-4" data-aos="fade-up">
            <h4>Popular North India Circuits</h4>
            <ul style={{ listStyle: "none", paddingLeft: 0 }}>
              <li>• Golden Triangle – Delhi, Agra, Jaipur</li>
              <li>• Rajasthan Heritage Circuit</li>
              <li>• Himachal Hill Station Tour</li>
              <li>• Kashmir Paradise Tour</li>
              <li>• Delhi–Haridwar–Rishikesh Tour</li>
            </ul>
          </div>

          {/* COLUMN 3 – MAJOR DESTINATIONS */}
          <div className="col-md-4" data-aos="fade-up">
            <h4>Major Destinations Covered</h4>
            <ul style={{ listStyle: "none", paddingLeft: 0, columns: 2 }}>
              <li>• Delhi</li>
              <li>• Agra</li>
              <li>• Jaipur</li>
              <li>• Manali</li>
              <li>• Shimla</li>
              <li>• Srinagar</li>
              <li>• Amritsar</li>
              <li>• Rishikesh</li>
            </ul>
          </div>

        </div>


      </div>
      <div className="container my-4" data-aos="fade-up">
        <h2 className="text-center mb-4 ">Everything You Need to Know About North India Tours</h2>
        <p>
          North India is home to some of the country's most iconic monuments, vibrant cultures,
          and historical wonders. From the snowy peaks of the Himalayas to the royal palaces
          of Rajasthan, every destination offers a unique blend of heritage, adventure, and spirituality.
        </p>

        <p>
          The region includes world-famous destinations like Delhi, Agra, Jaipur, Amritsar, Kashmir,
          Rishikesh, and Himachal Pradesh. Whether you're exploring the iconic Taj Mahal,
          experiencing the Golden Temple's serenity, or enjoying snowfall in Manali, North India
          promises unforgettable memories and diverse travel experiences.
        </p>
      </div>


      <div className="container my-5">
        <h2 className="text-center mb-4" data-aos="fade-up">Popular North India Tour Packages</h2>

        <div className="row g-4">

          {/* CARD 1 – GOLDEN TRIANGLE */}
          <div className="col-md-4" data-aos="zoom-in">
            <div className="card h-100 shadow-sm">
              <img
                src={agra} 
                className="card-img-top"
                alt="Golden Triangle Tour"
              />
              <div className="card-body text-center">
                <h5 className="card-title">Golden Triangle Tour</h5>
                <p className="card-text">
                5 Days | ₹ 10,000
                </p>
                <div className="d-flex justify-content-center gap-3 mt-3">
                  <button
                    className="btn px-3" data-bs-toggle="modal"
                    data-bs-target="#infoModal1" >
                    More Info
                  </button>

                  <button className="btn btn-warning px-3" data-bs-toggle="modal"
                    data-bs-target="#bookingModal1" onClick={() => setSelectedTour("Golden Triangle Tour")}>
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* CARD 2 – HIMACHAL TOUR */}
          <div className="col-md-4" data-aos="zoom-in" data-aos-delay="200">
            <div className="card h-100 shadow-sm">
              <img
                src={himachal} 
                className="card-img-top"
                alt="Himachal Tour"
              />
              <div className="card-body text-center">
                <h5 className="card-title">Himachal Tour</h5>
                <p className="card-text">
                 6 Days | ₹ 15,000
                </p>

                <div className="d-flex justify-content-center gap-3 mt-3">
                  <button
                    className="btn px-3" data-bs-toggle="modal"
                    data-bs-target="#infoModal2" >
                    More Info
                  </button>

                  <button className="btn btn-warning px-3" data-bs-toggle="modal"
                    data-bs-target="#bookingModal1" onClick={() => setSelectedTour("Himachal Tour")}>
                    Book Now
                  </button>
                </div>
              
              </div>
            </div>
          </div>

          {/* CARD 3 – AMRITSAR + VAISHNO DEVI */}
          <div className="col-md-4" data-aos="zoom-in" data-aos-delay="400">
            <div className="card h-100 shadow-sm">
              <img
                src={amritsar} 
                className="card-img-top"
                alt="Amritsar and Vaishno Devi"
              />
              <div className="card-body text-center">
                <h5 className="card-title">Amritsar & Vaishno Devi Tour</h5>
                <p className="card-text">
                  7 Days | ₹ 20,000
                </p>
                <div className="d-flex justify-content-center gap-3 mt-3">
                  <button
                    className="btn px-3" data-bs-toggle="modal"
                    data-bs-target="#infoModal3" >
                    More Info
                  </button>

                  <button className="btn btn-warning px-3" data-bs-toggle="modal"
                    data-bs-target="#bookingModal1" onClick={() => setSelectedTour("Amritsar & Vaishno Devi Tour")}>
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

{/* MORE INFO MODAL – GOLDEN TRIANGLE TOUR */}
<div className="modal fade" id="infoModal1" tabIndex="-1">
  <div className="modal-dialog modal-lg">
    <div className="modal-content">
      <div className="modal-header">
        <h5 className="modal-title">Golden Triangle Tour – Tour Details</h5>
        <button
          type="button"
          className="btn-close"
          data-bs-dismiss="modal"
        ></button>
      </div>

      <div className="modal-body">

        <p><strong>Duration:</strong> 5 Nights / 6 Days</p>
        <p><strong>Tour Type:</strong> Heritage & Cultural Tour</p>

        <hr />

        <p><strong>Destinations:</strong> Delhi – Agra – Jaipur</p>
        <p><strong>Stay:</strong> AC Hotels (Twin Sharing)</p>
        <p><strong>Travel:</strong> AC Car / Tempo Traveller</p>
        <p><strong>Food:</strong> Daily Breakfast</p>

        <p>
          <strong>Other Inclusions:</strong> Sightseeing, Parking, Toll,
          Driver Allowance, Local Guide (selected monuments)
        </p>

        <small style={{ color: "gray" }}>
          *Note: Monument entry fees, lunch/dinner, and personal expenses
          are not included.
        </small>

      </div>
    </div>
  </div>
</div>
{/* MORE INFO MODAL – HIMACHAL TOUR */}
<div className="modal fade" id="infoModal2" tabIndex="-1">
  <div className="modal-dialog modal-lg">
    <div className="modal-content">
      <div className="modal-header">
        <h5 className="modal-title">Himachal Tour – Tour Details</h5>
        <button
          type="button"
          className="btn-close"
          data-bs-dismiss="modal"
        ></button>
      </div>

      <div className="modal-body">

        <p><strong>Duration:</strong> 6 Nights / 7 Days</p>
        <p><strong>Tour Type:</strong> Hill Station & Nature Tour</p>

        <hr />

        <p><strong>Destinations:</strong> Shimla – Manali – Solang Valley</p>
        <p><strong>Stay:</strong> AC Hotels (Twin Sharing)</p>
        <p><strong>Travel:</strong> AC Volvo / Tempo Traveller</p>
        <p><strong>Food:</strong> Daily Breakfast & Dinner</p>

        <p>
          <strong>Other Inclusions:</strong> Sightseeing, Parking, Toll,
          Driver Allowance, Tour Guide
        </p>

        <small style={{ color: "gray" }}>
          *Note: Adventure activities, entry fees, and personal expenses
          are not included.
        </small>

      </div>
    </div>
  </div>
</div>

{/* MORE INFO MODAL – AMRITSAR & VAISHNO DEVI TOUR */}
<div className="modal fade" id="infoModal3" tabIndex="-1">
  <div className="modal-dialog modal-lg">
    <div className="modal-content">
      <div className="modal-header">
        <h5 className="modal-title">
          Amritsar & Vaishno Devi Tour – Tour Details
        </h5>
        <button
          type="button"
          className="btn-close"
          data-bs-dismiss="modal"
        ></button>
      </div>

      <div className="modal-body">

        <p><strong>Duration:</strong> 4 Nights / 5 Days</p>
        <p><strong>Tour Type:</strong> Religious & Cultural Tour</p>

        <hr />

        <p><strong>Destinations:</strong> Amritsar – Katra (Vaishno Devi)</p>
        <p><strong>Stay:</strong> AC Hotels (Twin Sharing)</p>
        <p><strong>Travel:</strong> AC Train / Tempo Traveller</p>
        <p><strong>Food:</strong> Daily Breakfast & Dinner</p>

        <p>
          <strong>Other Inclusions:</strong> Golden Temple Visit, Wagah
          Border Ceremony, Mata Vaishno Devi Darshan Assistance,
          Sightseeing, Parking, Toll, Driver Allowance
        </p>

        <small style={{ color: "gray" }}>
          *Note: Helicopter charges, pony/palki services, entry fees,
          and personal expenses are not included.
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
