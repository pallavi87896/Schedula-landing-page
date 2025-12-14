import React from 'react'
import school1 from "../assets/school1.png";
import school2 from "../assets/school2.png";
import school3 from "../assets/school3.png";
import school4 from "../assets/school4.png";
import school5 from "../assets/school5.png";
import school6 from "../assets/school6.png";
import school7 from "../assets/school7.png";

const Scroller = () => {
  return (
    <div>
      <div className="w-full py-8 overflow-hidden">
        <h2 className="text-center text-black-800 text-md mt-10">Trusted by Schools and Institutions</h2>
  <h3 className="text-center text-neutral-600 text-sm mb-6 mt-2">
    Helping institutions streamline scheduling across India
  </h3>
  <h3></h3>

  <div className="relative w-full overflow-hidden">
    <div className="flex gap-12 animate-auto-slide">
  <img src={school1} className="h-20 opacity-100" />
  <img src={school2} className="h-20 opacity-100" />
  <img src={school3} className="h-20 opacity-100" />
  <img src={school4} className="h-20 opacity-100" />
  <img src={school5} className="h-20 opacity-100" />
  <img src={school6} className="h-20 opacity-100" />
  <img src={school7} className="h-20 opacity-100" />
{/*logo dupliction*/}
  <img src={school1} className="h-20 opacity-100" />
  <img src={school2} className="h-20 opacity-100" />
  <img src={school3} className="h-20 opacity-100" />
  <img src={school4} className="h-20 opacity-100" />
  <img src={school5} className="h-20 opacity-100" />
  <img src={school6} className="h-20 opacity-100" />
  <img src={school7} className="h-20 opacity-100" />

  <img src={school1} className="h-20 opacity-100" />
  <img src={school2} className="h-20 opacity-100" />
  <img src={school3} className="h-20 opacity-100" />
  <img src={school4} className="h-20 opacity-100" />
  <img src={school5} className="h-20 opacity-100" />
  <img src={school6} className="h-20 opacity-100" />
  <img src={school7} className="h-20 opacity-100" />
</div>
  </div>
</div>

    </div>
  )
}

export default Scroller;        
