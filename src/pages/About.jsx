
import {
  HeartPulse,
  Target,
  Eye,
  ShieldCheck,
  Users,
  Activity,
  Award,
  CheckCircle
} from "lucide-react";

function About() {
  return (
    <main className="about-page">

      {/* ABOUT HERO */}

      <section className="about-hero">
        <div className="about-hero-content">
          <span className="section-tag">ABOUT PHYSIOCARE</span>

          <h1>
            Helping You Move Better,
            <span> Live Better.</span>
          </h1>

          <p>
            We are committed to supporting your health,
            mobility and recovery through personalized
            physiotherapy and rehabilitation care.
          </p>
        </div>
      </section>

      {/* WHO WE ARE */}

      <section className="about-intro section-padding">
        <div className="about-intro-image">
          <img
            src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=900"
            alt="Healthcare professional"
          />
        </div>

        <div className="about-intro-content">
          <span className="section-tag">WHO WE ARE</span>

          <h2>Dedicated to Your Health and Recovery</h2>

          <p>
            PhysioCare is a physiotherapy and rehabilitation
            website concept focused on providing accessible
            information and personalized care experiences.
          </p>

          <p>
            We believe that effective rehabilitation starts
            with understanding individual needs and creating
            treatment approaches that support better movement,
            strength and overall well-being.
          </p>

          <div className="about-feature">
            <CheckCircle />
            <span>Personalized rehabilitation approach</span>
          </div>

          <div className="about-feature">
            <CheckCircle />
            <span>Patient-centered care philosophy</span>
          </div>

          <div className="about-feature">
            <CheckCircle />
            <span>Focus on long-term well-being</span>
          </div>
        </div>
      </section>

      {/* MISSION AND VISION */}

      <section className="mission-section section-padding">

        <div className="section-heading">
          <span className="section-tag">OUR PURPOSE</span>
          <h2>Our Mission and Vision</h2>
        </div>

        <div className="mission-grid">

          <div className="mission-card">
            <div className="mission-icon">
              <Target />
            </div>

            <h3>Our Mission</h3>

            <p>
              To make quality physiotherapy and rehabilitation
              guidance accessible while promoting mobility,
              recovery and healthier lifestyles.
            </p>
          </div>

          <div className="mission-card">
            <div className="mission-icon">
              <Eye />
            </div>

            <h3>Our Vision</h3>

            <p>
              To build a trusted healthcare platform that
              encourages people to take an active role
              in their physical well-being.
            </p>
          </div>

        </div>
      </section>

      {/* OUR VALUES */}

      <section className="values-section section-padding">

        <div className="section-heading">
          <span className="section-tag">WHAT GUIDES US</span>
          <h2>Our Core Values</h2>
        </div>

        <div className="values-grid">

          <div className="value-card">
            <HeartPulse />
            <h3>Compassion</h3>
            <p>Understanding every patient's individual needs.</p>
          </div>

          <div className="value-card">
            <ShieldCheck />
            <h3>Trust</h3>
            <p>Building confidence through responsible care.</p>
          </div>

          <div className="value-card">
            <Users />
            <h3>Patient Focus</h3>
            <p>Putting patient well-being at the center.</p>
          </div>

          <div className="value-card">
            <Activity />
            <h3>Progress</h3>
            <p>Encouraging continuous improvement and recovery.</p>
          </div>

        </div>
      </section>

      {/* CTA */}

      <section className="home-cta">
        <h2>Your Journey Towards Better Health Starts Here</h2>

        <p>
          Take the first step towards better movement
          and a healthier lifestyle.
        </p>

        <a href="/contact" className="cta-btn">
          Contact PhysioCare
        </a>
      </section>

    </main>
  );
}

export default About;
