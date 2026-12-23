import {
  Star,
  Quote,
  Award,
  Building2
} from "lucide-react";
import expert1 from "../assets/expert-1.jpg";
import expert2 from "../assets/expert-2.jpg";
import expert3 from "../assets/expert-3.jpg";
import clinic from "../assets/clinic.jpg";
import {
  ArrowRight,
  CalendarDays,
  ShieldCheck,
  HeartPulse,
  Activity,
  Users,
  CheckCircle
} from "lucide-react";

function Home() {
  return (
    <main>

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-container">

          <div className="hero-content">
            <span className="hero-tag">
              YOUR JOURNEY TO BETTER HEALTH
            </span>

            <h1>
              Move Better.
              <span> Live Stronger.</span>
            </h1>

            <p>
              Personalized physiotherapy and rehabilitation
              care to help you recover, regain strength and
              live a healthier, pain-free life.
            </p>

            <div className="hero-buttons">
              <a href="/contact" className="primary-btn">
                <CalendarDays size={18} />
                Book Appointment
              </a>

              <a href="/about" className="secondary-btn">
                Explore Our Services
                <ArrowRight size={18} />
              </a>
            </div>

            <div className="hero-trust">
              <div><ShieldCheck /> Professional Care</div>
              <div><HeartPulse /> Patient Focused</div>
            </div>
          </div>

          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900"
              alt="Healthcare professional providing patient care"
            />

            <div className="hero-card">
              <Activity size={25} />
              <div>
                <strong>Better Movement</strong>
                <p>Better Quality of Life</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="intro section-padding">
        <span className="section-tag">WELCOME TO PHYSIOCARE</span>

        <h2>
          Your Health, Our <span>Priority</span>
        </h2>

        <p>
          At PhysioCare, we believe everyone deserves to move
          freely and live without limitations. Our approach
          combines personalized treatment, expert guidance
          and compassionate patient care.
        </p>
      </section>

      {/* SERVICES */}
      <section className="services section-padding">
        <div className="section-heading">
          <span className="section-tag">WHAT WE OFFER</span>
          <h2>Our Physiotherapy Services</h2>
          <p>Comprehensive care for your recovery and well-being.</p>
        </div>

        <div className="service-grid">

          <div className="service-card">
            <Activity />
            <h3>Orthopedic Physiotherapy</h3>
            <p>
              Support for joint pain, muscle injuries and
              movement-related conditions.
            </p>
          </div>

          <div className="service-card">
            <HeartPulse />
            <h3>Sports Rehabilitation</h3>
            <p>
              Recovery programs designed to help athletes
              return to their activities.
            </p>
          </div>

          <div className="service-card">
            <Users />
            <h3>Neurological Rehabilitation</h3>
            <p>
              Personalized rehabilitation to support
              mobility, balance and coordination.
            </p>
          </div>

          <div className="service-card">
            <ShieldCheck />
            <h3>Post-Surgical Rehabilitation</h3>
            <p>
              Guided recovery following surgery with
              individualized rehabilitation plans.
            </p>
          </div>

        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="why-us section-padding">
        <div>
          <span className="section-tag">WHY PHYSIOCARE</span>
          <h2>Care That Focuses on Your Recovery</h2>

          <p>
            We focus on understanding your needs and
            creating treatment plans that support
            your individual recovery goals.
          </p>
        </div>

        <div className="benefit-list">
          <p><CheckCircle /> Personalized treatment plans</p>
          <p><CheckCircle /> Patient-centered approach</p>
          <p><CheckCircle /> Modern rehabilitation techniques</p>
          <p><CheckCircle /> Supportive care environment</p>
        </div>
      </section>

{/* EXPERTS SECTION */}

<section className="experts section-padding">

  <div className="section-heading">
    <span className="section-tag">OUR PROFESSIONALS</span>
    <h2>Meet Our Experts</h2>
    <p>Dedicated professionals focused on your rehabilitation journey.</p>
  </div>

  <div className="expert-grid">

    <div className="expert-card">
     <img src={expert1} alt="Physiotherapist" />
      <h3>Dr. Aditi Sharma</h3>
      <p>Orthopedic Physiotherapist</p>
      <span>Patient Rehabilitation</span>
    </div>

    <div className="expert-card">
   <img src={expert2} alt="Physiotherapist" />
      <h3>Dr. Rahul Verma</h3>
      <p>Sports Rehabilitation Expert</p>
      <span>Sports Recovery</span>
    </div>

    <div className="expert-card">
     <img src={expert3} alt="Physiotherapist" />
      <h3>Dr. Neha Singh</h3>
      <p>Neurological Physiotherapist</p>
      <span>Mobility Rehabilitation</span>
    </div>

  </div>
</section>

{/* TESTIMONIALS SECTION */}

<section className="testimonials section-padding">

  <div className="section-heading">
    <span className="section-tag">PATIENT EXPERIENCES</span>
    <h2>What Our Patients Say</h2>
    <p>Experiences that reflect our commitment to patient care.</p>
  </div>

  <div className="testimonial-grid">

    <div className="testimonial-card">
      <Quote />
      <div className="stars">
        {[1, 2, 3, 4, 5].map(star => (
          <Star key={star} fill="currentColor" />
        ))}
      </div>
      <p>
        The treatment approach was supportive and
        the rehabilitation exercises helped me
        work towards my recovery goals.
      </p>
      <h4>Priya M.</h4>
      <span>Patient</span>
    </div>

    <div className="testimonial-card">
      <Quote />
      <div className="stars">
        {[1, 2, 3, 4, 5].map(star => (
          <Star key={star} fill="currentColor" />
        ))}
      </div>
      <p>
        I appreciated the personalized attention
        and guidance throughout my rehabilitation.
      </p>
      <h4>Arjun K.</h4>
      <span>Patient</span>
    </div>

    <div className="testimonial-card">
      <Quote />
      <div className="stars">
        {[1, 2, 3, 4, 5].map(star => (
          <Star key={star} fill="currentColor" />
        ))}
      </div>
      <p>
        A welcoming environment with a clear
        focus on patient care and recovery.
      </p>
      <h4>Rohit S.</h4>
      <span>Patient</span>
    </div>

  </div>
</section>

{/* FACILITIES SECTION */}

<section className="facilities section-padding">

  <div className="facility-content">
    <div>
      <span className="section-tag">OUR INFRASTRUCTURE</span>
      <h2>Modern Facilities for Better Rehabilitation</h2>
      <p>
        Our proposed clinic environment focuses on
        comfort, accessibility and rehabilitation support.
      </p>
    </div>

    <div className="facility-image">
    <img
  src={clinic}
  alt="Physiotherapy clinic interior"
/>
    </div>
  </div>

</section>

      {/* APPOINTMENT CTA */}
      <section className="home-cta">
        <h2>Ready to Take the First Step?</h2>
        <p>Start your journey towards better movement and recovery.</p>

        <a href="/contact" className="cta-btn">
          Book Your Appointment <ArrowRight size={18} />
        </a>
      </section>

    </main>
  );
}

export default Home;
