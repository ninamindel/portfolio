import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

interface AboutMeProps {
  setIsShifted: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function MyOwnVoice({ setIsShifted }: AboutMeProps) {
  const initialYs = 40;
  const cardAppearDuration = 0.5;
  const tapeUnfoldDuration = 0.8;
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
          ></motion.div>
          <motion.div
            initial={{ rotate: 5 }}
            whileInView={{ rotate: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: tapeUnfoldDuration,
              ease: "easeInOut",
              delay: 0.6,
            }}
            className="origin-top-left w-1/2 h-full bg-primary absolute top-0 left-0 outline outline-black outline-1"
          ></motion.div>
          <motion.div
            initial={{ rotate: 5 }}
            whileInView={{ rotate: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: tapeUnfoldDuration,
              ease: "easeInOut",
              delay: 0.5,
            }}
            className="flex flex-col origin-top-left w-1/2 h-full bg-primary absolute top-0 left-0 outline outline-black outline-1"
          >
            <div className="flex flex-col relative p-[10%] tracking-[15px] text-center justify-center items-center">
              <div className="text-black z-10 text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-bold">
                THE PROCESS
              </div>
              <div className="w-[80%] h-[10%] bg-accent opacity-50 absolute"></div>
            </div>
          </motion.div>
        </div>
        <div className="w-1/2 h-full flex flex-col items-center gap-y-4">
          <div className=" border-primary border-[16px] rounded-md">
            <Image
              src="/my-own-voice.png"
              alt="tape"
              width={539}
              height={474}
            />
          </div>
          <div className="w-3/4 relative">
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
          </div>
        </div>
      </div>
    </>
  );
}
