import React, { useState } from "react";
import { FaLaravel, FaWordpress, FaReact, FaAngular } from "react-icons/fa";
import { SiTypescript, SiNuxtdotjs } from "react-icons/si";
import { RiTailwindCssFill, RiNextjsFill } from "react-icons/ri";
import { GiKiwiFruit } from "react-icons/gi";
import { IoLogoJavascript, IoLogoVue } from "react-icons/io5";

function SelectionGrid() {
  const [interests, setInterests] = useState({});

  const toggleInterest = (id) => {
    setInterests((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // Data with icons and colors
  const selectionbuntton = [
    { id: 1, name: "laravel", icon: FaLaravel, color: "#FF2D20" },
    { id: 2, name: "typescript", icon: SiTypescript, color: "#3178C6" },
    { id: 3, name: "wordpress", icon: FaWordpress, color: "#21759B" },
    { id: 4, name: "kiwi", icon: GiKiwiFruit, color: "#76C043" },
    { id: 5, name: "tailwind", icon: RiTailwindCssFill, color: "#38B2AC" },
    { id: 6, name: "nuxt", icon: SiNuxtdotjs, color: "#00DC82" },
    { id: 7, name: "react", icon: FaReact, color: "#61DAFB" },
    { id: 8, name: "javascript", icon: IoLogoJavascript, color: "#F7DF1E" },
    { id: 9, name: "angular", icon: FaAngular, color: "#DD0031" },
    { id: 10, name: "nextjs", icon: RiNextjsFill, color: "#000000" },
    { id: 11, name: "vue", icon: IoLogoVue, color: "#41B883" },
  ];

  return (
    <div className="min-h-screen w-full flex flex-col items-center bg-gradient-to-r from-gray-900 to-gray-800 p-8 gap-12">
      {/* Heading */}
      <div className="flex flex-col items-center gap-4">
        <h1 className="text-center text-white text-3xl font-bold md:text-[54px] md:leading-tight">
          Have your say! What{" "}
          <span className="text-blue-600">Certifications</span> do you want?
        </h1>
        <p className="max-w-lg text-center text-sm font-light md:text-lg text-white">
          Let us know which ones you’d like to receive validation for your
          skills by voting in the poll:
        </p>
      </div>

      {/* Buttons */}
      <div className="w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full">
          {selectionbuntton.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => toggleInterest(item.id)}
                style={{
                  backgroundColor: interests[item.id] ? item.color : "#111217",
                }}
                className={`flex items-center justify-between rounded-xl px-6 py-4 transition w-full hover:opacity-90 ${
                  interests[item.id] ? "text-white" : "text-white"
                }`}
              >
                {/* Icon + name */}
                <div className="flex items-center gap-3">
                  {Icon && <Icon size={22} />}
                  <span className="font-semibold text-lg capitalize">
                    {item.name}
                  </span>
                </div>

                {/* Status */}
                <span className="text-sm">
                  {interests[item.id] ? "Interested ✅" : "I'm interested"}
                </span>
              </button>
            );
          })}

          {/* Custom input */}
          <div className="col-span-1 md:col-span-2 bg-[#111217] rounded-xl px-6 py-4">
            <input
              type="text"
              placeholder="Enter comma-separated names of languages, frameworks, etc..."
              className="w-full bg-transparent outline-none text-gray-300 placeholder-gray-500"
            />
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-center w-full">
        <p className="max-w-2xl text-center text-sm font-light text-emerald-50 md:text-lg">
          Log your votes and we will keep you updated with progress on securing
          your selected certification options.
        </p>
      </div>
    </div>
  );
}

export default SelectionGrid;
