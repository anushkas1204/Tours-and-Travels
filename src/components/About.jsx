import React, { useEffect } from "react";
import { FaPlane, FaMoneyBillWave, FaHeadset, FaThumbsUp } from "react-icons/fa";

function About() {

  useEffect(() => {
    const fadeEl = document.querySelector('.fadeCard');
    const handleScroll = () => {
      const top = fadeEl.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;
      if (top < windowHeight - 100) {
        fadeEl.classList.add('showAccordion');
      }
    };
    window.addEventListener('scroll', handleScroll);

    document.querySelectorAll('.accordion-button').forEach(btn => {
      btn.addEventListener('click', function () {
        const item = this.closest('.accordion-item');
        document.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('active-border'));
        if (!this.classList.contains('collapsed')) {
          item.classList.add('active-border');
        }
      });
    });

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <section
        id="about"
        className="py-4"
        style={{ backgroundColor: "#fff8f4" }}
      >
        <div className="container text-center">
          <div className="row text-center">
            <div className="col-md-3 col-12 mb-1">
              <FaPlane size={30} color="#007bff" />
              <h5 className="mt-3 fw-bold">10+ Destinations</h5>
              <p className="text-muted">All Major Indian Destinations</p>
            </div>
            <div className="col-md-3 col-12 mb-1">
              <FaMoneyBillWave size={30} color="#ffc107" />
              <h5 className="mt-3 fw-bold">Best Price</h5>
              <p className="text-muted">Get Great Deals</p>
            </div>
            <div className="col-md-3 col-12 mb-1">
              <FaHeadset size={30} color="#007bff" />
              <h5 className="mt-3 fw-bold">Customer Support</h5>
              <p className="text-muted">24/7 Support</p>
            </div>
            <div className="col-md-3 col-12 mb-1">
              <FaThumbsUp size={30} color="#ffc107" />
              <h5 className="mt-3 fw-bold">Approved</h5>
              <p className="text-muted">Himachal Tourism</p>
            </div>
          </div>
        </div>

        <div className="faq-container d-flex justify-content-center align-items-center mt-5">
          <div className="w-100" style={{ maxWidth: "900px" }}>
            <h2 className="fw-bold mb-2 text-center faq-label" style={{ fontSize: "42px" }}>
              Questions & Answer
            </h2>
            <p className="text-muted mb-5 text-center" style={{ fontSize: "16px" }}>
              Every destination has a story — and we’re here to help you experience it in the most unforgettable way.
            </p>

            <div className="accordion fadeCard" id="accordionExample">
              {/* ITEM 1 */}
              <div className="accordion-item">
                <h2 className="accordion-header">
                  <button className="accordion-button fw-semibold bg-light" type="button" data-bs-toggle="collapse"
                    data-bs-target="#collapseOne">
                    What Services Does Your Travel Agency Provide?
                  </button>
                </h2>
                <div id="collapseOne" className="accordion-collapse collapse show" data-bs-parent="#accordionExample">
                  <div className="accordion-body">
                    A travel agency typically provides services such as
                    <strong> Hotel Booking, Flight Reservations, Visa Assistance, and Customized Travel Packages</strong>.
                  </div>
                </div>
              </div>

              {/* ITEM 2 */}
              <div className="accordion-item">
                <h2 className="accordion-header">
                  <button className="accordion-button collapsed fw-semibold bg-light" type="button"
                    data-bs-toggle="collapse" data-bs-target="#collapseTwo">
                    Do You Offer Customized Travel Packages?
                  </button>
                </h2>
                <div id="collapseTwo" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                  <div className="accordion-body">
                    Absolutely! We offer fully customized travel packages based on your interests, budget, and schedule. Whether you're planning <strong>a solo adventure, a family vacation, a romantic getaway, or a group tour</strong>, our team will tailor every detail to create a personalized travel experience just for you.
                  </div>
                </div>
              </div>

              {/* ITEM 3 */}
              <div className="accordion-item">
                <h2 className="accordion-header">
                  <button className="accordion-button collapsed fw-semibold bg-light" type="button"
                    data-bs-toggle="collapse" data-bs-target="#collapseThree">
                    Can I Book Flights, Hotels, and Tours Separately?
                  </button>
                </h2>
                <div id="collapseThree" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                  <div className="accordion-body">
                    Yes, you can! We provide the flexibility to book <strong>flights, hotels, and tours separately</strong> based on your specific needs. Whether you need just a flight, only accommodation, or want to add a tour later — we’re here to help you plan each part of your trip your way.
                  </div>
                </div>
              </div>

              {/* ITEM 4 */}
              <div className="accordion-item">
                <h2 className="accordion-header">
                  <button className="accordion-button collapsed fw-semibold bg-light" type="button"
                    data-bs-toggle="collapse" data-bs-target="#collapseFour">
                    What Payment Methods Do You Accept?
                  </button>
                </h2>
                <div id="collapseFour" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                  <div className="accordion-body">
                    We accept a variety of <strong>payment methods</strong> to make your booking process easy and convenient. These include <strong>cash, bank transfers, mobile payments, and major debit/credit cards</strong>. If you have a preferred payment option, feel free to let us know!
                  </div>
                </div>
              </div>

              {/* ITEM 5 */}
              <div className="accordion-item">
                <h2 className="accordion-header">
                  <button className="accordion-button collapsed fw-semibold bg-light" type="button"
                    data-bs-toggle="collapse" data-bs-target="#collapseFive">
                    Do You Provide Visa Assistance?
                  </button>
                </h2>
                <div id="collapseFive" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                  <div className="accordion-body">
                    Yes, we do! Our team offers complete <strong>visa assistance services</strong> to help you navigate the application process smoothly. From providing guidance on required documents to scheduling appointments and submitting applications, we're here to support you every step of the way.
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
