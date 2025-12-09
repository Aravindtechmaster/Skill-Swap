import React from "react";
import { FiSearch } from "react-icons/fi";

export default function SkillSeeker() {
  return (
    <section>
      <h2><FiSearch style={{ verticalAlign: "middle", marginRight: 8 }} /> Skill Seeker</h2>
      <p>
        As a Skill Seeker, you can discover people who are willing to share their skills.
        Whether you want to learn coding, cooking, design, music, or anything else —
        SkillSwap connects you with the right mentors.
      </p>

      <div className="card" style={{ marginTop: "20px" }}>
        <h3>How it works</h3>
        <ul>
          <li>Browse available skill sharers (coming soon).</li>
          <li>Select a person whose skill you want to learn.</li>
          <li>Contact them and schedule a session.</li>
        </ul>
      </div>
    </section>
  );
}
