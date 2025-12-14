import React from 'react'

const Header = () => {
  return (
    <div className="flex justify-center text-center flex-col relative overflow-hidden w-full items-center pb-32">

      {/* Glow blob */}
      <div
        className="
          absolute 
          -top-40 
          left-1/2 
          -translate-x-1/2
          w-[700px] 
          h-[700px]
          rounded-full
         bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.35),rgba(196,181,253,0.25),transparent_70%)]



          blur-3xl
          opacity-90
          pointer-events-none
          z-0
        "
      />

      {/* Content */}
      <div className="relative z-20 flex flex-col items-center mt-20">

        <button className="border border-gray-200 hover:bg-gray-200 transition duration-200 cursor-pointer bg-neutral-100 text-neutral-600 rounded-full px-2 py-1">
          What if timetable creation was effortless?
        </button>

        <h1 className="mt-5 text-5xl text-center header-font">
          Endless Scrolling Stops Here.
        </h1>

        <h1 className="text-5xl text-center header-font font-semibold mb-4">
          Meet Schedula.
        </h1>

        <div className="text-xl text-neutral-500 mt-2 text-center">
          <p>Your academic timetable, finally simplified.</p>
          <p>One click to build it, one place to manage it.</p>
        </div>

        <div className="flex justify-center items-center gap-4 mt-10 h-20">
          <button className="cursor-pointer bg-[#3f66b9] text-white px-4 py-2 rounded-lg shadow-lg">
            Get Started
          </button>
          <button className="cursor-pointer text-black px-4 py-2 rounded-lg shadow-md">
            Explore Features →
          </button>
        </div>
      </div>

      {/* Gradient bridge */}
      <div
        className="
          absolute 
          bottom-0 
          left-0 
          w-full 
          h-32
          bg-gradient-to-b 
          from-transparent 
          via-white/70 
          to-white
          pointer-events-none
          z-10
        "
      />

    </div>
  )
}

export default Header
