import React from "react";
import Particles from "./particles";

const CTA = () => {
  return (
    <section className="w-full py-28 flex justify-center px-4">
      <div className="relative w-full max-w-5xl">

        {/* Outer soft glow */}
        <div
          className="
            absolute inset-0 -z-10 rounded-3xl
            bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.12),transparent_70%)]
          "
        />

        {/* CTA Card */}
        <div
          className="
            relative
            bg-white
            rounded-2xl
            px-6 sm:px-10
            py-12 sm:py-16
            text-center
          overflow-hidden
            shadow-[0_0_60px_12px_rgba(0,0,0,0.18)]
          "
        >
          {/* Particles layer */}
          <div className="absolute inset-0 z-0 pointer-events-none">
            <Particles
              particleColors={["#3f66b9", "#93c5fd"]}
              particleCount={200}
              particleSpread={8}
              speed={0.50}
              particleBaseSize={90}
              moveParticlesOnHover={true}
              alphaParticles={true}
              disableRotation={true}
            />
          </div>

          {/* CTA Content */}
          <div className="relative z-10">
            <h2 className="text-3xl sm:text-4xl font-semibold text-neutral-900 header-font">
              Start building timetables the smarter way.
            </h2>

            <p className="mt-4 text-neutral-600 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
              Generate conflict-free academic schedules in minutes.
              Designed for colleges, departments, and institutions.
            </p>

            <div className="mt-8 flex justify-center">
              <button
                className="
                  bg-[#3f66b9]
                  text-white
                  px-8 py-3
                  rounded-xl
                  font-medium
                  shadow-md
                  transition
                  hover:-translate-y-[2px]
                  hover:shadow-lg
                "
              >
                Get Started →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
