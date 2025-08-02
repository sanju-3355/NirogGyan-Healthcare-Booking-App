import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import doctors from "../data/doctors.json";
import "../styles/DoctorProfile.css";

const DoctorProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const doctor = doctors.find((doc) => doc.id === parseInt(id));

  return (
    <div className="profile-container">
      <img src={doctor.image} alt={doctor.name} />
      <h2>{doctor.name}</h2>
      <p><strong>Specialization:</strong> {doctor.specialization}</p>
      <p><strong>Bio:</strong> {doctor.bio}</p>
      <p>Status: {doctor.available ? "Available" : "Not Available"}</p>
      <button onClick={() => navigate(`/appointment/${doctor.id}`)}>
        Book Appointment
      </button>
    </div>
  );
};

export default DoctorProfile;
