"use client";
import React from "react";

export default function Navbar() {
  return (
    <div className="w-full h-[80px] px-10 flex items-center justify-between">
      {/* ---------- Logo ---------- */}
      <div className="flex items-center">
        <img
          src="maxtv.svg"
          alt="logo Max TV"
          className="w-[101px] h-[27px]"
        />
          </div>

      {/* ---------- Links ---------- */}
      <div className="hidden md:flex space-x-8 text-gray-400">
        <a href="#" className="hover:text-black">Inicio</a>
        <a href="#" className="hover:text-black">precios</a>
        <a href="#" className="hover:text-black">Blog</a>
        <a href="#" className="hover:text-black">revendedor</a>
        <a href="#" className="hover:text-black">Productos</a>
      </div>

      {/* ---------- Button ---------- */}
      <div>
        <button className="flex items-center space-x-2 bg-black text-white px-5 py-2 rounded-full">
          <span className="w-2 h-2 bg-green-500 rounded-full"></span>
          <span>Empezar ahora</span>
          <span className="w-6 h-6 flex items-center justify-center rounded-full bg-white text-black">
            ↗
          </span>
        </button>
      </div>
    </div>
  );
}
