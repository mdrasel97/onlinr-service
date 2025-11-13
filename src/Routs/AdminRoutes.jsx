import React, { useState } from "react";
import useAuth from "../CustomHooks/useAuth";

const AdminRoutes = ({ children }) => {
  const { user, loading } = useAuth();
  const [role, setRole] = useState(null);

  if (loading) {
    return (
      <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin dark:border-lime-600"></div>
    );
  }

  //  role

  const email = user?.email;

  fetch(`https://work-two-one.vercel.app/getrole/${email}`)
    .then((response) => {
      if (!response.ok) {
        return response.json().then((err) => {
          throw new Error(err.error || "Failed to fetch role");
        });
      }
      return response.json();
    })
    .then((data) => {
      // console.log("User role:", data.role);
      setRole(data?.role);
    })
    .catch((err) => {
      // console.error("Error:", err.message);
    });

  if (role !== "admin") {
    return (
      <Navigate state={{ from: location.pathname }} to="/Register"></Navigate>
    );
  }

  return children;
};

export default AdminRoutes;
