"use client";

import { useState } from "react";

export default function EnquiryForm() {
  const [destination, setDestination] = useState("Bali");
  const [programme, setProgramme] = useState("200-Hour Teacher Training");

  const onSubmit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = `Training enquiry: ${programme} in ${destination}`;
    const body = `Hello East+West Yoga,\n\nI would like to schedule a free call about the ${programme} in ${destination}.\n\nName: ${data.get("name")}\nEmail: ${data.get("email")}\n\nThank you.`;
    window.location.href = `mailto:info@yogaeastwest.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form className="enquiry-form" onSubmit={onSubmit}>
      <div className="choice-group">
        <label>
          <span>Destination</span>
          <select value={destination} onChange={(event) => setDestination(event.target.value)}>
            <option>Bali</option><option>Costa Rica</option><option>Thailand</option><option>Help me choose</option>
          </select>
        </label>
        <label>
          <span>Training</span>
          <select value={programme} onChange={(event) => setProgramme(event.target.value)}>
            <option value="200-Hour Teacher Training">200-Hour</option><option value="300-Hour Teacher Training">300-Hour</option><option>Not sure yet</option>
          </select>
        </label>
      </div>
      <div className="choice-group">
        <label><span>Your name</span><input name="name" type="text" autoComplete="name" required /></label>
        <label><span>Email address</span><input name="email" type="email" autoComplete="email" required /></label>
      </div>
      <button className="button button-gold" type="submit">Prepare my enquiry <span aria-hidden="true">↗</span></button>
      <p className="form-note">Opens your email app with your choices ready to send.</p>
    </form>
  );
}
