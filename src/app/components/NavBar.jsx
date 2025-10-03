"use client";
import { MapPin } from "lucide-react";
import React, { useState } from "react";
import { useScrollContext } from "../context/ScrollContext";

const navItems = [
  { name: "Home", id: "home-page" },
  { name: "About us", id: "about" },
  { name: "Portfolio", id: "portfolio" },
  { name: "Our Team", id: "team" },
  { name: "Blogs", id: "blogs" },
  { name: "Contact Us", id: "contact" },
];

const NavBar = () => {
  const { isScrolled, active } = useScrollContext();
  const navBgClass = isScrolled
    ? "bg-white/90 backdrop-blur-sm shadow-xl"
    : "bg-white/10 backdrop-blur-md shadow-lg";
  const textClass = isScrolled ? "text-gray-800" : "text-[#D9D9D9]";
  const hoverBgClass = isScrolled ? "hover:bg-pink-300" : "hover:bg-black/40";
  const mapPinIconClass = isScrolled
    ? "bg-white/90 shadow-xl"
    : "bg-white/10 shadow-lg";
  const mapPinIconColor = isScrolled ? "text-gray-800" : "text-[#D9D9D9]";
  const activeClass = isScrolled
    ? "bg-pink-500 text-white shadow-md"
    : "bg-black/60 text-white";

  return (
    <div className="flex items-center gap-4 justify-end px-4 fixed right-0 z-[1000]">
      <div className="mt-4 flex items-center gap-4">
        <nav
          className={`${navBgClass} backdrop-blur-md p-2 rounded-full transition-colors duration-300 ease-in-out`}
        >
          <ul className={`${textClass} flex gap-8 items-center`}>
            {navItems.map((item) => (
              <li
                key={item.id}
                className={
                  `cursor-pointer transition-all ease-in-out duration-300 px-3 rounded-full py-1 
                  ${active === item.id ? activeClass : hoverBgClass}` 
                }
              >
                {item.name}
              </li>
            ))}
          </ul>
        </nav>
        <div
          className={`${mapPinIconClass} backdrop-blur-md p-4 rounded-full transition-colors duration-300 ease-in-out`}
        >
          <MapPin
            className={`size-4 ${mapPinIconColor} transition-colors duration-300 ease-in-out`}
          />
        </div>
      </div>
    </div>
  );
};

export default NavBar;
