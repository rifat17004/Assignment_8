import React, { Suspense, useState } from "react";
import Doctor from "../Doctor/Doctor";

const Doctors = ({ data }) => {
  const [showAll, setshowAll] = useState(true);
  const handleShowAll = () => {
    setshowAll(!showAll);
  };
  console.log(data);
  return (
    <div className="flex flex-col justify-center items-center mx-2 my-5">
      <div className="text-center">
        <h1 className="text-5xl bold">Our Best Doctors</h1>
        <p>
          Our platform connects you with verified, experienced doctors across
          various specialties — all at your convenience. Whether it's a routine
          checkup or urgent consultation, book appointments in minutes and
          receive quality care you can trust.
        </p>
      </div>
      <Suspense fallback={<span>Loading.....</span>}>
        <div className="grid grid-cols-3 gap-4 p-10">
          {Array.isArray(data) ? (
            showAll ? (
              data
                .slice(0, 6)
                .map((doct) => <Doctor key={doct.Id} doct={doct}></Doctor>)
            ) : (
              data.map((doct) => <Doctor key={doct.Id} doct={doct}></Doctor>)
            )
          ) : (
            <div>No doctors available</div>
          )}
        </div>
      </Suspense>
      <button
        onClick={handleShowAll}
        className="btn btn-primary text-white bolod w-72 rounded-4xl"
      >
        {showAll ? "View All Doctor " : "View less Doctor"}{" "}
      </button>
    </div>
  );
};

export default Doctors;
