import React from "react";
import { FiShare2 } from "react-icons/fi";

export default function SkillSharer() {
  return (
    <section>
      <h2><FiShare2 style={{ verticalAlign: "middle", marginRight: 8 }} /> Skill Sharer</h2>
      <p>
        As a Skill Sharer, you can offer your knowledge to help others. 
        Share your expertise, gain visibility, and build a great learning network.
      </p>

      <div className="card" style={{ marginTop: "20px" }}>
        <h3>How it works</h3>
        <ul>
          <li>Create a profile and mention your skills.</li>
          <li>People who want to learn will contact you.</li>
          <li>Teach them and help them grow!</li>
        </ul>
      </div>
    </section>
  );
}
