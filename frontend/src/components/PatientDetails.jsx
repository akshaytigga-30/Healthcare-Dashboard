import React from "react";
import DiagnosticList from "./DiagnosticList";
import LabResults from "./LabResults";
import BloodPressureChart from "./BloodPressureChart";

const PatientDetails = ({ patient }) => {
  if (!patient) return <div className="p-4">Select a patient to view details.</div>;

  return (
    <div className="p-4" style={{ flex: 1, overflowY: "auto", height: "100vh" }}>
      {/* Blood Pressure Chart */}
      <BloodPressureChart data={patient.diagnosis_history} />

      {/* Diagnostic List */}
      <DiagnosticList list={patient.diagnostic_list} />

      {/* Lab Results */}
      <LabResults
        results={
          patient.lab_results || [
            "Blood Tests",
            "CT Scans",
            "Radiology Reports",
            "X-Rays",
            "Urine Test",
          ]
        }
      />
    </div>
  );
};

export default PatientDetails;
