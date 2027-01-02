
import React, { useState, useEffect } from "react";
import starAbsItem from "/assets/images/starAbsItem.png";
import { useNavigate } from "react-router-dom";

function HeroSection() {
  const navigate = useNavigate();
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    const storedData = localStorage.getItem("userData");
    if (storedData) {
      setUserData(JSON.parse(storedData));
    }
  }, []);

  return (
    <section className="relative w-full min-h-[700px] lg:min-h-screen flex items-center overflow-hidden bg-[#191D27]">

      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/assets/images/video-poster.webp"
        className="absolute inset-0 w-full h-full object-cover object-[80%_center] md:object-[60%_center] z-0"
      >
        <source
          src={
            window.innerWidth <= 767
              ? "/assets/videos/home-hero-video-mobile.mp4"
              : "/assets/videos/home-hero-video.mp4"
          }
          type="video/mp4"
        />
        Your browser does not support the video tag.
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/55 z-[1]" />

      {/* Hero Content */}
      <div className="relative z-10 w-full md:container mx-auto px-5 md:px-8 py-24 lg:py-32">

        <div className="max-w-3xl text-left">

          <h1 className="text-sm sm:text-base md:text-lg opacity-90 text-[#9BA3B7] mb-3 tracking-wide">
            The Platform Where Artists Find Their Next Opportunity.
          </h1>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl text-white leading-tight font-black mb-6 tracking-tight">
            YOUR MUSIC <br />
            YOUR RIGHTS <br />
            YOUR STAGE
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-[#D1D5DB] mb-8 max-w-2xl">
            The Music Community Platform for Artists Across India - Get
            discovered for your talent, city and profession, and connect with
            the right people. Build your EPK profile, learn, compete in online
            events and grow, with zero commission and a one-time membership.
          </p>

          <div className="flex flex-col sm:flex-row items-start gap-4">

            <button
              onClick={() => navigate("/find-your-collaborator")}
              className="bg-[#5DC9DE] hover:bg-[#4db8cc] hover:scale-105 active:scale-95 transition-all duration-300 w-full sm:w-auto px-8 py-3.5 text-xs sm:text-sm text-black font-bold rounded-full text-center shadow-lg whitespace-nowrap"
            >
              Discover Music Family
            </button>

            <button
              onClick={() => {
                window.location.href = "/auth/signup";
              }}
              className="bg-[#22252A] hover:bg-[#2c3037] border border-gray-700 hover:scale-105 active:scale-95 transition-all duration-300 w-full sm:w-auto px-8 py-3.5 text-xs sm:text-sm text-white font-bold rounded-full text-center shadow-lg whitespace-nowrap"
            >
              Step Into Your Home
            </button>

          </div>
        </div>
      </div>

      {/* Decorative Star */}
      <span className="absolute bottom-[-75px] z-20 right-0 pointer-events-none">
        <img src={starAbsItem} alt="Star Absolute Item" />
      </span>

    </section>
  );
}

export default HeroSection;
