const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/patients", async (req, res) => {
  try {
    const response = await axios.get("https://fedskillstest.coalitiontechnologies.workers.dev", {
      auth: {
        username: "coalition",
        password: "skills-test",
      },
    });
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ message: "Error fetching data", error: err.message });
  }
});

app.listen(4000, () => console.log("✅ Backend running on port 4000"));
