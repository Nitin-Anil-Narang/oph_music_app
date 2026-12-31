import React from "react";
import { useNavigate } from "react-router-dom";

const BookSpot = () => {
  const navigate = useNavigate();
  return (
    <div
      className="relative pt-10 pb-20 flex text-white min-h-[300px] lg:min-h-[500px]"
      style={{
        backgroundImage: `linear-gradient(rgb(0 0 0 / 91%) 0%, rgb(150 150 150 / 51%) 30%, rgb(137 137 137 / 0%) 100%), url(/assets/images/bookSpotBg.png)`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
      aria-label="Networking Collaboration Platform"
    >
      {/* Background Image */}
      <div className="absolute inset-0" aria-hidden="true" />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-black/50 z-0" />
    </div>
  );
};

export default BookSpot;
