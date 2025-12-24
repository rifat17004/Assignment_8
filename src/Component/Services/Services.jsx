import React from 'react';
import CountUp from 'react-countup';

 
  
const Services = () => {

    const stats = [
        { icon: "🥳", value: 199, label: "Total Doctors" },
        { icon: "⭐⭐⭐", value: 467, label: "Total Reviews" },
        { icon: "👨‍⚕️", value: 1900, label: "Patients" },
        { icon: "👥", value: 300, label: "Total Staffs" },
      ];
    return (
        <section className="py-16 bg-base-200 text-center my-10">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold mb-4">We Provide Best Medical Services</h2>
          <p className="text-lg mb-10 text-gray-600">
            Our platform connects you with verified, experienced doctors across various specialties — all at your convenience.
          </p>
  
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="card text-black shadow-lg rounded-xl p-6 flex flex-col items-center bg-white"
              >
                <div className="text-5xl mb-4">{stat.icon}</div>
                <h3 className="text-3xl font-bold">
                  <CountUp end={stat.value} duration={2} />+
                </h3>
                <p className="mt-2 text-gray-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
};

export default Services;