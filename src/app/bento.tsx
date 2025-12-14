import React from 'react'
import { Calendar,CheckCircle,Layers,Zap,Rows, ArrowRight, Star} from 'lucide-react';


const Bento = () => {
  return (
    <div className="w-full px-4 flex justify-center -mt-14
">
      <div className="mt-10 flex flex-col lg:flex-row gap-0 justify-center items-start text-center">

        <div className="flex flex-col gap-4 p-4 items-center">
          <div className="rounded-xl p-6 bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-neutral-200 w-full max-w-[300px] h-[300px] flex flex-col justify-between">
  
  {/* Icon + Heading */}
  <div>
    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-200 to-orange-300 flex items-center justify-center mb-4">
      {/* Icon */}
      <Calendar className="w-6 h-6 text-orange-700" />

    </div>

    <h3 className="text-lg font-semibold text-neutral-900">
      Auto Timetable Generator
    </h3>
    <p className="text-sm text-neutral-600 leading-tight mt-1">
      Create complete schedules instantly using our custom-built algorithm designed for institutions.
    </p>
  </div>

  {/* Micro UI Mock */}
  <div className="w-full h-24 bg-neutral-100 rounded-lg flex items-center justify-center flex-col gap-1 text-[10px] text-center ">

<p className='text-neutral-500 text-[8px]'>Dept: Computer Science B-1</p>
    <div className="grid grid-cols-4 gap-1 w-11/16 text-neutral-600">
  <div className="h-4 cursor-pointer bg-red-300 rounded flex items-center justify-center text-[9px] leading-none hover:-translate-y-[2px] transition-all duration-300">Mon</div>
  <div className="h-4 cursor-pointer bg-blue-300 rounded flex items-center justify-center text-[9px] leading-none hover:-translate-y-[2px] transition-all duration-300">Chem</div>
  <div className="h-4 cursor-pointer bg-green-300 rounded flex items-center justify-center text-[9px] leading-none hover:-translate-y-[2px] transition-all duration-300">Free</div>
  <div className="h-4 cursor-pointer bg-yellow-300 rounded flex items-center justify-center text-[9px] leading-none hover:-translate-y-[2px] transition-all duration-300">Eng</div>
</div>

    <div className="grid grid-cols-4 gap-1 w-11/16 h-2 text-neutral-600 ">
      <div className="h-4 cursor-pointer bg-red-300 rounded flex items-center justify-center text-[9px] leading-none hover:-translate-y-[2px] transition-all duration-300">Tue</div>
  <div className="h-4 cursor-pointer bg-blue-300 rounded flex items-center justify-center text-[9px] leading-none hover:-translate-y-[2px] transition-all duration-300">Phy</div>
  <div className="h-4 cursor-pointer bg-green-300 rounded flex items-center justify-center text-[9px] leading-none hover:-translate-y-[2px] transition-all duration-300">Sports</div>
  <div className="h-4 cursor-pointer bg-yellow-300 rounded flex items-center justify-center text-[9px] leading-none hover:-translate-y-[2px] transition-all duration-300">Lab</div>
</div>
    <div className="grid grid-cols-4 gap-1 w-11/16 h-2 text-neutral-600 py-2 ">
      <div className="h-4 cursor-pointer bg-red-300 rounded flex items-center justify-center text-[9px] leading-none hover:-translate-y-[2px] transition-all duration-300">Wed</div>
  <div className="h-4 cursor-pointer bg-blue-300 rounded flex items-center justify-center text-[9px] leading-none hover:-translate-y-[2px] transition-all duration-300">Lab</div>
  <div className="h-4 cursor-pointer bg-green-300 rounded flex items-center justify-center text-[9px] leading-none hover:-translate-y-[2px] transition-all duration-300">Eco</div>
  <div className="h-4 cursor-pointer bg-yellow-300 rounded flex items-center justify-center text-[9px] leading-none hover:-translate-y-[2px] transition-all duration-300">Free</div>
</div>
  </div>
</div>


          <div className="rounded-xl p-6 bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-neutral-200 w-full max-w-[300px] h-[300px] flex flex-col justify-between">

  {/* Icon + Heading */}
  <div>
    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-200 to-green-300 flex items-center justify-center mb-4">
     <CheckCircle className='w-6 h-6 text-green-700'/>
    </div>

    <h3 className="text-lg font-semibold text-neutral-900">
      No Class Clashes
    </h3>
    <p className="text-sm text-neutral-600 leading-tight mt-1">
      Automatically detect teacher, room, and slot conflicts before they ever happen.
    </p>
  </div>

  {/* Micro-visual */}
  <div className="w-full h-20 flex gap-2 items-center justify-center">
    <div><div className="w-10 h-3 rounded-t-md rounded-r-md bg-red-300 hover:animate-pulse"></div>
    <div className="w-8 h-3 rounded-b-md rounded-r-md bg-red-400 hover:animate-pulse"></div>
    <p>Clash</p></div>
    
    <ArrowRight className='w-8 h-6 text-neutral-500 mb-5'/>
    <div>
    <div className="w-10 h-6 rounded bg-green-300 hover:animate-pulse"></div>
    <p>Fixed</p>
    </div>
  </div>
</div>

        </div>

<div className="flex flex-col gap-4 p-4 relative group items-center">
  <div className="rounded-xl p-6 bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-neutral-200 w-full max-w-[300px] h-[615px] flex flex-col">

    {/* Icon + Heading */}
    <div className="w-full">
      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-200 to-purple-300 flex items-center justify-center mb-4">
        <Layers className='h-6 w-6 text-purple-700'/>
      </div>

      <h3 className="text-lg font-semibold text-neutral-900">
        Smart Department Scheduling
      </h3>

      <p className="text-sm text-neutral-600 leading-tight mt-1">
        Manage branches, semesters, labs, electives, and special requirements in one unified dashboard.
      </p>
    </div>

    {/* ⭐ HOVER GROUP WRAPPER (this is the fix!) ⭐ */}
    <div className="relative  group">

      {/* CARD 1 — ENTER DETAILS */}
      <div className="absolute mt-10 inset-0 w-full h-70 bg-neutral-100 rounded-lg p-3 flex flex-col justify-between
        transition-all duration-500
        opacity-100 translate-x-0
        group-hover:opacity-0 group-hover:-translate-x-6  mt-8 md:mt-10 lg:mt-30">

        <h1 className='text-neutral-400'>Enter details</h1>

        <div className='gap-2 flex flex-col'>
          <div className='h-4 w-full border-1 border-neutral-400 rounded-sm px-2'>
            <p className='text-[10px] text-neutral-400 text-left'>Enter Days</p>
          </div>
          <div className='h-4 w-full border-1 border-neutral-400 rounded-sm px-2'>
            <p className='text-[10px] text-neutral-400 text-left'>Enter No of Classes</p>
          </div>
          <div className='h-4 w-full border-1 border-neutral-400 rounded-sm px-2'>
            <p className='text-[10px] text-neutral-400 text-left'>Enter No of Labs</p>
          </div>
          <div className='h-4 w-full border-1 border-neutral-400 rounded-sm px-2'>
            <p className='text-[10px] text-neutral-400 text-left'>Enter No of Rooms</p>
          </div>
          <div className='h-4 w-full border-1 border-neutral-400 rounded-sm px-2'>
            <p className='text-[10px] text-neutral-400 text-left'>Enter No of Subjects</p>
          </div>
          <div className='h-4 w-full border-1 border-neutral-400 rounded-sm px-2'>
            <p className='text-[10px] text-neutral-400 text-left'>Enter No of Teachers</p>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-1">
          <div className="h-3 bg-blue-300 rounded"></div>
          <div className="h-3 bg-green-300 rounded"></div>
          <div className="h-3 bg-yellow-300 rounded"></div>
          <div className="h-3 bg-red-300 rounded"></div>
        </div>
      </div>

      {/* CARD 2 — GENERATED TIMETABLE */}
      <div className="absolute inset-0  w-full h-72 bg-neutral-100 rounded-lg p-3 flex flex-col justify-between 
        transition-all duration-500 
        opacity-0 translate-x-6 
        group-hover:opacity-100 group-hover:translate-x-0 mt-8 md:mt-10 lg:mt-30">

        <h1 className='text-neutral-400'>Generated Timetable</h1>
        <h5 className='text-neutral-400 -mt-2 text-[14px] text-shadow-stone-400 font-bold'>SASH B-2</h5>

        <div className='gap-1 grid grid-cols-4'>
          <div className='h-6 w-full border-1 border-neutral-400 rounded-sm bg-[linear-gradient(20deg,#a8c3ff_50%,#ffb8d7_50%)]'></div>
          <div className='h-6 w-full border-1 bg-pink-200 border-neutral-400 rounded-sm px-1'><p className='text-[9px]  text-neutral-500 '>9-10</p></div>
          <div className='h-6 w-full border-1 border-neutral-400 rounded-sm px-1 bg-pink-200'><p className='text-[9px]  text-neutral-500 '>10-11</p></div>
          <div className='h-6 w-full border-1 border-neutral-400 rounded-sm px-1 bg-pink-200'><p className='text-[9px]  text-neutral-500 '>11-12</p></div>

          <div className='h-6 w-full border-1 border-neutral-400 rounded-sm px-1 bg-blue-200'><p className='text-[9px]  text-neutral-500 '>Mon</p></div>
          <div className='h-6 w-full border-1 border-neutral-400 rounded-sm px-1 bg-green-200'><p className='text-[9px]  text-neutral-500 '>Maths</p></div>
          <div className='h-6 w-full border-1 border-neutral-400 rounded-sm px-1'><p className='text-[9px]  text-neutral-500 '>Lab</p></div>
          <div className='h-6 w-full border-1 border-neutral-400 rounded-sm px-2'><p className='text-[9px]  text-neutral-500 '>Lab</p></div>

          <div className='h-6 w-full border-1 border-neutral-400 rounded-sm px-2 bg-blue-200'><p className='text-[9px]  text-neutral-500 '>Tues</p></div>
          <div className='h-6 w-full border-1 border-neutral-400 rounded-sm px-2'><p className='text-[9px]  text-neutral-500 '>Phy</p></div>
          <div className='h-6 w-full border-1 border-neutral-400 rounded-sm px-2 bg-amber-200'><p className='text-[9px]  text-neutral-500 '>Games</p></div>
          <div className='h-6 w-full border-1 border-neutral-400 rounded-sm px-2'><p className='text-[9px]  text-neutral-500 '>Eng</p></div>

          <div className='h-6 w-full border-1 border-neutral-400 rounded-sm px-2 bg-blue-200'><p className='text-[9px]  text-neutral-500 '>Wed</p></div>
          <div className='h-6 w-full border-1 border-neutral-400 rounded-sm px-2'><p className='text-[9px]  text-neutral-500 '>Chem</p></div>
          <div className='h-6 w-full border-1 border-neutral-400 rounded-sm px-2 bg-green-200'><p className='text-[9px]  text-neutral-500 '>Lab</p></div>
          <div className='h-6 w-full border-1 border-neutral-400 rounded-sm px-2 bg-green-200'><p className='text-[9px]  text-neutral-500 '>Lab</p></div>

          <div className='h-6 w-full border-1 border-neutral-400 rounded-sm px-2 bg-blue-200'><p className='text-[9px]  text-neutral-500 '>Thu</p></div>
          <div className='h-6 w-full border-1 border-neutral-400 rounded-sm px-2 bg-amber-200'><p className='text-[9px]  text-neutral-500 '>Eng</p></div>
          <div className='h-6 w-full border-1 border-neutral-400 rounded-sm px-2'><p className='text-[9px]  text-neutral-500 '>Maths</p></div>
          <div className='h-6 w-full border-1 border-neutral-400 rounded-sm px-2'><p className='text-[9px]  text-neutral-500 '>Phy</p></div>

          <div className='h-6 w-full border-1 border-neutral-400 rounded-sm px-2 bg-blue-200'><p className='text-[9px]  text-neutral-500 '>Fri</p></div>
          <div className='h-6 w-full border-1 border-neutral-400 rounded-sm px-2'><p className='text-[9px]  text-neutral-500 '>Maths</p></div>
          <div className='h-6 w-full border-1 border-neutral-400 rounded-sm px-2 bg-green-200'><p className='text-[9px]  text-neutral-500 '>Phy</p></div>
          <div className='h-6 w-full border-1 border-neutral-400 rounded-sm px-2 bg-amber-200'><p className='text-[9px]  text-neutral-500 '>Chem</p></div>
        </div>

        <div className="grid grid-cols-4 gap-1">
          <div className="h-3 bg-blue-300 rounded"></div>
          <div className="h-3 bg-green-300 rounded"></div>
          <div className="h-3 bg-yellow-300 rounded"></div>
          <div className="h-3 bg-red-300 rounded"></div>
        </div>

      </div>
    </div>
  </div>
</div>


        
        <div className="flex flex-col gap-4 p-4 items-center">
          <div className="rounded-xl p-6 bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-neutral-200 w-full max-w-[300px] h-[300px] flex flex-col justify-between">

  {/* Icon */}
  <div>
    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-sky-200 to-sky-300 flex items-center justify-center mb-4">
      <Zap className='w-6 h-6 text-blue-700'/>
    </div>

    <h3 className="text-lg font-semibold text-neutral-900">
      Quick Generation
    </h3>
    <p className="text-sm text-neutral-600 leading-tight mt-1">
      Generate multiple complete timetable options in just seconds.
    </p>
  </div>

  {/* Micro visual */}
  <div className="w-full h-20 bg-neutral-100 rounded-lg flex flex-col items-center justify-center gap-3">

  {/* Progress Bar */}
  <div className="w-24 h-2 bg-neutral-200 rounded-full overflow-hidden">
    <div className="h-full bg-[linear-gradient(to_right,#3B82F6_80%,white_50%)]
rounded-full hover:animate-pulse"></div>
  </div>

  {/* 3 Generated Options */}
  <div className="flex items-center gap-2 ">
    {/* Option A */}
    <div className="w-8 h-6 bg-sky-200 rounded-md hover:-translate-y-[2px] transition-all duration-300"></div>

    {/* Option B (highlighted) */}
    <div className="w-8 h-6 bg-sky-300 rounded-md shadow-[0_0_0_2px_rgba(56,189,248,0.5)] hover:-translate-y-[2px] transition-all duration-300"></div>

    {/* Option C */}
    <div className="w-8 h-6 bg-sky-200 rounded-md hover:-translate-y-[2px] transition-all duration-300"></div>
  </div>
</div>

</div>

          <div className="rounded-xl p-6 bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-neutral-200 w-full max-w-[300px] h-[300px] flex flex-col justify-between">

  {/* Icon */}
  <div>
    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-200 to-indigo-300 flex items-center justify-center mb-4">
      <Rows className='w-6 h-6 text-indigo-700'/>
    </div>

    <h3 className="text-lg font-semibold text-neutral-900">
      Multiple Timetables
    </h3>
    <p className="text-sm text-neutral-600 leading-tight mt-1">
      Generate several optimized timetable variations and pick the most efficient one for your institute.
    </p>
  </div>

  {/* Micro visual */}
  <div className="w-full h-20 bg-neutral-100 rounded-lg flex items-center justify-center gap-3">

  {/* Card A */}
  <div className="w-10 h-12 bg-indigo-100 rounded-md flex flex-col gap-1 p-1 hover:-translate-y-[2px] transition-all duration-300
">
    <div className="h-2 bg-indigo-300 rounded"></div>
    <div className="h-2 bg-indigo-200 rounded"></div>
    <div className="h-2 bg-indigo-300 rounded"></div>
  </div>

  {/* Card B (highlighted) */}
  <div className="w-10 h-12 bg-indigo-200 rounded-md shadow-[0_0_0_2px_rgba(99,102,241,0.5)] flex flex-col gap-1 p-1 hover:-translate-y-[2px] transition-all duration-300 
"><Star className="w-3 h-3 text-indigo-600" />

    <div className="h-2 bg-indigo-400 rounded"></div>
    <div className="h-2 bg-indigo-300 rounded"></div>
    <div className="h-2 bg-indigo-400 rounded"></div>
  </div>

  {/* Card C */}
  <div className="w-10 h-12 bg-indigo-100 rounded-md flex flex-col gap-1 p-1 hover:-translate-y-[2px] transition-all duration-300 

">
    <div className="h-2 bg-indigo-300 rounded"></div>
    <div className="h-2 bg-indigo-200 rounded"></div>
    <div className="h-2 bg-indigo-300 rounded"></div>
  </div>

</div>

</div>

        </div>

      </div>
    </div>
  )
}

export default Bento;
