import React from "react";
import { useNavigate } from "react-router-dom";

const MusicTasteSection = () => {
  const navigate = useNavigate();
  return (
    <div className="bg-black pt-[16px] lg:pt-16 pb-[16px] lg:pb-16">
      <div className="mx-auto px-[8px] lg:px-8" style={{ maxWidth: "135rem" }}>
        {/* Desktop Layout */}
        <div

          onClick={() => navigate("/auth/signup")}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              navigate("/auth/signup");
            }
          }}
          className="hidden md:block relative overflow-hidden border border-[#5DC9DE] rounded-[10px] bg-gradient-to-r from-pink-500/20 to-blue-900/40 cursor-pointer"
          style={{
            backgroundImage: "url('/assets/images/oph-community-song-registration-offer.webp')",
            backgroundRepeat: "no-repeat",
            backgroundSize: "100% 100%",
            backgroundPosition: "center center",
            minHeight: "45rem",
          }}
          aria-label="Best platform for independent artists 2025"
        >
          <div className="absolute inset-0 bg-black/10 rounded-2xl" />
        </div>

        {/* Mobile Layout - Fixed with Image Parent Sizing Container */}
        <div className="block md:hidden lg:max-w-md lg:mx-auto w-full px-2">
          <div className="bg-[#0c0d27] rounded-2xl overflow-hidden shadow-xl border border-white/5 flex flex-col">
            {/* Parent Container for Sizing the Image Section */}
            <div
              onClick={() => navigate("/auth/signup")}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  navigate("/auth/signup");
                }
              }}
              className="w-full h-auto lg:h-64 overflow-hidden relative bg-black flex items-center justify-center cursor-pointer border border-[#5DC9DE] rounded-2xl"
            >
              <picture className="block w-full h-full">
                <source
                  media="(max-width: 767px)"
                  srcSet="/assets/images/oph-community-song-registration-offer-mobile.webp"
                />

                <img
                  src="/assets/images/oph-community-song-registration-offer.webp"
                  alt="Independent artists platform"
                  className="block w-full h-auto lg:h-full lg:object-cover object-contain"
                />
              </picture>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MusicTasteSection;
