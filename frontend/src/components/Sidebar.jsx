import React from "react";

const Sidebar = ({ patients, onSelect }) => {
  return (
    <div className="bg-white shadow-sm p-3" style={{ width: "250px", height: "100vh", overflowY: "auto" }}>
      <h5 className="mb-3">Patients</h5>
      <input type="text" placeholder="Search..." className="form-control mb-3" />
      {patients.map((p) => (
        <div
          key={p.name}
          className="d-flex align-items-center mb-3 sidebar-patient p-2 rounded"
          style={{ cursor: "pointer" }}
          onClick={() => onSelect(p)}
        >
          <img
            src={p.profile_picture}
            alt={p.name}
            width="40"
            height="40"
            className="rounded-circle me-2"
          />
          <div>
            <strong>{p.name}</strong>
            <p className="m-0 text-muted" style={{ fontSize: "12px" }}>
              {p.gender}, {p.age}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Sidebar;
