import React, { useState } from "react";
import doctors from "../data/doctors.json";
import DoctorCard from "../components/DoctorCard";
import SearchBar from "../components/SearchBar";
import "../styles/LandingPage.css";

const LandingPage = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredDoctors = doctors.filter((doc) =>
    doc.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="landing-container">
      <h1>Find Your Doctor</h1>
      <SearchBar setSearchTerm={setSearchTerm} />
      <div className="doctor-list">
        {filteredDoctors.map((doc) => (
          <DoctorCard key={doc.id} doctor={doc} />
        ))}
      </div>
    </div>
  );
};

export default LandingPage;
