import axios from "axios";

export const fetchPatients = async () => {
  const res = await axios.get("http://localhost:4000/api/patients");
  return res.data;
};
