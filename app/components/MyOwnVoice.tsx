"use client";
import React from "react";
import Image from "next/image";
import { delay, motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import NextPrev from "./NextPrev";

export default function MyOwnVoice() {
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
        <div className="bg-primary relative min-h-24 w-full border-black border shadow-md shadow-black text-white font-bold text-3xl sm:text-5xl flex items-center justify-center">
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
                After brainstorming and testing various approaches, we
                discovered that relating voice characteristics to dogs resonated
                most with the community. Dogs have distinct, recognizable
                personalities that aren't confined by gender or age but are
                still relatable and easy to imagine. We built our app around
                this concept, allowing users to select voices inspired by these
                characteristics while also enabling further customization of
                pace, volume, and other attributes. By keeping the experience
                inclusive and user-centered, we aimed to provide a tool that
                empowers individuals to create a voice that authentically
                represents them.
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
                  To ensure our solution met the needs of the community, we
                  spoke with a deaf woman and a disability accommodations
                  manager at a large tech company. These conversations
                  underscored the complexity of creating an inclusive voice
                  personalization tool. For example, voices are often described
                  using characteristics like pitch, age, and gender—attributes
                  that may not align with everyone's identity or experience. We
                  wanted to avoid alienating users by imposing traditional
                  labels, especially for individuals who don't identify with
                  these binaries or who lack sensory experience with pitch or
                  tone. This challenge forced us to rethink how to describe and
                  design voice customization in a way that felt both inclusive
                  and accessible.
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
                  At the MIT Disability Hackathon, our team was inspired by the
                  story of Jon Mowl, the "Man of a Thousand Voices," a deaf
                  individual who uses ASL interpreters to communicate with
                  hearing people. This story highlighted the lack of
                  personalized voice solutions for deaf, hard of hearing, and
                  mute individuals when interpreters aren't available. We
                  realized how empowering it could be to give people the ability
                  to create a voice that truly reflects their identity, leading
                  us to explore how to make a more inclusive and personalized
                  voice experience.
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
                width: 1032,
                height: 1244,
                text: "",
                widthP: "w-[90%]",
              },
              {
                src: "/mixed-methods-testing2.png",
                width: 539,
                height: 474,
                text: "Me post-interview with Lisa Chiango, an assistive tech specialist, who is DeafBlind. She shared so many experiences with me of being in the DeafBlind community and tips for AT.",
                widthP: "w-[95%]",
              },
              {
                src: "/mixed-methods-testing3.png",
                width: 1182,
                height: 1386,
                text: "",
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
                {item.text && (
                  <div className="w-full relative text-xl xl:text-2xl 2xl:text-xl">
                    <div className="absolute text-center text-black font-bold z-10">
                      {item.text}
                    </div>
                    <div className=" text-center text-white font-bold stroked-text">
                      {item.text}
                    </div>
                  </div>
                )}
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
