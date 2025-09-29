import React from "react";
import img from "../../assets/certifation/certifacationimg.webp";
import { SiTypescript } from "react-icons/si";

function Certifacation() {
  return (
    <>
      <div className="bg-gradient-to-r from-gray-900 to-gray-800">
        <div className="relative mx-4 max-w-screen-xl md:mx-10 xl:mx-auto xl:px-4 pt-32 md:pt-40 text-white ">
          <h1 className="heading-primary mx-auto max-w-lg text-center text-3xl font-bold md:text-[54px] md:leading-tight xl:max-w-full">
            <span className="text-blue-400">Certifications</span> Coming Soon
          </h1>
          <div className="mx-auto mt-10 grid max-w-2xl gap-6 md:mt-20  md:gap-10 xl:max-w-full xl:grid-cols-2 xl:gap-15">
            <div className="flex w-full flex-col justify-between gap-5 bg-[#252529] rounded-2xl bg-eerie-black/5 p-6 md:gap-10 md:p-10 dark:bg-dark-gunmetal">
              <h1 className="flex  gap-2">
                {" "}
                <SiTypescript className="text-[#0c509a]" />
                TypeScript
              </h1>
              <img src={img} alt="" />
              <p className="text-center text-base text-eerie-black md:text-left md:text-base dark:text-white">
                TypeScript is a strongly typed programming language that builds
                on JavaScript, giving you better tooling at any scale.
              </p>
              <button className="btn bg-primary text-4xl text-white hover:shadow-lg hover:bg-white hover:text-blue-400 w-full px-8 py-4">
                sign up for update
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Certifacation;
