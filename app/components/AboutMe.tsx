import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

interface AboutMeProps {
  setIsShifted: React.Dispatch<React.SetStateAction<boolean>>;
  setSelectedContent: React.Dispatch<React.SetStateAction<string>>;
}

export default function AboutMe({
  setIsShifted,
  setSelectedContent,
}: AboutMeProps) {
  const initialYs = 40;
  const cardAppearDuration = 0.5;
  const tapeUnfoldDuration = 0.8;
  return (
    <>
      <div className="flex flex-row w-full h-32 gap-8">
        <button
          className="w-32 h-32 text-black font-bold text-2xl text-start"
          onClick={() => {
            setIsShifted(false);
            setTimeout(() => setSelectedContent("0"), 1000);
          }}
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
          <div>About Me</div>
        </div>
      </div>
      <div className="flex flex-col lg:flex-row w-full h-full gap-16 lg:gap-8 pb-8 ">
        <div className="basis-[40%] items-center justify-between flex gap-y-8 flex-col sm:flex-row lg:flex-col gap-x-8 lg:gap-x-0">
          <motion.div
            initial={{ y: initialYs }}
            whileInView={{ y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: cardAppearDuration, delay: 0 }}
            className="relative w-[80%] 2xl:w-[60%] flex flex-col items-center justify-end gap-y-4 py-4 shadow-md shadow-black bg-white outline-primary outline outline-4 rounded-xl pt-[8%]"
          >
            <motion.div
              initial={{ opacity: 0, scale: 1.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: cardAppearDuration, delay: 0.5 }}
              className="z-10 absolute top-[-30px] origin-bottom-right"
            >
              <Image
                src="/thumb_tack.png"
                width={68}
                height={72}
                alt="Nina Mindel"
              />
            </motion.div>
            <Image
              src="/nina-headshot.png"
              width={354}
              height={339}
              alt="Nina Mindel"
              className="w-[85%] "
            />
            <Image
              src="/handwritten-nina.png"
              width={320}
              height={57}
              alt="Nina Mindel"
              className="w-[70%]"
            />
          </motion.div>

          <div className="relative flex flex-row w-full sm:w-[80%] justify-center lg:h-[20%]">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: tapeUnfoldDuration,
                ease: "easeInOut",
                delay: 0 + 0.2,
              }}
              className="inline-block origin-left absolute top-[-12px] sm:top-[-15px] z-10"
            >
              <motion.div
                animate={
                  false
                    ? { translateY: "-150%", scale: 1.3, opacity: 0 }
                    : { translateY: 0, scale: 1.6, opacity: 1 }
                }
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="inline-block"
              >
                <Image
                  // style={{ scale: 0.5 }}
                  className="scale-50 sm:scale-75 lg:scale-100 xl:scale-125"
                  src="/tape.png"
                  alt="logo"
                  width={100}
                  height={200}
                />
              </motion.div>
            </motion.div>
            <motion.div
              initial={{ y: initialYs }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: cardAppearDuration, delay: 0 }}
              className="flex h-full py-4 gap-y-4 lg:gap-y-0 lg:py-0 px-4 sm:px-0 lg:px-8 items-center justify-between flex-row sm:flex-col lg:flex-row w-full bg-primary border-black border shadow-md shadow-black text-white font-bold text-5xl"
            >
              <div className="flex flex-col text-white text-sm sm:text-lg md:text-xl lg:text-md xl:text-xl 2xl:text-2xl items-start justify-center">
                <div>B.S., Human Centered Design</div>
                <div>Olin College of Engineering</div>
                <div>May 2026</div>
              </div>
              <Image
                src="/olin-logo.png"
                width={170}
                height={88}
                alt="Olin logo"
                // className="w-[170px] h-[88px]"
                className="w-[30%] sm:w-[45%] lg:w-[33%]"
              ></Image>
            </motion.div>
          </div>
        </div>

        <div className="basis-[60%] relative items-center flex flex-col h-full pb-8 sm:pb-0">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: tapeUnfoldDuration,
              ease: "easeInOut",
              delay: 0 + 0.2,
            }}
            className="inline-block origin-left absolute top-[-12px] sm:top-[-15px] z-10"
          >
            <motion.div
              animate={
                false
                  ? { translateY: "-150%", scale: 1.3, opacity: 0 }
                  : { translateY: 0, scale: 1.6, opacity: 1 }
              }
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="inline-block"
            >
              <Image
                // style={{ scale: 0.5 }}
                className="scale-50 sm:scale-75 lg:scale-100 xl:scale-125"
                src="/tape.png"
                alt="logo"
                width={100}
                height={200}
              />
            </motion.div>
          </motion.div>
          <motion.div
            initial={{ y: initialYs }}
            whileInView={{ y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: cardAppearDuration, delay: 0 }}
            className="bg-primary w-full h-full justify-center flex border-black border shadow-md shadow-black text-black font-semibold p-8 text-lg lg:text-3xl xl:text-4xl 2xl:text-5xl"
          >
            Hi, I'm Nina! I'm passionate about designing systems that prioritize
            accessibility and empower users of all abilities. I believe that
            great design starts with listening, which is why I've conducted over
            160 interviews on topics like orientation & mobility techniques for
            the blind, communication strategies for those who are deaf and hard
            of hearing, and the unique experiences of death doulas. I'm excited
            to apply my skills in user experience design and research to create
            solutions that truly meet people's needs.
          </motion.div>
        </div>
      </div>
    </>
  );
}
