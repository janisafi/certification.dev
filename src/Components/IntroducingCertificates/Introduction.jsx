import React from "react";
import img from "../../assets/intro/innertext.svg";
function Introduction() {
  return (
    <section className="relative w-full bg-gradient-to-r from-gray-900 to-gray-800 py-16 px-16 md:px-14 overflow-hidden">
      <div className="flex flex-col items-center gap-24 xl:flex-row xl:gap-24">
        <div className="shrink-0 md:scale-110 xl:mt-12  transition-transform duration-300  hover:scale-125">
          <img
            className="drop-shadow-2xl rounded-2xl"
            src={img}
            alt="Tailor-Made Certification"
          />
        </div>

        <div className="flex w-full max-w-xl shrink-0 flex-col items-center gap-9 xl:w-176 xl:max-w-full xl:items-start">
          <h1 className=" text-3xl w-[600px] text-white font-bold md:text-[40px] md:leading-tight xl:text-left">
            Introducing <br />
            <span className="text-blue-700">Certificates.dev</span> <br /> ·
            Empowering Developers Worldwide
          </h1>

          <p className="w-[400px] text-white  text-sm  md:text-base xl:text-left ">
            Vue School has been at the forefront of online developer education
            since its inception in 2016, providing Vue.js enthusiasts of all
            skill levels with the world's first (and largest) dedicated Vue.js
            training platform. Over the years we’ve collaborated with the
            greatest industry experts to create hundreds of lessons, courses,
            workshops, and tutorials, events and upskilled more than 700,000
            developers.
          </p>

          <a
            className="relative inline-block rounded-xl bg-blue-600 no-underline px-6 py-3 text-white font-semibold shadow-lg transition-all duration-300 hover:bg-blue-500 hover:shadow-blue-700/50 hover:-translate-y-1"
            href="#"
          >
            Read the Press Release
          </a>
        </div>
      </div>

      <div className="absolute -top-20 -left-20 w-72 h-72 bg-blue-700/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-purple-700/20 rounded-full blur-3xl animate-pulse" />
    </section>
  );
}

export default Introduction;
