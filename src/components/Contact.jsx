import React, { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for contacting us!");
  };

  return (
        <section
      id="contact"
      
      style={{ backgroundColor: "#001f4d", color: "#ffffff" }}
      
    >

      <div className="container">
        <h2 className="text-center mb-5">Contact Us</h2>
        <div className="row align-items-center">
          {/* Form Column */}
          <div className="col-lg-6 col-12 mb-4">
            <form onSubmit={handleSubmit} className="mx-auto" style={{ maxWidth: "600px" }}>
              <div className="mb-3">
                <input
                  type="text"
                  name="name"
                  className="form-control"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-3">
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-3">
                <textarea
                  name="message"
                  className="form-control"
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                ></textarea>
              </div>
              <button type="submit" className="btn btn-primary w-100">
                Send Message
              </button>
            </form>
          </div>

          {/* Map Column */}
          <div className="col-lg-6 col-12">
            <div className="map-container" style={{ width: "100%", height: "400px" }}>
              <iframe
                title="Nashik Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3803.993840522125!2d73.791499!3d20.011392!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd5b8a8eacfe4b9%3A0x9b44ef64d4b5d0e0!2sNashik%2C%20Maharashtra%2C%20India!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
