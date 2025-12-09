import React, { useState } from "react";

export default function Profile() {
  const [user, setUser] = useState({
    name: "User",
    bio: "Skill sharer / learner",
    skills: "React, UI/UX"
  });

  const [edit, setEdit] = useState(false);
  const [draft, setDraft] = useState(user);

  function save() {
    setUser(draft);
    setEdit(false);
  }

  return (
    <section>
      <h2>Your Profile</h2>

      <div className="card profile-card">
        {edit ? (
          <>
            <label>
              Name
              <input value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} />
            </label>

            <label>
              Bio
              <input value={draft.bio} onChange={(e) => setDraft({ ...draft, bio: e.target.value })} />
            </label>

            <label>
              Skills (comma separated)
              <input value={draft.skills} onChange={(e) => setDraft({ ...draft, skills: e.target.value })} />
            </label>

            <div style={{ marginTop: 10 }}>
              <button className="cta" onClick={save}>Save</button>
              <button className="btn-outline" onClick={() => { setEdit(false); setDraft(user); }} style={{ marginLeft: 8 }}>Cancel</button>
            </div>
          </>
        ) : (
          <>
            <h3>{user.name}</h3>
            <p>{user.bio}</p>
            <strong>Skills:</strong> <span className="muted">{user.skills}</span>

            <div style={{ marginTop: 10 }}>
              <button className="cta" onClick={() => setEdit(true)}>Edit Profile</button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
