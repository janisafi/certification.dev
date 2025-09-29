import React from "react";
import { FaTwitter, FaLinkedin, FaFacebook, FaYoutube } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#0f1535c6] text-white font-['Inter']">
      <div className="bg-gradient-to-r from-[#0A1A33] to-[#0F305F] flex flex-col lg:flex-row items-center justify-between px-6 md:px-10 py-8 gap-6">
        <h2 className="text-white font-semibold text-lg md:text-xl tracking-tight text-center lg:text-left">
          Join up to get updates on{" "}
          <span className="text-[#3B82F6]">Developer Certifications</span>
        </h2>
        <div className="flex w-full md:w-auto flex-col sm:flex-row items-center gap-4">
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full sm:w-[320px] md:w-[400px] px-4 py-2 rounded-md border border-gray-600 bg-[#0B0B0B] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          />
          <button className="w-full sm:w-auto bg-[#3B82F6] hover:bg-[#2563EB] transition text-white font-medium px-6 py-2 rounded-md">
            Sign Up
          </button>
        </div>
      </div>

      <div className="px-6 md:px-10 py-14 flex flex-col lg:flex-row justify-between gap-12">
        <div className="max-w-xl  lg:text-left  lg:mx-0">
          <h3 className="text-[20px] md:text-[24px] lg:text-[26px] font-bold leading-snug tracking-tight">
            Earn certifications that will{" "}
            <span className="text-[#3B82F6]">
              validate your skills and knowledge
            </span>
            , demonstrate your commitment, and enhance your job prospects and
            career advancement.
          </h3>

          <p className="text-sm text-gray-400 mt-8 tracking-wide">
            Reach out on Social Media
          </p>

          <div className="flex gap-5 mt-4 text-2xl text-gray-400 justify-center lg:justify-start">
            <FaTwitter className="hover:text-white transition cursor-pointer" />
            <FaLinkedin className="hover:text-white transition cursor-pointer" />
            <FaFacebook className="hover:text-white transition cursor-pointer" />
            <FaYoutube className="hover:text-white transition cursor-pointer" />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row flex-wrap gap-10 sm:gap-16 lg:gap-20 text-gray-400 text-sm font-medium justify-center lg:justify-start">
          <ul className="space-y-3 text-center sm:text-left">
            <li className="hover:text-white transition cursor-pointer">
              Available certificates
            </li>
            <li className="hover:text-white transition cursor-pointer">
              Cast your vote
            </li>
            <li className="hover:text-white transition cursor-pointer">
              Hire developers
            </li>
          </ul>
          <ul className="space-y-3 text-center sm:text-left">
            <li className="hover:text-white transition cursor-pointer">
              Contact us
            </li>
            <li>
              <a href="#" className="hover:text-white no-underline transition">
                Terms and conditions 
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white no-underline transition">
                Privacy policy 
              </a>
            </li>
          </ul>
          <ul className="space-y-3 text-center sm:text-left">
            <li>
              <a href="#" className="hover:text-white no-underline transition">
                Help Center 
              </a>
            </li>
            <li className="hover:text-white transition cursor-pointer">Blog</li>
          </ul>
        </div>
      </div>

      <div className="bg-gradient-to-r from-[#0A1A33] to-[#2563EB] px-6 md:px-10 py-4 text-sm text-gray-300 tracking-wide text-center lg:text-left">
        $ Powered by <span className="text-[#7159599d] font-bold">Jahanzib safi Inc</span>
      </div>
    </footer>
  );
}
