import React from "react";
import { remobeFromDb } from "../../Utility/DB";

const Appoinment = ({ a, onDelete }) => {
  const { Id, consultation_fee, education, name } = a;
  const handleCansle = (id) => {
    if (onDelete) {
      onDelete(id);
    }
  };

  return (
    <div className="flex flex-col justify-center items-center ">
      <div class="card w-full  my-5 bg-base-100 shadow-sm border border-gray-100 rounded-2xl p-6">
        <div class="flex flex-col md:flex-row justify-between items-start gap-2">
          <div>
            <h2 class="text-lg font-bold text-gray-800">{name}</h2>
            <p class="text-sm text-gray-500 mt-1">{education}</p>
          </div>

          <div class="text-right">
            <p class="text-sm text-gray-500">
              Appointment Fee :{" "}
              <span class="font-medium text-gray-700">
                {consultation_fee} $ + Vat
              </span>
            </p>
          </div>
        </div>

        <div class="border-t border-dashed border-gray-300 my-6"></div>

        <div class="card-actions">
          <button
            onClick={() => handleCansle(Id)}
            class="btn btn-outline border-red-500 text-red-500 hover:bg-red-50 hover:border-red-600 hover:text-red-600 w-full rounded-full font-medium normal-case"
          >
            Cancel Appointment
          </button>
        </div>
      </div>
    </div>
  );
};

export default Appoinment;
