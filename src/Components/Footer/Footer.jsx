import React from "react";
import { IoIosArrowForward } from "react-icons/io";

const footer = () => {
  return (
    <footer className="bg-zinc-100 py-20">
      <div className=" flex flex-wrap gap-y-12 max-w-[1400px] mx-auto px-10">
        <div className="flex-1 basis-[300px]">
          <a href="#" className="text-3xl font-bold">
            Gr<span className="text-orange-500 uppercase">o</span>cify
          </a>
          <p className="text-zinc-600 pt-6 max-w-[350px]">
            Bread For a High Content of benefical Substances. Our Products are
            All fresh and Healthy.
          </p>

          <p className="text-zinc-800 mt-6">2025 &copy; All Right Reserved</p>
        </div>
         <ul className="flex-1">
        <li>
          <h5 className="text-zinc-800 text-2xl font-bold">Company</h5>
        </li>
        <li className="mt-6">
          <a href="#" className="'text-zinc-800 hover:text-orange-500 ">
            About
          </a>
        </li>
        <li className="mt-6">
          <a href="#" className="'text-zinc-800 hover:text-orange-500 ">
            FAQ
          </a>
        </li>
      </ul>

      <ul className="flex-1 ">
        <li>
          <h5 className="text-zinc-800 text-2xl font-bold">Support</h5>
        </li>
        <li className="mt-6">
          <a href="#" className="'text-zinc-800 hover:text-orange-500 ">
            Support Center
          </a>
        </li>
        <li className="mt-6">
          <a href="#" className="'text-zinc-800 hover:text-orange-500 ">
            Feedback
          </a>
        </li>
        <li className="mt-6">
          <a href="#" className="'text-zinc-800 hover:text-orange-500 ">
            Contact Us
          </a>
        </li>
      </ul>
      
        <div className="flex-1">
            <h5 className="text-zinc-800 text-2xl font-bold">Stay Conncted</h5>
            <p className="mt-6 text-zinc-600">Question or feedback ?<br/>
                we'd Love hear From You.

            </p>
            <div className="flex bg-white  p-1 rounded-lg mt-6 ">
                <input type="email" name ="email" id="emial" autoComplete="off"  placeholder="Email Address" className="h-[5vh] pl-4 flex-1 focus:outline-none"/>
                <button className="bg-gradient-to-b from-orange-400 to-orange-500 rounded-lg text-white text-3xl hover:to-orange-600 cursor-pointer">
                    <IoIosArrowForward />
                </button>
            </div>
        </div>

      </div>
     
    </footer>
  );
};

export default footer;
