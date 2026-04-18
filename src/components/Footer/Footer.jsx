import React from "react";
import { MdDoubleArrow } from "react-icons/md";

const Footer = () => {
  return (
    <footer className="bg-zinc-200 py-20">
      <div className="flex flex-wrap gap-y-12 max-w-[1400px] mx-auto px-10">
        <div className="flex-1 basis-[300px]">
          <a href="" className="text-3xl font-semibold">
            Gr<span className="text-orange-500 uppercase">O</span>cify
          </a>

          <p className="text-zinc-600 mt-6 max-w-[350px]">
            Elevating everyday food with natural purity, freshness, and
            uncompromised quality.
          </p>

          <p className="text-zinc-800 mt-6">+91 97988 96452<br />grocify@gmail.com<br />Bengaluru, India.</p>
          <p className="text-zinc-800 mt-6">2026 &copy; All Rights Reserved</p>
        </div>

        <ul className="flex-1">
          <li>
            <h5 className="text-zinc-800 text-2xl font-bold">Company</h5>
          </li>
          <li className="mt-6">
            <a href="#" className="text-zinc-800 hover:text-orange-500">
              About
            </a>
          </li>
          <li className="mt-6">
            <a href="#" className="text-zinc-800 hover:text-orange-500">
              FAQ's
            </a>
          </li>
        </ul>

        <ul className="flex-1">
          <li>
            <h5 className="text-zinc-800 text-2xl font-bold">Support</h5>
          </li>
          <li className="mt-6">
            <a href="#" className="text-zinc-800 hover:text-orange-500">
              Support Center
            </a>
          </li>
          <li className="mt-6">
            <a href="#" className="text-zinc-800 hover:text-orange-500">
              Feedback
            </a>
          </li>
          <li className="mt-6">
            <a href="#" className="text-zinc-800 hover:text-orange-500">
              Contact Us
            </a>
          </li>
        </ul>

        <div className="flex-1">
          <h5 className="text-zinc-800 text-2xl font-bold">Stay Connected</h5>

          <p className="mt-6 text-zinc-600">
            Questions or Feedback? <br />
            We'd love to here from you.
          </p>

          <div className="bg-white p-1 rounded-lg mt-6 flex items-center">
            <input
              type="email"
              placeholder="Email Address"
              name="email"
              id="email"
              autoComplete="off"
              className="h-[5vh] text-center flex-1 p-2 focus:outline-none"
            />

            <button className="bg-gradient-to-b from-orange-400 to-orange-500 p-2 rounded-lg text-white text-2xl hover:to-orange-600 cursor-pointer">
              <MdDoubleArrow />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
