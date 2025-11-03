import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import PatientDetails from "./components/PatientDetails";
import { fetchPatients } from "./api";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

const App = () => {
  const [patients, setPatients] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const load = async () => {
      const data = await fetchPatients();
      setPatients(data);
      const jessica = data.find((p) => p.name === "Jessica Taylor");
      setSelected(jessica);
    };
    load();
  }, []);

  return (
    <div>
      <Navbar patient={selected} />
      <div className="d-flex">
        <Sidebar patients={patients} onSelect={setSelected} />
        <PatientDetails patient={selected} />
      </div>
    </div>
  );
};

export default App;
