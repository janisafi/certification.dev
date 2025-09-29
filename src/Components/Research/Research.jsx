import React from "react";
import { IoDocumentText, IoBag } from "react-icons/io5";
import { FaStar } from "react-icons/fa";
import { motion } from "framer-motion";

function Research() {
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.3, duration: 0.6, ease: "easeOut" },
    }),
  };

  const cards = [
    {
      icon: <IoDocumentText className="text-5xl mx-auto" />,
      percent: "63%",
      text: "Presume a certificate will enhance their job prospects and career advancement",
    },
    {
      icon: <FaStar className="text-5xl mx-auto" />,
      percent: "63%",
      text: "Look to certification to validate their skills and knowledge",
    },
    {
      icon: <IoBag className="text-5xl mx-auto" />,
      percent: "63%",
      text: "Believe that having a certification will enhance their professional credibility",
    },
  ];

  return (
    <div className="bg-gradient-to-r from-gray-900 to-gray-800 px-4 sm:px-6 lg:px-12 py-12">
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
        className="flex flex-col justify-center items-center gap-5 text-center max-w-4xl mx-auto"
      >
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-white font-bold leading-tight">
          Research shows <span className="text-blue-600">clear interest</span>{" "}
          in achieving certification
        </h1>
        <p className="text-[#979F9A] max-w-xl text-base sm:text-lg">
          We received more than{" "}
          <span className="text-blue-600">2,500 responses</span> from developers
          in a pre-launch survey conducted about the Certification Program.
        </p>
      </motion.div>

      <div className="text-[#979F9A] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
        {cards.map((item, i) => (
          <motion.div
            key={i}
            className="bg-[#252529] px-7 py-7 rounded-3xl text-center transform transition-transform duration-300 hover:scale-105 hover:shadow-xl hover:shadow-blue-600/20"
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={i}
          >
            {item.icon}
            <p className="text-5xl sm:text-6xl md:text-7xl text-blue-600 pt-3 mb-4 font-semibold">
              {item.percent}
            </p>
            <p className="text-sm sm:text-base">{item.text}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.9, ease: "easeOut" }}
        viewport={{ once: true }}
        className="flex justify-center items-center mt-10"
      >
        <p className="text-[#979F9A] text-center max-w-md text-sm sm:text-base">
          Certification can benefit companies with improved team morale,
          productivity, skills, and efficiency. Recruiting a certified developer
          also ensures that candidates have the requisite skills!
        </p>
      </motion.div>
    </div>
  );
}

export default Research;
