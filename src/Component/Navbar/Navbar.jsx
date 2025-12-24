import React from "react";
import { NavLink } from "react-router";

const Navbar = () => {
  const a = (
    <ul className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
      <NavLink to="/" end>
        Home
      </NavLink>
      <NavLink to="/blogs" end>
        Blogs
      </NavLink>
      <NavLink to="/booking" end>
        My Booking
      </NavLink>
      <NavLink to="/contact" end>
        Contact
      </NavLink>
    </ul>
  );

  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          {a}
        </div>
        <a className="btn btn-ghost text-xl">
          <span className="">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="blue"
              class="size-8"
            >
              <path
                fill-rule="evenodd"
                d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM12.75 9a.75.75 0 0 0-1.5 0v2.25H9a.75.75 0 0 0 0 1.5h2.25V15a.75.75 0 0 0 1.5 0v-2.25H15a.75.75 0 0 0 0-1.5h-2.25V9Z"
                clip-rule="evenodd"
              />
            </svg>
          </span>
          Phudu
        </a>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 gap-5">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/blogs" end>
            Blogs
          </NavLink>
          <NavLink to="/booking" end>
            My-Bookings
          </NavLink>
          <NavLink to="/contact" end>
            Contact Us
          </NavLink>
        </ul>
      </div>
      <div className="navbar-end">
        <a className="btn btn-active btn-primary rounded-3xl">Emergency</a>
      </div>
    </div>
  );
};

export default Navbar;
