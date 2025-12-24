import React from 'react';
import { Link } from 'react-router';

const Doctor = ({doct}) => {
  const  {Id,image , name ,education ,speciality,experience ,registration_number,availability }= doct;
    return (
        <div className="max-w-sm mx-auto rounded-3xl shadow-lg overflow-hidden border p-4 bg-white">
        <img
          className="w-full h-48 object-cover rounded-2xl"
          src= {image}
          alt="Doctor"
        />
        <div className="py-4">
          <div className="flex gap-2 mb-3">
            <span className={`px-3 py-1 text-sm rounded-full ${availability? "bg-green-100 text-green-700":" bg-red-100 text-red-700"} font-medium`}>
              {availability? "Available":"Not Available"}
            </span>
            <span className="px-3 py-1 text-sm rounded-full border border-blue-400 text-blue-600 font-medium">
             {experience}
            </span>
          </div>
          <h2 className="text-lg font-bold text-gray-800">{name}</h2>
          <p className="text-gray-600 mt-1 text-sm">
           {education}
          </p>
          <hr className="my-3" />
          <div className="flex items-center text-sm text-gray-500">
            <span className="mr-2">@</span> {registration_number}
          </div>
          <Link to={`/doctor/${Id}`}>
          <button className="w-full mt-4 bg-white text-blue-600 border border-blue-500 hover:bg-blue-50 font-semibold py-2 px-4 rounded-full transition">
            View Details
          </button>
          </Link>
        </div>
      </div>
    );
};

export default Doctor;