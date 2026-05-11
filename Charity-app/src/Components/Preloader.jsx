import React, { useEffect, useState } from "react";
import { HeartHandshake } from "lucide-react";

function Preloader() {

 

    return (
      <div className="fixed inset-0 bg-black flex items-center justify-center z-[9999] overflow-hidden">

        <div className="absolute w-[350px] h-[350px] bg-green-500/20 blur-[140px] rounded-full"></div>

        <div className="relative flex flex-col items-center">

          <div className="relative w-36 h-36 flex items-center justify-center">

            <div className="absolute inset-0 border-[5px] border-green-500/20 rounded-full"></div>

            <div className="absolute inset-0 border-t-[5px] border-green-400 rounded-full animate-spin"></div>

            <div className="w-24 h-24 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center shadow-[0_0_35px_rgba(34,197,94,0.4)]">

              <HeartHandshake
                className="text-green-400"
                size={40}
              />
            </div>
          </div>

          <h1 className="mt-8 text-4xl font-black text-white tracking-wide">
            Help-
            <span className="text-green-400">
              In-Hands
            </span>
          </h1>

          <p className="mt-3 text-gray-400 tracking-widest animate-pulse">
            LOADING...
          </p>
        </div>
      </div>
    )
  }

  


export default Preloader;