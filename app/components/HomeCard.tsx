import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useState, useRef, useEffect } from "react";

interface HomeCardProps {
  setSelectedContent: React.Dispatch<React.SetStateAction<string>>;
  setIsShifted: React.Dispatch<React.SetStateAction<boolean>>;
  linkName: string;
  type: string;
  rotateDirection: string;
  cardAppearDuration: number;
  tapeUnfoldDuration: number;
  initialY: number;
  delay: number;
  basis?: string;
  picture?: string;
}

export default function HomeCard({
  setSelectedContent,
  setIsShifted,
  linkName,
  type,
  rotateDirection,
  cardAppearDuration,
  tapeUnfoldDuration,
  initialY,
  delay,
  basis,
}: HomeCardProps) {
  const divRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const divRefVar = divRef.current;
    if (divRefVar) {
      setHeight(divRefVar.offsetHeight);

      // Optional: Use ResizeObserver to update height when it changes
      const resizeObserver = new ResizeObserver((entries) => {
        for (const entry of entries) {
          setHeight((entry.target as HTMLElement).offsetHeight);
        }
      });

      resizeObserver.observe(divRefVar);

      return () => {
        if (divRefVar) {
          resizeObserver.unobserve(divRefVar);
        }
      };
    }
  }, []);

  const [isHovered, setIsHovered] = useState(false);
  return (
    <button
      onClick={() => {
        if (type === "link") {
          if (linkName === "LinkedIn") {
            window.open("https://www.linkedin.com/in/ninamindel/", "_blank");
          } else {
            window.open(
              "/NinaMindel-resume.pdf",
              "_blank",
              "noopener,noreferrer"
            );
          }
        }
        setIsShifted(true);
        setSelectedContent(linkName);
      }}
      className={`flex items-center justify-center flex-grow relative ${basis}`}
    >
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{
          duration: tapeUnfoldDuration,
          ease: "easeInOut",
          delay: delay + 0.2,
        }}
        className="inline-block origin-left absolute top-[-12px] sm:top-[-15px] z-10"
      >
        <motion.div
          animate={
            isHovered
              ? { translateY: "-150%", scale: 1.3, opacity: 0 }
              : { translateY: 0, scale: 1, opacity: 1 }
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
        onHoverStart={() => {
          setIsHovered(true);
        }}
        onHoverEnd={() => {
          setIsHovered(false);
        }}
        style={{
          cursor: isHovered ? `url("/pointer.svg") 10 10, auto` : "default",
        }}
        animate={
          isHovered
            ? { scale: 1.1, rotate: rotateDirection === "right" ? 4 : -4 }
            : { scale: 1, rotate: 0 }
        }
        transition={{ delay: 0.2 }}
        className="w-full h-full"
      >
        <motion.div
          ref={divRef}
          initial={{ y: initialY }}
          whileInView={{ y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: cardAppearDuration, delay: delay }}
          className="bg-primary w-full h-full flex flex-col items-end justify-end border-black border shadow-md shadow-black overflow-hidden"
        >
          {type === "horizontal" ? (
            <>
              <motion.h1
                initial={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  x: "-50%",
                  y: "-50%",
                }}
                animate={
                  isHovered
                    ? { top: "0%", left: "0%", x: "20%", y: "25%", scale: 1 }
                    : {
                        top: "50%",
                        left: "50%",
                        x: "-50%",
                        y: "-50%",
                        scale: 2,
                      }
                }
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="text-white font-bold text-center text-[0.5rem] sm:text-[0.5rem] md:text-md lg:text-xl px-2"
              >
                {linkName}
              </motion.h1>

              <div className="relative w-10/12 h-full">
                {linkName === "My Own Voice" ? (
                  <motion.img
                    src="/my-own-voice-cover.png"
                    alt="Cat 1"
                    width={659}
                    height={528}
                    className="absolute bottom-0 w-full rounded-tl-lg"
                    initial={{ opacity: 1, y: "100%", x: "50%" }}
                    animate={
                      isHovered
                        ? { y: `calc(120% - ${height}px)`, x: "0%" }
                        : { y: "100%", x: "50%" }
                    }
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                  />
                ) : linkName === "Bespoke Student Solutions" ? (
                  <motion.img
                    src="/bespoke-student-solutions-cover.png"
                    alt="Cat 1"
                    width={515}
                    height={387}
                    className="absolute bottom-0 w-full rounded-tl-lg"
                    initial={{ opacity: 1, y: "100%", x: "50%" }}
                    animate={
                      isHovered
                        ? { y: `calc(120% - ${height}px)`, x: "0%" }
                        : { y: "100%", x: "50%" }
                    }
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                  />
                ) : linkName === "Mixed Methods Testing" ? (
                  <motion.img
                    src="/mixed-methods-testing-cover.png"
                    alt="Cat 1"
                    width={445}
                    height={277}
                    className="absolute bottom-0 w-full rounded-tl-lg"
                    initial={{ opacity: 1, y: "100%", x: "50%" }}
                    animate={
                      isHovered
                        ? { y: `calc(125% - ${height}px)`, x: "0%" }
                        : { y: "100%", x: "50%" }
                    }
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                  />
                ) : null}
              </div>
            </>
          ) : type === "vertical" ? (
            <>
              <motion.h1
                initial={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  x: "-50%",
                  y: "-50%",
                }}
                animate={
                  false
                    ? { top: "0%", left: "0%", x: "20%", y: "25%", scale: 1 }
                    : {
                        top: "15%",
                        left: "50%",
                        x: "-50%",
                        y: "-50%",
                        scale: 2,
                      }
                }
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="text-white text-[0.5rem] sm:text-[1rem] lg:text-2xl xl:text-3xl px-2 font-bold"
              >
                {linkName}
              </motion.h1>
              <Image
                src="/paperclip.svg"
                width={195}
                height={51}
                alt="paperclip"
                className="absolute top-[60%] left-[-6px] -translate-y-1/2 z-10 w-1/4"
              ></Image>
              <Image
                src="/polaroid.png"
                width={553}
                height={628}
                alt="paperclip"
                className="absolute top-[60%] -translate-y-1/2 left-[45%] -translate-x-1/2 w-[60%] rotate-[-5deg]"
              ></Image>
            </>
          ) : linkName === "Extra Projects" ? (
            <>
              <motion.h1
                initial={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  x: "-50%",
                  y: "-50%",
                }}
                // animate={
                //   isHovered
                //     ? { top: "0%", left: "0%", x: "20%", y: "25%", scale: 1 }
                //     : {
                //         top: "50%",
                //         left: "50%",
                //         x: "-50%",
                //         y: "-50%",
                //         scale: 2,
                //       }
                // }
                // transition={{ duration: 0.5, ease: "easeInOut" }}
                // className="text-white font-bold text-center text-[0.5rem] sm:text-[1rem] lg:text-3xl px-2"
                className="text-white font-bold text-center text-lg sm:text-3xl md:text-5xl xl:text-7xl px-2"
              >
                {linkName}
              </motion.h1>
              {/* <div className="relative w-10/12 h-full">
                <motion.img
                  src="/cat1.jpg"
                  alt="Cat 1"
                  width={16}
                  height={9}
                  className="absolute bottom-0 w-full rounded-l-full origin-bottom-right"
                  initial={{ opacity: 1, y: "-10%", x: "0%", rotate: 90 }}
                  animate={
                    isHovered
                      ? { y: "-10%", x: "10%", rotate: 14 }
                      : { y: "-10%", x: "10%", rotate: 90 }
                  }
                  transition={{ duration: 0.5, ease: "easeInOut", delay: 0.1 }}
                />
                <motion.img
                  src="/cat2.jpg"
                  alt="Cat 2"
                  width={16}
                  height={9}
                  className="absolute bottom-0 w-full rounded-l-full origin-bottom-right"
                  initial={{ opacity: 1, y: "20%", x: "0%", rotate: 90 }}
                  animate={
                    isHovered
                      ? { y: "20%", x: "5%", rotate: 8 }
                      : { y: "20%", x: "5%", rotate: 90 }
                  }
                  transition={{ duration: 0.5, ease: "easeInOut", delay: 0.1 }}
                />
                <motion.img
                  src="/cat3.jpeg"
                  alt="Cat 3"
                  width={16}
                  height={9}
                  className="absolute bottom-0 w-full rounded-l-full origin-bottom-right"
                  initial={{ opacity: 1, y: "50%", x: "0%", rotate: 90 }}
                  animate={
                    isHovered
                      ? { y: "50%", x: "0%", rotate: 2 }
                      : { y: "50%", x: "0%", rotate: 90 }
                  }
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                />
              </div> */}
            </>
          ) : type === "link" ? (
            <div
              className="w-full h-full"
              style={{
                cursor: isHovered
                  ? `url("/pointer.svg") 10 10, auto`
                  : "default",
              }}
            >
              <h1 className="text-white text-md md:text-4xl lg:text-5xl font-bold absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                {linkName}
              </h1>
            </div>
          ) : null}
        </motion.div>
      </motion.div>
    </button>
  );
}
