// src/components/SkillCard.jsx
import React from "react";

export default function SkillCard({ skill }) {
  return (
    <div className="card mb-3">
      <div className="card-body">
        <h5 className="card-title">
          {skill.title}{" "}
          <small className="text-muted">by {skill.owner || "Anonymous"}</small>
        </h5>
        <p className="card-text">{skill.description}</p>
        {skill.tags && skill.tags.length > 0 && (
          <p className="mb-1">
            <strong>Tags:</strong> {skill.tags.join(", ")}
          </p>
        )}
        <p className="mb-0">
          <strong>Exchange For:</strong>{" "}
          {skill.exchangeFor && skill.exchangeFor.length > 0
            ? skill.exchangeFor.join(", ")
            : "Open to anything"}
        </p>
      </div>
    </div>
  );
}
