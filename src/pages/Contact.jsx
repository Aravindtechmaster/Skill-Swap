import React, { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function submit(e) {
    e.preventDefault();
    alert("Message Sent! (mock)");
    setForm({ name: "", email: "", message: "" });
  }

  return (
    <section>
      <h2>Contact Us</h2>

      <form className="card" onSubmit={submit} style={{ maxWidth: "500px" }}>
        <label>
          Name
          <input name="name" value={form.name} onChange={handleChange} required />
        </label>

        <label>
          Email
          <input name="email" type="email" value={form.email} onChange={handleChange} required />
        </label>

        <label>
          Message
          <textarea name="message" rows="4" value={form.message} onChange={handleChange} required />
        </label>

        <button className="cta" type="submit">Send</button>
      </form>
    </section>
  );
}
