import React from "react";
import { FaDownload } from "react-icons/fa";
import "./LabResults.css";

const LabResults = ({ results = [] }) => {
  // Default to empty array if 'results' is undefined or null
  if (!Array.isArray(results)) {
    results = [];
  }

  return (
    <div className="lab-results-card">
      <h5 className="lab-results-title">Lab Results</h5>
      {results.length > 0 ? (
        <ul className="lab-results-list">
          {results.map((result, index) => (
            <li key={index} className="lab-result-item">
              <span className="lab-result-name">{result}</span>
              <button className="download-btn">
                <FaDownload />
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="no-results-text">No lab results available</p>
      )}
      <button className="show-all-btn">Show All Information</button>
    </div>
  );
};

export default LabResults;
