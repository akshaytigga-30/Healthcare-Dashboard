import React from "react";

const DiagnosticList = ({ list }) => (
  <div className="card p-3 mb-4">
    <h6>Diagnostic List</h6>
    <table className="table table-bordered mt-2">
      <thead>
        <tr>
          <th>Problem/Diagnosis</th>
          <th>Description</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {list.map((item, i) => (
          <tr key={i}>
            <td>{item.name}</td>
            <td>{item.description}</td>
            <td>{item.status}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default DiagnosticList;
