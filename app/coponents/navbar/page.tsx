import React from "react";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full h-[60px] px-25 text-sm bg-[#0B0121] text-white py-3 flex items-center justify-between z-50">
      <div className="font-bold text-lg">
        <img src="/Logo.svg" alt="MonSite" />
      </div>
      <ul className="flex items-center gap-6">
        <li>
          <a href="#" className="hover:text-gray-300">
            Accueil
          </a>
        </li>
        <li>
          <a href="#" className="hover:text-gray-300">
            À propos
          </a>
        </li>
        <li>
          <a href="#" className="hover:text-gray-300">
            Contact
          </a>
        </li>
        <li className="flex items-center gap-4">
          <button className=" flex py-1 px-4 items-center justify-center border-1 rounded-full hover:bg-[#ECECEC] hover:text-[#0b0121] transition-all duration-300 ">
            Download the app
          </button>
          <button className=" flex py-1 px-4 items-center justify-center border-1 rounded-full hover:bg-[#ECECEC] hover:text-[#0b0121] transition-all duration-300">
            Talk to an expert
          </button>
        </li>
      </ul>
    </nav>
  );
}
