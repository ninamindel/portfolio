"use client";
import React from "react";
import Image from "next/image";
import { delay, motion } from "framer-motion";
import { useState, useEffect } from "react";

interface AboutMeProps {
  setIsShifted: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function MyOwnVoice({ setIsShifted }: AboutMeProps) {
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
      <div className="flex flex-row w-full h-32 gap-8 px-8">
        <button
          className="w-32 h-32 text-black font-bold text-2xl text-start"
          onClick={() => setIsShifted(false)}
        >
          <div>Back</div>
        </button>
        <div className="bg-primary relative h-full w-full border-black border shadow-md shadow-black text-white font-bold text-5xl flex items-center justify-center">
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
          <div>My Own Voice</div>
        </div>
      </div>
      <div className="flex flex-row w-full h-full relative ml-12">
        <div className="w-1/2 h-full">
          <motion.div
            initial={{ translateX: -90, opacity: 0 }}
            whileInView={{ translateX: -70, opacity: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: tapeUnfoldDuration,
              ease: "easeInOut",
              delay: 1.5,
            }}
            className="origin-top-left absolute top-[10%] left-0 z-10"
          >
            <Image src="/binder-clip.png" alt="logo" width={110} height={115} />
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
            className="origin-top-left w-1/2 h-full bg-primary absolute top-0 left-0 outline outline-black outline-1"
          >
            <div className="flex flex-col relative p-[10%] tracking-[15px] text-center justify-center items-center">
              <div className="text-black z-10 text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-bold">
                THE PROCESS
              </div>
              <div className="w-[80%] h-[10%] bg-accent opacity-50 absolute"></div>
            </div>
          </motion.div>
          <motion.div
            initial={{ y: 0 }}
            animate={selectedContent > 1 ? { y: "80vh" } : { y: 0 }}
            transition={{
              duration: 1.5,
              ease: "anticipate",
            }}
            className={`flex flex-col h-full w-1/2 absolute ${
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
              className="flex flex-col origin-top-left w-full h-full bg-primary absolute top-0 left-0 outline outline-black outline-1"
            >
              <div className="flex flex-col relative p-[10%] tracking-[15px] text-center justify-center items-center">
                <div className="text-black z-10 text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-bold">
                  THE PROCESS
                </div>
                <div className="w-[80%] h-[10%] bg-accent opacity-50 absolute"></div>
              </div>
            </motion.div>
          </motion.div>
          <motion.div
            initial={{ y: 0 }}
            animate={selectedContent > 0 ? { y: "80vh" } : { y: 0 }}
            transition={{
              duration: 1.5,
              ease: "anticipate",
            }}
            className={`flex flex-col h-full w-1/2 absolute ${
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
              className="flex flex-col origin-top-left w-full h-full bg-primary absolute top-0 left-0 outline outline-black outline-1"
            >
              <div className="flex flex-col relative p-[10%] tracking-[15px] text-center justify-center items-center">
                <div className="text-black z-10 text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-bold">
                  THE PROCESS
                </div>
                <div className="w-[80%] h-[10%] bg-accent opacity-50 absolute"></div>
              </div>
            </motion.div>
          </motion.div>
        </div>
        <div className="w-1/2 flex flex-col items-center gap-y-4">
          <div className="w-full relative h-full ">
            <motion.div
              variants={fadeVariants}
              initial="hidden"
              animate={selectedContent === 0 ? "visible" : "hidden"}
              className="w-full flex flex-col items-center gap-y-4 absolute"
            >
              <div className="w-[65%] border-primary border-[16px] rounded-md">
                <Image
                  src="/my-own-voice.png"
                  alt="tape"
                  width={539}
                  height={474}
                />
              </div>

              <div className="w-3/4">
                <div className="text-center text-black text-3xl font-bold">
                  Me post-interview with Lisa Chiango, an assistive tech
                  specialist, who is DeafBlind. She shared so many experiences
                  with me of being in the DeafBlind community and tips for AT.
                </div>
              </div>
            </motion.div>
            <motion.div
              variants={fadeVariants}
              initial="hidden"
              animate={selectedContent === 1 ? "visible" : "hidden"}
              className="w-full flex flex-col items-center gap-y-4 absolute"
            >
              <div className="w-[65%] border-primary border-[16px] rounded-md">
                <Image
                  src="/my-own-voice.png"
                  alt="tape"
                  width={539}
                  height={474}
                />
              </div>

              <div className="w-3/4">
                <div className="text-center text-black text-3xl font-bold">
                  Me post-interview with Lisa Chiango, an assistive tech
                  specialist, who is DeafBlind. She shared so many experiences
                  with me of being in the DeafBlind community and tips for AT.
                </div>
              </div>
            </motion.div>
            <motion.div
              variants={fadeVariants}
              initial="hidden"
              animate={selectedContent === 2 ? "visible" : "hidden"}
              className="w-full flex flex-col items-center gap-y-4 absolute"
            >
              <div className="w-[65%] border-primary border-[16px] rounded-md">
                <Image
                  src="/my-own-voice.png"
                  alt="tape"
                  width={539}
                  height={474}
                />
              </div>

              <div className="w-3/4">
                <div className="text-center text-black text-3xl font-bold">
                  Me post-interview with Lisa Chiango, an assistive tech
                  specialist, who is DeafBlind. She shared so many experiences
                  with me of being in the DeafBlind community and tips for AT.
                </div>
              </div>
            </motion.div>
          </div>

          <div className="flex flex-row gap-4">
            <button
              onClick={() => setSelectedContent((prev) => prev - 1)}
              className={`text-black text-3xl bg-primary p-4 ${
                selectedContent >= 1 ? "" : "hidden"
              }`}
            >
              Prev
            </button>
            <button
              onClick={() =>
                setSelectedContent((prev) => {
                  if (prev >= 2) return 2;
                  return prev + 1;
                })
              }
              className={`text-black text-3xl bg-primary p-4 ${
                selectedContent >= 2 ? "hidden" : ""
              }`}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

{
  /* <div className="h-full w-3/4 relative bg-red-500">
            <div className="text-center text-white text-3xl font-bold absolute text-stroke-900">
              Me post-interview with Lisa Chiango, an assistive tech specialist,
              who is DeafBlind. She shared so many experiences with me of being
              in the DeafBlind community and tips for AT.
            </div>
            <div className="text-center text-black text-3xl font-bold z-10 absolute">
              Me post-interview with Lisa Chiango, an assistive tech specialist,
              who is DeafBlind. She shared so many experiences with me of being
              in the DeafBlind community and tips for AT.
            </div>
          </div> */
}
