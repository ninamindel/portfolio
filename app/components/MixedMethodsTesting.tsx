"use client";
import React from "react";
import Image from "next/image";
import { delay, motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import NextPrev from "./NextPrev";

export default function MixedMethodsTesting() {
  const initialYs = 40;
  const cardAppearDuration = 0.5;
  const tapeUnfoldDuration = 0.8;

  const [hideCard1, setHideCard1] = useState(false);
  const [hideCard2, setHideCard2] = useState(false);

  const [selectedContent, setSelectedContent] = useState(0);
  useEffect(() => {
    if (selectedContent < 1) {
      setHideCard1(false);
    }
    if (selectedContent < 2) {
      setHideCard2(false);
    }
  }, [selectedContent]);

  const fadeVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, delay: 0.3 },
    },
  };

  return (
    <>
      <div className="flex flex-row w-full h-32 gap-8 px-8 pr-20">
        <div className="bg-primary relative min-h-24 w-full border-black border shadow-md shadow-black text-white font-bold text-sm sm:text-3xl lg:text-5xl  flex items-center justify-center">
          <div className="rotate-[-30deg] absolute top-[10px] left-[-20px] z-10 scale-[1.2] sm:scale-[1.5]">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: tapeUnfoldDuration,
                ease: "easeInOut",
                delay: 0.7,
              }}
              className="origin-left z-10"
            >
              <Image src="/tape.png" alt="logo" width={100} height={200} />
            </motion.div>
          </div>
          <div className="rotate-[-30deg] absolute bottom-[10px] right-[-20px] z-10 scale-[1.2] sm:scale-[1.5]">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: tapeUnfoldDuration,
                ease: "easeInOut",
                delay: 0.7,
              }}
              className="origin-left z-10"
            >
              <Image src="/tape.png" alt="logo" width={100} height={200} />
            </motion.div>
          </div>
          <div>Mixed Methods Testing</div>
        </div>
      </div>
      <div className="flex flex-col-reverse md:flex-row w-[90%] self-center h-full relative justify-between">
        <div className="w-full md:w-1/2 h-full relative">
          <motion.div
            initial={{ translateX: -90, opacity: 0 }}
            whileInView={{ translateX: -70, opacity: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: tapeUnfoldDuration,
              ease: "easeInOut",
              delay: 1.5,
            }}
            className="absolute top-[10%] left-7 lg:left-0 z-10"
          >
            <Image
              src="/binder-clip.png"
              alt="logo"
              width={110}
              height={115}
              className="w-[55px] h-[57.25px] lg:w-[110px] lg:h-[115px]"
            />
          </motion.div>
          <motion.div
            initial={{ rotate: 5 }}
            whileInView={{ rotate: 2 }}
            viewport={{ once: true }}
            transition={{
              duration: tapeUnfoldDuration,
              ease: "easeInOut",
              delay: 0.7,
            }}
            className="origin-top-left w-full bg-primary absolute top-0 left-0 outline outline-black outline-1"
          >
            <div className="flex flex-col h-full justify-between items-center p-[8%]">
              <div className="flex flex-col relative w-full items-center justify-center">
                <div className="p-2 text-black tracking-[15px] text-center text-2xl sm:text-3xl md:text-2xl lg:text-3xl xl:text-5xl 2xl:text-6xl font-bold z-10">
                  SOLUTION
                </div>
                <div className="absolute p-2 mr-2 text-[#7089ef] tracking-[15px] text-center text-2xl sm:text-3xl md:text-2xl lg:text-3xl xl:text-5xl 2xl:text-6xl font-bold decoration-[rgba(217,217,217,0.6)] line-through decoration-[40%]">
                  SOLUTION
                </div>
              </div>
              <div className="flex flex-col h-full w-full text-black text-[clamp(1rem,1.4vw,1.6rem)] mt-8">
                Given that the system is managed by an external contractor, we
                focused on providing actionable recommendations for their next
                update. Our primary suggestion was to overhaul the alarm coding
                and information hierarchy. By prioritizing urgent errors and
                streamlining the display of critical data, users could address
                issues more efficiently without sifting through irrelevant
                pages. Initially, system managers were hesitant to implement
                changes due to the time and resources required. However, after
                reviewing the data we presented, they recognized the severity of
                the problems and scheduled a meeting with the software provider
                to begin addressing these concerns.
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ y: 0 }}
            animate={selectedContent > 1 ? { y: "150vh" } : { y: 0 }}
            transition={{
              duration: 1.5,
              ease: "anticipate",
            }}
            className={`flex flex-col h-full w-full absolute ${
              hideCard2 ? "hidden" : ""
            }`}
            onAnimationComplete={() => {
              // If we've just animated off-screen, hide the div
              if (selectedContent > 1) {
                setHideCard2(true);
              }
            }}
          >
            <motion.div
              initial={{ rotate: 5 }}
              whileInView={{ rotate: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: tapeUnfoldDuration,
                ease: "easeInOut",
                delay: 0.6,
              }}
              className="flex flex-col origin-top-left w-full bg-primary absolute top-0 left-0 outline outline-black outline-1"
            >
              <div className="flex flex-col h-full justify-between items-center p-[8%]">
                <div className="flex flex-col relative w-full items-center justify-center">
                  <div className="p-2 text-black tracking-[15px] text-center text-4xl sm:text-3xl md:text-2xl lg:text-3xl xl:text-5xl font-bold z-10">
                    THE PROCESS
                  </div>
                  <div className="absolute p-2 mr-2 text-[#7089ef] tracking-[15px] text-center text-4xl sm:text-3xl md:text-2xl lg:text-3xl xl:text-5xl font-bold decoration-[rgba(217,217,217,0.6)] line-through decoration-[40%]">
                    THE PROCESS
                  </div>
                </div>
                <div className="flex flex-col h-full w-full text-black text-[clamp(1rem,1.4vw,1.6rem)] mt-8">
                  We conducted comprehensive usability testing using a
                  combination of qualitative and quantitative methods. This
                  included card sorting, think-aloud protocols, unmoderated
                  testing, guided tasks, surveys, and interviews. These
                  approaches allowed us to pinpoint key flaws in the system. The
                  primary issue was a lack of trust among users due to poor
                  organization and display of information. Critical errors were
                  difficult to locate, important details were buried in pages of
                  data, and inconsistencies across the interface added to the
                  confusion. These shortcomings severely hindered the system's
                  effectiveness and user satisfaction.
                </div>
              </div>
            </motion.div>
          </motion.div>
          <motion.div
            initial={{ y: 0 }}
            animate={selectedContent > 0 ? { y: "150vh" } : { y: 0 }}
            transition={{
              duration: 1.5,
              ease: "anticipate",
            }}
            className={`flex flex-col h-full w-full absolute ${
              hideCard1 ? "hidden" : ""
            }`}
            onAnimationComplete={() => {
              // If we've just animated off-screen, hide the div
              if (selectedContent > 0) {
                setHideCard1(true);
              }
            }}
          >
            <motion.div
              initial={{ rotate: 5 }}
              whileInView={{ rotate: 0 }}
              transition={{
                duration: 0.8,
                ease: "easeInOut",
                delay: 0.5,
              }}
              className="flex flex-col origin-top-left w-full bg-primary absolute top-0 left-0 outline outline-black outline-1"
            >
              <div className="flex flex-col h-full justify-between items-center p-[8%]">
                <div className="p-2 text-black tracking-[15px] text-center text-lg sm:text-3xl md:text-lg lg:text-3xl xl:text-4xl 2xl:text-5xl font-bold z-10">
                  BACKGROUND
                </div>
                <div className="absolute p-2 mr-2 text-[#7089ef] tracking-[15px] text-center text-lg sm:text-3xl md:text-lg lg:text-3xl xl:text-4xl 2xl:text-5xl font-bold decoration-[rgba(217,217,217,0.6)] line-through decoration-[40%]">
                  BACKGROUND
                </div>
                <div className="flex flex-col h-full w-full text-black text-[clamp(1rem,2vw,1.8rem)] mt-8">
                  Olin College of Engineering relies on an external software
                  company to manage its campus heating and cooling systems.
                  While this partnership reduces the burden of building and
                  maintaining a system in-house, it also requires collaboration
                  to customize the software to meet Olin's specific needs.
                  Complaints about the usability of the system prompted us to
                  investigate further. Our goal was to identify the underlying
                  issues and provide actionable recommendations to improve the
                  user experience.
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
        <div className="w-full md:w-[40%] flex flex-col-reverse md:flex-col items-center justify-start mb-1 md:mb-0">
          <div className="flex w-full mb-4 overflow-hidden mt-4 md:mt-0">
            {[
              {
                src: "/mixed-methods-testing1.png",
                width: 472,
                height: 636,
                widthP: "w-[82%]",
              },
              {
                src: "/mixed-methods-testing2.png",
                width: 619,
                height: 608,
                widthP: "w-[95%]",
              },
              {
                src: "/mixed-methods-testing3.png",
                width: 625,
                height: 636,
                widthP: "w-[90%]",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={false}
                animate={{
                  opacity: index === selectedContent ? [0, 1] : 0,
                  x: `${(index - selectedContent * 2) * 100}%`,
                }}
                transition={{
                  duration: 0.8,
                  ease: "easeInOut",
                }}
                className="w-full flex-shrink-0 flex flex-col justify-center items-center gap-y-4"
              >
                <div className={item.widthP}>
                  <Image
                    src={item.src}
                    alt={`Slide ${index + 1}`}
                    width={item.width}
                    height={item.height}
                  />
                </div>
              </motion.div>
            ))}
          </div>
          <NextPrev
            selectedContent={selectedContent}
            setSelectedContent={setSelectedContent}
          />
        </div>
      </div>
    </>
  );
}
