import React from 'react';

const HeroBanner = () => {
    return (
        <div className="hero bg-base-200 my-7  ">
        <div className="hero-content flex-col  text-center">
          
          <div>
            <h1 className="text-5xl font-bold">Dependable Care, Backed by Trusted Professionals.</h1>
            <p className="py-6">
            Dependable Care, Backed by Trusted Professionals.
            </p>
          <div> 
            
            <label className="input mx-4 rounded-4xl">
            <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2.5"
              fill="none"
              stroke="currentColor"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </g>
             </svg>
  <input type="search" className="grow" placeholder="Search" />
            </label>
            <button className="btn btn-primary rounded-4xl">Get Started</button>
          </div>
          </div>
          <div className='flex flex-row gap-6'>
            <img
            src={"https://i.ibb.co/8L39PXFX/attractive-female-doctor-standing-with-documents-hospital.jpg"}
            className="w-[500px] h-[350px] rounded-lg shadow-2xl"
          />  <img
          src={"https://i.ibb.co/5WNH0Wsb/pexels-shvetsa-3902881.jpg"}
          className="w-[500px] h-[350px] rounded-lg shadow-2xl"
        />    
          </div>
        </div>
      </div>
    );
};

export default HeroBanner;