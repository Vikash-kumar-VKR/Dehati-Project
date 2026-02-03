import React from "react";
import Lottie from "lottie-react";
import loadingAnimation from "../assets/lottie/loader.json";

const GlobalLoader = ({ text = "Loading..." }) => {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-white/70 backdrop-blur-sm">
      <div className="flex flex-col items-center gap-3">
        <Lottie
          animationData={loadingAnimation}
          loop
          className="w-28 h-28"
        />
        <p className="text-amber-700 font-semibold">{text}</p>
      </div>
    </div>
  );
};

export default GlobalLoader;
