import React from "react";
import { createBrowserRouter } from "react-router";
import Root from "../Root/Root";
import ErrorPage from "../Pages/ErrorPage/ErrorPage";
import Blogs from "../Component/Blogs/Blogs";
import Bookings from "../Component/Bookings/Bookings";
import Contact from "../Component/Contact/Contact";
import Home from "../Component/Home/Home";
import DoctorDetails from "../Component/DoctorDetails/DoctorDetails";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <ErrorPage />,
    children: [
      { index: true, loader: () => fetch("doctorData.json"), Component: Home },
      {
        path: "/blogs",
        loader: () => fetch("Qustion_anser.json"),
        Component: Blogs,
      },
      {
        path: "/booking",
        Component: Bookings,
      },
      { path: "/contact", Component: Contact },
      {
        path: "/doctor/:doctorId",
        loader: () => fetch("doctorData.json"),
        Component: DoctorDetails,
      },
    ],
  },
]);
