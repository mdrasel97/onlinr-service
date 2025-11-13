import React from "react";
import Navbar from "../Shared/Navbar";
import { Outlet } from "react-router";
import Footer from "../Shared/Footer";
import AdmissionMarquee from "@/All-Page/Home/admissionMarquee/AdmissionMarquee";

const Root = () => {
  return (
    <div className="bg-white ">
      <AdmissionMarquee />
      <Navbar />
      <Outlet />
      <Footer />
    </div>
  );
};

export default Root;
