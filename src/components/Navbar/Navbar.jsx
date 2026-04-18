import React, { useEffect, useState } from "react";
import { BsBalloonHeartFill } from "react-icons/bs";
import { FaShoppingCart, FaSearch } from "react-icons/fa";
import { TiThMenu } from "react-icons/ti";
import { RiMenu5Line } from "react-icons/ri";
import { Link } from "react-router-dom";



const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const toggleMenu = () => {
    setShowMenu(!showMenu);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`bg-white fixed top-0 right-0 left-0 z-50 ${isScrolled ? "drop-shadow-[0_4px_25px_rgba(0,0,0,.7)]" : ""}`}
    >
      <nav className="max-w-[1400px] mx-auto px-10 md:h-[14vh] h-[12vh] flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-3xl font-semibold">
          Gr<span className="text-orange-500 uppercase">O</span>cify
        </Link>

        {/* Desktop Menu */}
        <ul className="md:flex gap-10 hidden">
          <li>
            <a href="/" className="font-semibold text-orange-500">
              Home
            </a>
          </li>
          <li>
            <a href="" className="font-semibold hover:text-orange-500">
              About Us
            </a>
          </li>
          <li>
            <a href="" className="font-semibold hover:text-orange-500">
              Process
            </a>
          </li>
          <li>
            <a href="" className="font-semibold hover:text-orange-500">
              Contact
            </a>
          </li>
        </ul>

        {/* Nav Actions */}
        <div className="mr-6 flex items-center gap-x-5">
          {/* Search (Desktop only) */}
          <div className="md:flex p-1 border-2 border-orange-500 rounded-full hidden">
            <input
              type="text"
              placeholder="Search..."
              autoComplete="off"
              className="flex-1 h-[5vh] px-3 focus:outline-none"
            />
            <button className="bg-gradient-to-b from-orange-400 to-orange-500 text-white w-10 h-10 flex justify-center items-center rounded-full text-xl">
              <FaSearch />
            </button>
          </div>

          {/* Icons */}
          <a href="#" className="text-2xl text-zinc-800">
            <BsBalloonHeartFill />
          </a>

          <a href="#" className="text-2xl text-zinc-800">
            <FaShoppingCart />
          </a>

          {/* Hamburger Mobile Menu Icon */}
          <a
            href="#"
            className="text-2xl text-zinc-800 md:hidden"
            onClick={toggleMenu}
          >
            {showMenu ? <RiMenu5Line /> : <TiThMenu />}
          </a>
        </div>

        {/* Mobile Menu */}
        <ul
          className={`flex flex-col gap-y-12 bg-orange-500/15 backdrop-blur-xl rounded-xl shadow-lg p-10 md:hidden absolute top-24 -left-full -translate-x-1/2 rounded-xl text-white transition-all duration-500 ${showMenu ? "left-1/2" : ""}`}
        >
          <li>
            <a href="" className="text-orange-500 font-semibold">
              Home
            </a>
          </li>
          <li>
            <a href="" className="text-black font-semibold">
              About Us
            </a>
          </li>
          <li>
            <a href="" className="text-black font-semibold">
              Process
            </a>
          </li>
          <li>
            <a href="" className="text-black font-semibold">
              Contact
            </a>
          </li>

          {/* Mobile Search */}
          <div className="flex p-1 border-2 border-white rounded-full">
            <input
              type="text"
              placeholder="Search..."
              className="flex-1 h-[5vh] px-3 bg-transparent text-white placeholder-white focus:outline-none"
            />
            <button className="bg-white text-orange-500 w-10 h-10 flex justify-center items-center rounded-full text-xl">
              <FaSearch />
            </button>
          </div>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
