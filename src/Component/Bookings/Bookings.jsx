import React, { useEffect, useState } from "react";
import { useLoaderData, useLocation } from "react-router";
import { toast, ToastContainer } from "react-toastify";
import { getElementFromDb, remobeFromDb } from "../../Utility/DB";
import Appoinment from "../Appoinment/Appoinment";

import CustomChart from "../BarChart/CustomChart";

const Bookings = () => {
  const location = useLocation();
  const [bookedDoctors, setBookedDoctors] = useState([]);

  useEffect(() => {
    fetch("doctorData.json")
      .then((res) => res.json())
      .then((allData) => {
        const ids = getElementFromDb();
        const filtered = allData.filter((doc) => ids.includes(doc.Id));
        setBookedDoctors(filtered);
      });
  }, []);

  const handleDelete = (id) => {
    remobeFromDb(id);
    const remaining = bookedDoctors.filter((doc) => doc.Id !== id);
    setBookedDoctors(remaining);
    toast.error("Appointment Removed");
  };

  useEffect(() => {
    if (location.state?.showToast) {
      toast.success(location.state.message || "Success!");
    }
  }, [location.state]);

  return (
    <div className="text-center container flex flex-col justify-center items-center mx-auto px-4">
      <CustomChart bookedDoctors={bookedDoctors}></CustomChart>
      <div className="max-w-3xl mx-auto">
        {bookedDoctors.length > 0 ? (
          bookedDoctors.map((a) => (
            <Appoinment key={a.Id} a={a} onDelete={handleDelete} />
          ))
        ) : (
          <div className="mt-20">
            <h2 className="text-2xl font-bold text-gray-400">
              No Appointments Scheduled
            </h2>
          </div>
        )}
      </div>
      <ToastContainer />
    </div>
  );
};
export default Bookings;
