import React from "react";
import { certifications } from "./certificationsData";
import {
  IoLogoVue,
  IoLogoReact,
  IoLogoAngular,
  IoLogoJavascript,
} from "react-icons/io5";

function Available() {
  return (
    <section className="p-10 bg-gradient-to-r from-gray-900  to-gray-800 flex flex-col gap-10 font-['Inter']">
      {certifications.map((data, index) => (
        <div
          key={data.id}
          className=" flex h-full flex-col gap-10 rounded-2xl shadow-2xl bg-[#252529]  md:mt-5 md:p-5 xl:flex-row dark:bg-dark-gunmetal"
        >
          {/* Left Section */}
          <div
            className={`w-full md:w-1/3 flex rounded-lg  flex-col gap-6 p-10 justify-center items-center md:items-start lg:items-center text-center md:text-left ${
              index === 0
                ? "bg-[#56b98c]"
                : index === 2
                ? "bg-[#bf1f41]"
                : index === 1
                ? "bg-[#b0a12c]"
                : index === 3
                ? "bg-[#045d75]"
                : "bg-[#1A2530]"
            }`}
          >
            {/* Logo Box */}
            <div className="w-40 h-40 flex items-center justify-center rounded-xl  shadow-inner">
              <img src={data.logo} alt={data.title} className="w-20 h-20 " />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-white">{data.title}</h1>
              <p className="text-gray-300">{data.partner}</p>
            </div>

            {/* Founder Info */}
            <div className="flex items-center gap-3">
              <img
                className="w-20 h-20 rounded-full "
                src={data.founderimg}
                alt={data.foundername}
              />
              <div>
                <p className="text-white font-semibold">{data.foundername}</p>
                <p className="text-gray-400 text-sm">
                  {data.what_he_ha_devolpo}
                </p>
              </div>
            </div>
          </div>

          {/* Right Section */}
          <div className="flex-1 p-10 ">
            {/* Title + Icon */}
            <div className="flex items-center gap-1 mb-6">
              {index === 0 && <IoLogoVue className="text-6xl text-[#41B883]" />}
              {index === 4 && (
                <IoLogoReact className="text-6xl text-[#55BDD4]" />
              )}
              {index === 1 && (
                <IoLogoJavascript className="text-6xl text-[#F4DF2F]" />
              )}
              {index === 2 && (
                <IoLogoAngular className="text-6xl text-[#bf1f41]" />
              )}

              <span className="text-3xl font-bold text-white">{data.name}</span>
            </div>

            {/* Description */}
            <p className="text-lg text-gray-300 leading-relaxed mb-8">
              {data.description}
            </p>

            {/* Features */}
            <div className="flex flex-wrap gap-3 mb-8">
              {data.features.map((feature, i) => (
                <span
                  key={i}
                  className="px-3 py-3 rounded-md bg-[#1F1F1F]  text-gray-300   "
                >
                  {feature}
                </span>
              ))}
            </div>

            {/* Button */}
            <button className="px-6 py-3 rounded-lg bg-gradient-to-r from-indigo-500 to-blue-600 text-white font-semibold shadow-md hover:opacity-90 transition">
              {data.buttonText}
            </button>
          </div>
        </div>
      ))}
    </section>
  );
}

export default Available;
