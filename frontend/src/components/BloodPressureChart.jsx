import React from "react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from "recharts";

const BloodPressureChart = ({ data }) => {
  const chartData = data.map((item) => ({
    month: `${item.month} ${item.year}`,
    systolic: item.blood_pressure.systolic.value,
    diastolic: item.blood_pressure.diastolic.value,
  }));

  return (
    <div className="card p-3 mb-4">
      <h6>Blood Pressure (Last 6 months)</h6>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis domain={[0, 180]} />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="systolic" stroke="#ff6b6b" strokeWidth={2} />
          <Line type="monotone" dataKey="diastolic" stroke="#4dabf7" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BloodPressureChart;
