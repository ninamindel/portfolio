"use client";
import React from "react";
import Image from "next/image";
import { delay, motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import NextPrev from "./NextPrev";

export default function BespokeStudentSolutions() {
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
        <div className="bg-primary relative min-h-24 w-full border-black border shadow-md shadow-black text-white font-bold text-sm sm:text-3xl lg:text-5xl flex items-center justify-center">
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
          <div>Bespoke Student Solutions</div>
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
                Our final design was a lazy-Susan style floor play enhancer,
                inspired by the spinning teacup rides at Disney World. The
                mechanism featured a central wheel that allowed the preschooler
                to spin himself around a stationary base. For days when his arm
                strength was limited, we added removable handles that offered
                better torque, enabling him to pull himself in different
                directions with ease. The handles were designed to be detachable
                to preserve the full rotation angle when not needed. The device
                encouraged his peers to join in the fun, making it a social tool
                as well as a functional aid. We plan to continue refining the
                design as he grows, ensuring it remains a supportive and
                adaptable solution. For now, this playful and practical tool has
                made a meaningful impact on his daily life.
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
                  With only a few weeks to complete the project, we aimed to
                  create a solution that was both safe and easy for him to adapt
                  to. We wanted a design that supported his physical therapy
                  goals without completely replacing the need for practice to
                  improve his range of motion. At the same time, the solution
                  had to be engaging and simple enough to enhance his quality of
                  life without being overly complex or beyond his physical
                  capabilities. After careful consideration, we designed a
                  prototype that allowed for dynamic interaction while
                  prioritizing safety and usability.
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
                  Last semester, I had the privilege of working with a playful
                  five-year-old preschooler who has Cockayne syndrome. Our goal
                  was to co-design a product that would improve his quality of
                  life by increasing his comfort during floor time, enhancing
                  his ability to reach objects, and fostering greater inclusion
                  during playtime with his peers. While observing and playing
                  with him over several days, we noticed that he struggled to
                  reach puzzle pieces on the other side of the mat. This
                  challenge often led to frustration and loss of focus, making
                  it difficult for him to complete activities and engage fully
                  with his peers.
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
        <div className="w-full md:w-[40%] flex flex-col-reverse md:flex-col items-center justify-start mb-1 md:mb-0">
          <div className="flex w-full mb-4 overflow-hidden mt-4 md:mt-0">
            {[
              {
                src: "/bespoke-student-solutions1.png",
                width: 524,
                height: 703,
                widthP: "w-[82%]",
              },
              {
                src: "/bespoke-student-solutions2.png",
                width: 664,
                height: 594,
                widthP: "w-[95%]",
              },
              {
                src: "/bespoke-student-solutions3.png",
                width: 543,
                height: 535,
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
          {/* </div> */}
          <NextPrev
            selectedContent={selectedContent}
            setSelectedContent={setSelectedContent}
          />
        </div>
      </div>
    </>
  );
}
