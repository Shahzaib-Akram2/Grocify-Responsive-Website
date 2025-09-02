import React, { useEffect, useState } from "react";
import { IoHeartSharp } from "react-icons/io5";
import { HiShoppingBag } from "react-icons/hi2";
import { IoIosSearch } from "react-icons/io";
import { TbMenu2 } from "react-icons/tb";
import { TbMenu3 } from "react-icons/tb";
import { Link } from "react-router-dom";

const Navber = () => {

  const [showMenu,setShowMenu] = useState(false);
  const [isScrolled,SetIsScrolled ] = useState(false);
 
  const toggleMenu =() =>{

    setShowMenu(!showMenu);
   

  }
  useEffect(()=>{

    const handleScroll = ()=>{

      SetIsScrolled(window.scrollY > 10 )

      window.addEventListener('Scroll',handleScroll)
      return ()=>window.removeEventListener('Scroll',handleScroll)
    }

  },[])
  return (
    <header className={`bg-white fixed top-0 right-0 left-0 z-50 ${isScrolled ?  'drop-shadow-[0_4px_25px_rgba(0,0,0,0.08)]' : ''}` }>
      <nav className="max-w-[1400px] mx-auto px-10 md:h-[14vh] h-[12vh] flex justify-between items-center">
        <Link to="/" className="text-3xl font-bold">
          Gr<span className="text-orange-500 uppercase">o</span>cify
        </Link>
        {/* Desktop menu */}
        <ul className="md:flex items-center gap-x-15 hidden">
          <li>
            <a
              href=""
              className="font-semi-bold tracking-wider text-orange-500"
            >
              Home
            </a>
          </li>
          <li>
            <a
              href=""
              className="font-semi-bold tracking-wider text-black  hover:text-orange-500"
            >
              About Us
            </a>
          </li>
          <li>
            <a
              href=""
              className="font-semi-bold tracking-wider text-black hover:text-orange-500"
            >
              Process
            </a>
          </li>
          <li>
            <a
              href=""
              className="font-semi-bold tracking-wider text-black hover:text-orange-500"
            >
              Contact us
            </a>
          </li>
        </ul>
        {/* Nav Action */}
        <div className="flex items-center gap-5 ">
          <div className="md:flex p-1 border-2 border-orange-500 rounded-full hidden">
            <input
              type="text"
              name="text"
              id="text"
              placeholder="Searh.."
              autoComplete="off"
              className="flex-1 h-[5vh] px-3 focus:outline-none"
            />
            <button className="bg-orange-400  text-white w-10 h-10 flex justify-center items-center rounded-full  text-xl">
              <IoIosSearch />
            </button>
          </div>
          <a href="#" className="text-zinc-800 text-2xl">
            <IoHeartSharp />
          </a>
          <a href="#" className="text-zinc-800 text-2xl">
            <HiShoppingBag />
          </a>
          <a href="#" className="text-zinc-800 text-3xl md:hidden "onClick={toggleMenu}>
            {showMenu ? <TbMenu3 />  : <TbMenu2 />}
          </a>
        </div>
        {/* Mobile Menu */}
        <ul className={`flex flex-col gap-y-12 bg-orange-400/10 backdrop-blur-xl rounded-xl shadow-xl p-10 items-center gap-x-15 md:hidden absolute top-30 -left-full transform -translate-x-1/2 transition-all duration-500  ${showMenu ? 'left-1/2': ""}`}>
          <li>
            <a
              href=""
              className="font-semi-bold tracking-wider text-orange-500"
            >
              Home
            </a>
          </li>
          <li>
            <a
              href=""
              className="font-semi-bold tracking-wider text-black hover:text-orange-500"
            >
              About Us
            </a>
          </li>
          <li>
            <a
              href=""
              className="font-semi-bold tracking-wider  text-black  hover:text-orange-500"
            >
              Process
            </a>
          </li>
          <li>
            <a
              href=""
              className="font-semi-bold tracking-wider text-black hover:text-orange-500"
            >
              Contact us
            </a>
          </li>
          <li className="flex p-1 border-2 border-orange-500 rounded-full md:hidden">
            <input
              type="text"
              name="text"
              id="text"
              placeholder="Searh.."
              autoComplete="off"
              className="flex-1 h-[5vh] px-3 focus:outline-none"
            />
            <button className="bg-orange-400  text-white w-10 h-10 flex justify-center items-center rounded-full  text-xl">
              <IoIosSearch />
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Navber;
