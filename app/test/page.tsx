"use client";
import { useState } from "react";
import { motion } from "framer-motion";

export default function Home() {
  const [isShifted, setIsShifted] = useState(false);

  return (
    <div className="relative overflow-hidden min-h-screen w-screen">
      {/* 
        We use a motion.div that is 200vw wide:
        - Each section is 100vw, side by side
        - "overflow-hidden" on the parent container ensures no scrollbar appears 
      */}
      <motion.div
        className="flex w-[200vw] h-screen"
        animate={{ x: isShifted ? "-100vw" : "0vw" }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
      >
        {/* First section */}
        <section className="flex-shrink-0 w-screen h-screen bg-red-500 flex items-center justify-center">
          <button
            onClick={() => setIsShifted(true)}
            className="p-4 bg-gray-800 text-white rounded-lg"
          >
            Go Right
          </button>
        </section>

        {/* Second section */}
        <section className="flex-shrink-0 w-screen h-screen bg-blue-500 flex items-center justify-center">
          <button
            onClick={() => setIsShifted(false)}
            className="p-4 bg-gray-800 text-white rounded-lg"
          >
            Go Left
          </button>
        </section>
      </motion.div>
    </div>
  );
}
