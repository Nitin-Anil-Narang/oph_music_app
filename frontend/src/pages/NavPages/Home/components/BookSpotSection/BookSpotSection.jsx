import React from "react";
import { useNavigate } from "react-router-dom";


const BookSpot = () => {
  const navigate = useNavigate();
  return (
    <div
      className="relative pt-10 pb-20 flex text-white h-auto items-center justify-center min-h-screen overflow-hidden bg-no-repeat cursor-pointer "
      onClick={() => navigate("/auth/signup")}
      style={{
        backgroundImage: `url('/assets/images/bookSpotBg.webp')`,
        backgroundSize: "100% 100%",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
      aria-label="Networking Collaboration Platform"
    >
      {/* Background Image */}
      <div className="absolute inset-0" aria-hidden="true" />

      {/* Gradient Overlay */}
      {/* <div className="absolute inset-0 bg-black/50 z-0" /> */}
    </div>
  );
};

export default BookSpot;
