
import { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send
} from "lucide-react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    date: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setSubmitted(false);

    try {
      const response = await fetch(
        "http://127.0.0.1:5000/api/appointments",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(formData)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to book appointment."
        );
      }

      setSubmitted(true);

      setFormData({
        name: "",
        email: "",
        phone: "",
        service: "",
        date: "",
        message: ""
      });

    } catch (err) {
      setError(
        err.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="contact-page">

      <section className="contact-hero">
        <span className="section-tag">GET IN TOUCH</span>
        <h1>Contact <span>PhysioCare</span></h1>
        <p>
          Have questions or want to book an appointment?
          We would love to hear from you.
        </p>
      </section>

      <section className="contact-layout">

        <div className="contact-information">

          <span className="section-tag">CONTACT INFORMATION</span>

          <h2>Let's Start Your Recovery Journey</h2>

          <p>
            Reach out to us for appointment enquiries
            and information about our physiotherapy services.
          </p>

          <div className="contact-info-card">
            <Phone />
            <div>
              <h3>Phone</h3>
              <p>+91 XXXXX XXXXX</p>
            </div>
          </div>

          <div className="contact-info-card">
            <Mail />
            <div>
              <h3>Email</h3>
              <p>info@physiocare.com</p>
            </div>
          </div>

          <div className="contact-info-card">
            <MapPin />
            <div>
              <h3>Location</h3>
              <p>Your City, India</p>
            </div>
          </div>

          <div className="contact-info-card">
            <Clock />
            <div>
              <h3>Working Hours</h3>
              <p>Monday - Saturday: 9 AM - 6 PM</p>
            </div>
          </div>

        </div>

        <div className="appointment-form-container">

          <h2>Book Your Appointment</h2>

          <p>Fill in your details and submit your request.</p>

          {submitted && (
            <div className="success-message">
              Your appointment has been successfully saved!
              We will contact you soon.
            </div>
          )}

          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            <div className="form-group">
              <label>Full Name *</label>
              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
                minLength={2}
              />
            </div>

            <div className="form-row">

              <div className="form-group">
                <label>Email Address *</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="10-digit mobile number"
                  value={formData.phone}
                  onChange={handleChange}
                  pattern="[6-9][0-9]{9}"
                  title="Enter a valid 10-digit Indian mobile number"
                  required
                />
              </div>

            </div>

            <div className="form-row">

              <div className="form-group">
                <label>Select Service *</label>

                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                >
                  <option value="">Choose a service</option>
                  <option value="Orthopedic Physiotherapy">
                    Orthopedic Physiotherapy
                  </option>
                  <option value="Sports Rehabilitation">
                    Sports Rehabilitation
                  </option>
                  <option value="Neurological Rehabilitation">
                    Neurological Rehabilitation
                  </option>
                  <option value="Post-Surgical Rehabilitation">
                    Post-Surgical Rehabilitation
                  </option>
                </select>
              </div>

              <div className="form-group">
                <label>Preferred Date *</label>

                <input
                  type="date"
                  name="date"
                  min={new Date().toLocaleDateString("en-CA")}
                  value={formData.date}
                  onChange={handleChange}
                  required
                />
              </div>

            </div>

            <div className="form-group">
              <label>Additional Message</label>

              <textarea
                name="message"
                rows="4"
                placeholder="Tell us about your enquiry..."
                value={formData.message}
                onChange={handleChange}
              />
            </div>

            <button
              type="submit"
              className="submit-btn"
              disabled={loading}
            >
              {loading ? "Submitting..." : "Submit Appointment Request"}
              {!loading && <Send size={18} />}
            </button>

          </form>

        </div>

      </section>

    </main>
  );
}

export default Contact;
