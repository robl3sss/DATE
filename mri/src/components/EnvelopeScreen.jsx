import React from "react";
import { Heart } from "lucide-react";

// Import audio local
import loveSong from "../assets/love.mp3";

export default function Envelope({ openEnvelope, isOpen, fadeIn, audioRef }) {
  return (
    <div
      className={`min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black 
      flex items-center justify-center p-4 transition-opacity duration-700 
      ${fadeIn ? "opacity-100" : "opacity-0"}`}
    >
      {/* Reproductor de audio */}
      <audio ref={audioRef} src={loveSong} />

      <div className="relative">
        <div
          onClick={openEnvelope}
          className="cursor-pointer transform hover:scale-105 transition-all duration-500"
        >
          <div
            className={`relative w-96 h-64 transition-all duration-700 ${
              isOpen ? "translate-y-4" : ""
            }`}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-gray-700 to-gray-900 rounded-lg shadow-2xl border-4 border-red-900 transition-all duration-500"></div>

            {/* Tapa del sobre */}
            <div
              className={`absolute top-0 left-0 right-0 h-36 
              bg-gradient-to-br from-gray-600 to-gray-800 
              origin-top transition-all duration-1000 shadow-xl 
              border-l-4 border-r-4 border-red-900 ${
                isOpen ? "rotate-x-180" : ""
              }`}
              style={{
                clipPath: "polygon(0 0, 50% 100%, 100% 0)",
                transformStyle: "preserve-3d",
              }}
            ></div>

            {/* Carta interna */}
            <div
              className={`absolute inset-0 bg-amber-50 m-5 rounded 
              transition-all duration-1000 border-2 border-gray-500 ${
                isOpen ? "translate-y-[-120px] shadow-2xl" : "translate-y-0"
              }`}
            >
              <div className="p-6 text-center flex flex-col items-center justify-center h-full relative">
                <Heart
                  className="absolute top-1/2 left-1/2 transform
                  -translate-x-1/2 -translate-y-1/2 w-32 h-32
                  text-red-300 opacity-20 transition-all duration-500"
                  fill="#dc2626"
                />
                <p
                  className="text-gray-900 font-bold text-2xl mb-2 relative z-10 transition-all duration-500"
                  style={{
                    fontFamily: "Courier New, monospace",
                    letterSpacing: "0.05em",
                  }}
                >
                  Tienes un mensaje
                </p>
                <p
                  className="text-gray-800 font-bold text-xl relative z-10 transition-all duration-500"
                  style={{
                    fontFamily: "Courier New, monospace",
                    letterSpacing: "0.05em",
                  }}
                >
                  de tu loquito...
                </p>
              </div>
            </div>
          </div>
        </div>

        {!isOpen && (
          <p
            className="text-center mt-10 text-red-400 text-xl font-bold animate-bounce"
            style={{ fontFamily: "Courier New, monospace" }}
          >
            Haz clic para abrir la carta
          </p>
        )}
      </div>
    </div>
  );
}
