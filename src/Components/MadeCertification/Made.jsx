import React from "react";
import img from "../../assets/made/imagesdev.svg";

function Made() {
  return (
    <section className="relative w-full bg-gradient-to-r from-gray-900 to-gray-800 py-16 px-6 md:px-14 overflow-hidden">
      <div className="flex flex-col items-center gap-16 xl:flex-row xl:gap-24">
        <div className="shrink-0 md:scale-110 xl:mt-12 transition-transform duration-300  hover:scale-125">
          <img
            className="drop-shadow-2xl rounded-2xl"
            src={img}
            alt="Tailor-Made Certification"
          />
        </div>

        <div className="flex w-full max-w-3xl flex-col items-center gap-8 text-center xl:w-[600px] xl:items-start xl:text-left">
          <h1 className="text-3xl md:text-4xl font-extrabold leading-snug text-white transition-colors duration-300 hover:text-blue-400">
            <span className="text-blue-600">Tailor-Made Certification</span> for
            Your Technology
          </h1>

          <p className="text-sm md:text-base text-gray-300 leading-relaxed">
            Our team can develop a custom certification for your technology to
            ensure that developers are making the best use of your product,
            while also enjoying all the benefits that certification delivers.
            <br />
            <br />
            Chat with us to discover how we can build a solution tailored to
            you.
          </p>

          <a
            className="relative inline-block rounded-xl bg-blue-600 no-underline px-6 py-3 text-white font-semibold shadow-lg transition-all duration-300 hover:bg-blue-500 hover:shadow-blue-700/50 hover:-translate-y-1"
            href="#"
          >
            Contact Us
          </a>
        </div>
      </div>

      <div className="absolute -top-20 -left-20 w-72 h-72 bg-blue-700/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-purple-700/20 rounded-full blur-3xl animate-pulse" />
    </section>
  );
}

export default Made;
