import React from "react";

const Navbar = ({ patient }) => {
  return (
    <nav className="navbar navbar-light bg-white shadow-sm px-4 py-2 d-flex justify-content-between align-items-center">
      <div className="d-flex align-items-center">
        <h4 className="fw-bold text-primary mb-0">Tech.Care</h4>
      </div>
      <div className="d-flex align-items-center gap-4">
        <span className="nav-item">Overview</span>
        <span className="nav-item text-primary fw-bold">Patients</span>
        <span className="nav-item">Schedule</span>
        <span className="nav-item">Message</span>
        <span className="nav-item">Transactions</span>
      </div>
      <div className="d-flex align-items-center gap-3">
        {patient && (
          <>
            <img
              src={patient.profile_picture}
              alt={patient.name}
              className="rounded-circle"
              width="40"
              height="40"
            />
            <div>
              <strong>{patient.name}</strong>
              <p className="m-0 text-muted" style={{ fontSize: "12px" }}>
                General Practitioner
              </p>
            </div>
          </>
        )}
        <i className="bi bi-gear"></i>
      </div>
    </nav>
  );
};

export default Navbar;
