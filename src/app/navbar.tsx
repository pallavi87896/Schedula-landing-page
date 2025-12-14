import { IconMenu2 } from '@tabler/icons-react';
import React from 'react'
import { Link } from "react-router-dom";
import { useState } from 'react';
import logo2 from "../assets/logo2.png"


const Navbar = () => {
    const  [open,setOpen]=useState(false);
    const links=[{
        name:"Student",to:"/student"
    },{
        name:"Schedule",to:"/schedule"
        
    },{
        name:"About",to:"/about"
    },{
        name:"Contact",to:"/contact"
    }]
  return (
    <div className='flex justify-between bg-white items-center  max-w-4xl mx-auto px-2 mt-4 rounded-4xl  shadow-aceternity'>
      <img src={logo2}
      alt="logo"
      width={60}
      height={60}
      className=" rounded-full"/>
      <div className='hidden md:flex items-center gap-4 text-base text-neutral-500 mr-10 text-'>{
        links.map((link,idx)=>(
            <Link className="hover:text-neutral-800" to={link.to} key={idx}>{link.name}</Link>
        ))}</div>
        <button className='md:hidden' onClick={()=>setOpen(!open)}><IconMenu2/></button>
        {open && (
            <div className='absolute inset-x-0 bg-white rounded-md shadow-aceternity top-20 max-w-[95%] mx-auto'>
                <div className='flex flex-col items-center gap-4 text-sm text-neutral-500 p-4'>
                    {
        links.map((link,idx)=>(
            <Link className="hover:text-neutral-800" to={link.to} key={idx}>{link.name}</Link>
        ))}
                    </div>
                    </div>
                    
        )}
    </div>
    
  );
}
export default Navbar;
