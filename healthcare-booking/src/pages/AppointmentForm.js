import React, { useState } from "react";
import { useParams } from "react-router-dom";
import doctors from "../data/doctors.json";
import "../styles/AppointmentForm.css";

const AppointmentForm = () => {
  const { id } = useParams();
  const doctor = doctors.find((doc) => doc.id === parseInt(id));

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    datetime: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="confirmation">
        <h2>Appointment Confirmed!</h2>
        <p>Dr. {doctor.name} will see you on {new Date(formData.datetime).toLocaleString()}.</p>
      </div>
    );
  }

  return (
    <div className="form-container">
      <h2>Book Appointment with {doctor.name}</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Your Name" onChange={handleChange} required />
        <input type="email" name="email" placeholder="Your Email" onChange={handleChange} required />
        <input type="datetime-local" name="datetime" onChange={handleChange} required />
        <button type="submit">Confirm Booking</button>
      </form>
    </div>
  );
};

export default AppointmentForm;
