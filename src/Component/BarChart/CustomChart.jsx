import React from "react";
import { Bar, BarChart, XAxis, YAxis } from "recharts";

const CustomChart = ({ bookedDoctors }) => {
  const data = bookedDoctors.map((doctor) => ({
    name: doctor.name,
    uv: doctor.consultation_fee,
  }));

  const margin = {
    top: 20,
    right: 30,
    left: 20,
    bottom: 5,
  };
  return (
    <BarChart width={600} height={300} data={data} margin={margin}>
      <XAxis dataKey="name" stroke="#8884d8" />
      <YAxis />
      <Bar dataKey="uv" fill="#8884d8" barSize={30} />
    </BarChart>
  );
};

export default CustomChart;
