import React from "react";
import img from "../../assets/looking/imagesdoc.webp";

export default function Looking({
  quote = "like a breath of fresh air",
  name = "Everett Owyoung",
  role = "Head of Talent for ThousandEyes",
  company = "(a Cisco company)",
}) {
  return (
    <div className="flex flex-col xl:flex-row w-full bg-gradient-to-r from-gray-900 to-gray-800 p-6 sm:p-10 items-center justify-center gap-8 md:gap-12">
      <div className="flex flex-col items-start gap-6 md:gap-8 w-full xl:w-1/2 max-w-xl">
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-white font-bold leading-tight">
          Looking for{" "}
          <span className="text-blue-800">Certified Developers?</span>
        </h1>
        <p className="text-sm sm:text-base text-white/90 leading-relaxed">
          We can help you recruit Certified Developers for your organization or
          project. The team has helped many customers employ suitable resources
          from a pool of 100s of qualified Developers.
          <br />
          <br />
          Let us help you get the resources you need.
        </p>
        <a
          href="#"
          className="bg-blue-500 hover:bg-blue-700 text-white no-underline rounded-lg w-full sm:w-auto px-6 py-3 text-center"
        >
          Contact Us
        </a>
      </div>

      <div className="flex items-center justify-center w-full xl:w-1/2">
        <div className="bg-[#0f0c0cbb] rounded-xl shadow-lg w-full max-w-md p-6 text-white border-2 border-[#3b5dff]">
          <div className="flex justify-between items-center text-xs font-semibold bg-gradient-to-r from-gray-800 to-gray-700 px-4 py-2 rounded-md">
            <span>CUSTOMER TESTIMONIAL</span>
            <span className="text-blue-400">FOR HIRING</span>
          </div>

          <div className="mt-4">
            <p className="text-center text-lg italic text-white/90">
              “ {quote} ”
            </p>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <img
              src={img}
              alt={name}
              className="w-12 h-12 rounded-full object-cover"
            />
            <div>
              <p className="font-semibold">{name}</p>
              <p className="text-sm text-white/70">{role}</p>
              <p className="text-sm text-white/50">{company}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
