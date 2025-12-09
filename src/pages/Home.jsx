import React from "react";
import { Link } from "react-router-dom";
import { FiBookOpen, FiUsers, FiShare2 } from "react-icons/fi";

export default function Home() {
  return (
    <section>
      <div className="hero">
        <div>
          <h1>Share a Skill. Learn a Skill.</h1>
          <p>SkillSwap allows people to exchange skills easily and freely.</p>
          <Link to="/about" className="cta">Get Started</Link>
        </div>

        <div className="hero-icon" aria-hidden>
          <FiUsers size={120} />
        </div>
      </div>

      <div className="cards">
        <div className="card">
          <div className="card-icon"><FiBookOpen size={28} /></div>
          <h3>Skill Seeker</h3>
          <p>Find people who can teach the skill you want.</p>
          <Link to="/skill-seeker" className="btn-outline">Explore</Link>
        </div>

        <div className="card">
          <div className="card-icon"><FiShare2 size={28} /></div>
          <h3>Skill Sharer</h3>
          <p>Share your knowledge and grow your network.</p>
          <Link to="/skill-sharer" className="btn-outline">Start Sharing</Link>
        </div>
      </div>
    </section>
  );
}
