import React from "react";
import {
  FaStar,
  FaCode,
  FaFileAlt,
  FaCertificate,
  FaPen,
} from "react-icons/fa";

const features = [
  { icon: <FaStar />, text: "DEVELOPED BY EXPERTS" },
  { icon: <FaCode />, text: "REAL WORLD CHALLENGES" },
  { icon: <FaFileAlt />, text: "PREPARATION AND TRAINING PROVIDED" },
  { icon: <FaCertificate />, text: "SENIOR CERTIFICATION AVAILABLE" },
  { icon: <FaPen />, text: "CHALLENGING EXAMS" },
];

function Joinus() {
  return (
    <div className="bg-gradient-to-r from-gray-900 to-gray-800 p-6 md:p-12 flex flex-col gap-10 md:gap-20 xl:flex-row">
      {/* Left Section (Text) */}
      <div className="flex flex-col gap-6 md:w-[553px] text-center xl:text-left">
        <h1 className="text-3xl md:text-[54px] font-bold leading-tight text-white">
          Why join our{" "}
          <span className="text-blue-600">Certification Program</span>
        </h1>
        <p className="text-[#979F9A] text-sm md:text-lg">
          Built in collaboration with Vue School and industry experts, our
          Certification Programs are designed to ensure the competencies tested
          are those necessary to achieve the effective use of the frameworks,
          plugins, and tools we certify.
        </p>
        <p className="text-[#979F9A] text-sm md:text-lg">
          Examinations are challenging, so you have a true opportunity to prove
          your worth. Included are real-world coding challenges which are a fun,
          interactive way! Preparation materials and training are provided,
          allowing you to expand your knowledge and gain a deep understanding of
          the technology. Advanced certification is also provided for those that
          are or aspire to a senior role.
        </p>
      </div>

      {/* Right Section (Hexagons) */}
      <div className="flex flex-col items-center justify-center gap-8 md:gap-12 w-full">
        {[
          [0, 1, 2],
          [3, 4],
        ].map((row, i) => (
          <div
            key={i}
            className="flex flex-col sm:flex-row gap-6 justify-center flex-wrap"
          >
            {row.map((idx) => (
              <div
                key={idx}
                className="relative group w-36 h-36 sm:w-44 sm:h-44 md:w-56 md:h-56 flex items-center justify-center text-center text-white cursor-pointer"
              >
                {/* Hexagon */}
                <div className="absolute inset-0 bg-gray-800 [clip-path:polygon(25%_6.7%,75%_6.7%,100%_50%,75%_93.3%,25%_93.3%,0%_50%)] [border-radius:12%] group-hover:bg-indigo-600 transition-colors duration-500 shadow-lg"></div>

                {/* Content */}
                <div className="relative z-10 flex flex-col items-center gap-2 px-2">
                  <div className="text-2xl sm:text-3xl group-hover:scale-110 transition-transform duration-300">
                    {features[idx].icon}
                  </div>
                  <p className="text-xs sm:text-sm md:text-base font-medium leading-tight">
                    {features[idx].text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Joinus;
