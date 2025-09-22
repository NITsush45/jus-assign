import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const UIDevAssignment = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setIsLoaded(true);

    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen bg-black overflow-hidden relative">
      <div className="absolute -top-40 left-1/2 transform -translate-x-1/2 w-60 h-60 bg-gradient-to-br from-emerald-400/70 via-teal-500/60 to-green-500/50 rounded-full blur-2xl" />

      <div
        className="absolute bottom-0 right-10 w-72 h-64 opacity-90 transition-all duration-1000 ease-out rounded-full blur-xl translate-y-1/2"
        style={{
          background: `radial-gradient(circle, rgba(139, 69, 196, 1) 0%, rgba(147, 51, 234, 0.85) 50%, transparent 90%)`,
        }}
      />
      <div
        className="absolute inset-0 opacity-30 transition-all duration-1000 ease-out"
        style={{
          background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(139, 69, 196, 0.3) 0%, transparent 50%)`,
        }}
      />

      <div className="absolute top-0 left-0 w-full h-full">
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 100 100"
          className="absolute inset-0"
        >
          <defs>
            <pattern
              id="whiteGrid"
              width="8"
              height="8"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 8 0 L 0 0 0 8"
                fill="none"
                stroke="white"
                strokeWidth="0.6"
                opacity="0.3"
              />
            </pattern>
            <pattern
              id="blackGrid"
              width="8"
              height="8"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 8 0 L 0 0 0 8"
                fill="none"
                stroke="black"
                strokeWidth="0.3"
                opacity="0.08"
              />
            </pattern>
            <mask id="gridMask">
              <rect width="100%" height="100%" fill="black" />
              <circle cx="15" cy="35" r="25" fill="white" />
            </mask>
          </defs>
          <rect width="100%" height="100%" fill="url(#blackGrid)" />
          <rect
            width="100%"
            height="100%"
            fill="url(#whiteGrid)"
            mask="url(#gridMask)"
          />
        </svg>
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-gray-900/20" />

      <div className="relative z-10 flex flex-col items-start justify-center min-h-screen px-6 sm:px-12 lg:px-20 xl:px-32">
        <div
          className={`transform transition-all duration-1000 ease-out ${
            isLoaded ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
          style={{ transitionDelay: "200ms" }}
        >
          <div className="mb-8 sm:mb-12 lg:mb-16">
            <Link
              to="/dashbright"
              className="inline-block bg-gradient-to-r from-yellow-400 to-orange-400 px-6 py-3 rounded-lg font-medium text-gray-900 text-sm sm:text-base tracking-wide transform transition-all duration-300 ease-out hover:scale-105 cursor-pointer group drop-shadow-[5px_10px_15px_rgba(128,128,128,0.85)]"
            >
              <span className="group-hover:tracking-wider transition-all duration-300">
                ASSIGNMENT
              </span>
            </Link>
          </div>

          <div className="space-y-4 sm:space-y-6 lg:space-y-8">
            <h1
              className={`text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold text-white leading-tight transform transition-all duration-1000 ease-out relative ${
                isLoaded
                  ? "translate-y-0 opacity-100"
                  : "translate-y-12 opacity-0"
              }`}
              style={{ transitionDelay: "400ms" }}
            >
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent opacity-30 blur-3xl -z-10" />
              <span className="block hover:bg-gradient-to-r hover:from-white hover:to-gray-300 hover:bg-clip-text hover:text-transparent transition-all duration-500 cursor-default relative z-10">
                UI DEVELOPER
              </span>
              <span
                className="block hover:bg-gradient-to-r hover:from-purple-300 hover:to-blue-300 hover:bg-clip-text hover:text-transparent transition-all duration-500 cursor-default relative z-10"
                style={{ transitionDelay: "100ms" }}
              >
                ASSIGNMENT
              </span>
            </h1>

            <div
              className={`pt-8 sm:pt-12 lg:pt-16 transform transition-all duration-1000 ease-out ${
                isLoaded
                  ? "translate-y-0 opacity-100"
                  : "translate-y-8 opacity-0"
              }`}
              style={{ transitionDelay: "800ms" }}
            >
              <div className="space-y-3 sm:space-y-4">
                <p className="text-gray-400 text-lg sm:text-xl lg:text-2xl font-light tracking-wide">
                  COMPANY
                </p>
                <p
                  className="text-white text-sm sm:text-base lg:text-lg xl:text-xl font-thin tracking-widest hover:text-purple-300 transition-colors duration-300 cursor-default"
                  style={{
                    fontFamily: "Inter, system-ui, -apple-system, sans-serif",
                  }}
                >
                  Juspay Technologies Private Limited
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-50" />

      <div className="absolute top-1/2 right-8 transform -translate-y-1/2 opacity-20 hidden lg:block">
        <div className="w-64 h-64 relative">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute inset-0 border border-white/20 rounded-lg transform"
              style={{
                transform: `rotate(${i * 15}deg) scale(${1 - i * 0.1})`,
                animation: `spin ${20 + i * 5}s linear infinite`,
              }}
            />
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @media (max-width: 640px) {
          h1 {
            font-size: 2.5rem;
            line-height: 1.1;
          }
        }

        @media (max-width: 480px) {
          h1 {
            font-size: 2rem;
          }
        }

        @media (max-width: 360px) {
          h1 {
            font-size: 1.75rem;
          }
        }
      `}</style>
    </div>
  );
};

export default UIDevAssignment;
