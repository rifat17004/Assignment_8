import { useEffect, useState } from "react";
import { useLoaderData, useNavigate } from "react-router";
import { useParams } from "react-router";
import { ToastContainer, toast } from "react-toastify";
import { AddToDb, msg } from "../../Utility/DB";

const DoctorDetails = () => {
  const id = useParams();
  const data = useLoaderData();

  const mached = data.find((doc) => doc.Id == id.doctorId);
  const {
    Id,
    availability,
    availability_day,
    consultation_fee,
    doctorDetail,
    education,
    experience,
    image,
    institute,
    name,
    registration_number,
    speciality,
  } = mached;
  const navigate = useNavigate();

  const handleClick = (id) => {
    AddToDb(id);
    msg
      ? toast(`Appoinment Scadueld for doctor ${name}`)
      : toast(`Appoinment Alrady Scadueld for today`);
    if (msg) {
      navigate("/booking", {
        state: {
          appointmentInfo: data,
          showToast: true,
          message: `Appoinment Scadueld for doctor!!${name}`,
        },
      });
    }
  };
  return (
    <div className="max-w-6xl mx-auto">
      <div className="p-6 text-center  bg-white rounded-xl mb-7">
        <h1 className="text-2xl font-bold text-black">
          Doctor's Profile Details
        </h1>
        <p className="text-gray-600 mb-6">{doctorDetail}</p>
      </div>
      <div className="p-6  bg-white rounded-xl mb-7 flex flex-row gap-9">
        <div>
          <img src={image} alt="" className="w-[350px] h-[318px] rounded-lg " />
        </div>
        <div>
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-800">{name}</h2>
            <p className="text-gray-600">{education}</p>
            <p className="text-gray-600">{experience}</p>

            <div className="mt-4">
              <p className="font-medium text-gray-700">Working at</p>
              <p className="text-gray-600">{institute}</p>
            </div>

            <div className="mt-4 flex items-center">
              <span className="text-gray-600">
                Reg No: {registration_number}
              </span>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="font-bold text-gray-800 mb-2">Availability</h3>
            <div className="flex flex-wrap gap-2">
              {availability_day.map((day) => (
                <span className="badge badge-primary">{day}</span>
              ))}
            </div>
          </div>

          <div className="mb-6 p-4 bg-blue-50 rounded-lg">
            <p className="font-medium text-gray-800">
              Consultation Fee:{" "}
              <span className="font-bold">
                $ {consultation_fee} Per consultation
              </span>
            </p>
          </div>
        </div>
      </div>
      <div className="border-t p-6  bg-white rounded-xl mb-7">
        <h2 className="text-xl font-bold text-gray-800 mb-4">
          Book an Appointment
        </h2>

        <div className="flex gap-2 mb-3">
          <span
            className={`px-3 py-1 text-sm rounded-full ${
              availability
                ? "bg-green-100 text-green-700"
                : " bg-red-100 text-red-700"
            } font-medium`}
          >
            {availability
              ? "Doctor Available Today"
              : "Doctor Not Available Today"}
          </span>
        </div>

        <div className="form-control mb-6">
          <label className="label cursor-pointer justify-start gap-2">
            <span className="label-text text-gray-600">
              Due to high patient volume, we are currently accepting
              appointments for today only. We appreciate your understanding and
              cooperation.
            </span>
          </label>
        </div>

        {availability ? (
          <button
            onClick={() => handleClick(Id)}
            className="btn btn-primary w-full"
          >
            Book An Appoinmen
          </button>
        ) : (
          <button disabled="disabled" className="btn btn-primary w-full">
            Book An Appoinmen
          </button>
        )}
        <ToastContainer />
      </div>
    </div>
  );
};

export default DoctorDetails;
