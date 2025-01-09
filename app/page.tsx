"use client";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import HomeCard from "./components/HomeCard";
import { useRef, useState, useEffect } from "react";
import { Crimson_Text } from "next/font/google";

const crimsonText = Crimson_Text({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export default function Home() {
  // const delays = Array.from({ length: 7 }, () => Math.random() * 0.6);

  const delays = [
    0.3689941304808538, 0.08186425978894762, 0.010171132114838154,
    0.18628938768620332, 0.4543723256158352, 0.5398033912195236,
    0.11932311655708672,
  ];
  const rotateDirections = [
    "right",
    "right",
    "right",
    "left",
    "right",
    "right",
    "left",
  ];
  const initialYs = 40;
  const cardAppearDuration = 0.5;
  const tapeUnfoldDuration = 0.8;

  const mainCardRef = useRef(null);
  const { scrollYProgress: mainCardScroll } = useScroll({
    target: mainCardRef,
    offset: ["start end", "end start"],
  });

  const [isShifted, setIsShifted] = useState(false);
  const [hasShifted, setHasShifted] = useState(false);
  useEffect(() => {
    // Only scroll down if we *just* switched back to the first screen
    if (hasShifted) {
      window.scrollTo({
        top: document.body.scrollHeight,
        behavior: "smooth",
      });
    }
    setHasShifted(true);
  }, [isShifted]);

  const contentRef = useRef(null);
  useEffect(() => {
    function handleResize() {
      if (isShifted) {
        contentRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "end",
        });
      }
    }
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isShifted]);

  return (
    <html
      lang="en"
      className={`overflow-x-hidden ${isShifted ? "overflow-y-hidden" : ""}`}
    >
      <body
      // className={`${crimsonText.className} min-h-screen flex flex-col align-center w-[100vw] overflow-x-hidden bg-[url('/backtile.png')] bg-repeat`}
      >
        <motion.div
          // className={`w-[220vw] h-full bg-[url('/backtile.png')] bg-repeat`}
          className={`${crimsonText.className} min-h-screen flex flex-col align-center w-[220vw] overflow-x-hidden bg-[url('/backtile.png')] bg-repeat`}
          // className={`${crimsonText.className} h-[200vh] overflow-y-hidden flex flex-col align-center w-[220vw] overflow-x-hidden bg-[url('/backtile.png')] bg-repeat`}
          // className={`w-[220vw] h-full`}
          animate={{ x: isShifted ? "-110vw" : "-10vw" }}
          initial={{ x: "-10vw" }}
          transition={{ duration: 1.5, ease: "anticipate" }}
          style={{ fontFamily: "CrimsonText-Regular" }}
        >
          <div
            className={`w-screen h-screen flex flex-col items-center justify-center relative ml-[10vw] ${
              isShifted ? "" : ""
            }`}
            ref={mainCardRef}
          >
            <svg
              className="absolute top-[-15px] left-[-15px]"
              width="299"
              height="252"
              viewBox="0 0 299 252"
              fill="none"
              stroke="#90A2EB"
              strokeWidth={13}
              strokeLinecap="round"
            >
              <motion.path
                d="M278 6.5C278 6.5 202 65.1445 202 131C202 177.5 231.876 197.856 262.5 187.5C288.709 178.637 296.818 148.682 289.5 122C280.421 88.8951 244.147 80.9901 210 84.5C171.076 88.5009 149 115.5 135.5 151.5C122 187.5 111.867 245.5 56.5 245.5C7 245.5 6.5 213 6.5 213"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, ease: "easeInOut" }}
                className={"scale-75 lg:scale-100"}
              />
            </svg>
            <svg
              // className="absolute bottom-[-5vh] right-[-34px]"
              className="absolute bottom-[-5vh] right-0"
              width="271"
              height="362"
              viewBox="0 0 271 362"
              fill="none"
              stroke="#90A2EB"
              strokeWidth={13}
              strokeLinecap="square"
            >
              <motion.path
                d="M263.569 7.00082C208.202 7.00082 177.069 71.5008 163.569 107.501C150.069 143.501 127.993 170.5 89.0688 174.501C54.9214 178.011 18.648 170.106 9.56891 137.001C2.2513 110.319 10.3595 80.3637 36.5689 71.5008C67.1929 61.1451 97.0688 81.5008 97.0688 128.001C97.0688 217 53.5207 255 73 297.5C100.5 357.5 169 354.501 263.569 354.501"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, ease: "easeInOut" }}
                className={"scale-75 lg:scale-100 origin-bottom-right"}
              />
            </svg>

            <motion.div
              initial={{ rotateX: 0 }}
              animate={{ rotate: -4 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              style={{ transformOrigin: "center center" }}
              className="flex flex-col font-bold w-[73%] md:w-[600px]"
            >
              <div className="flex flex-row w-full justify-start relative">
                <div className="text-3xl sm:text-4xl md:text-5xl text-secondary font-[600] pl-4">
                  UX Portfolio
                </div>
                <div className="rotate-[30deg] absolute bottom-[-30px] right-[-30px] z-10 scale-[1.2] sm:scale-[1.5]">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: tapeUnfoldDuration,
                      ease: "easeInOut",
                      delay: 0.4,
                    }}
                    className="origin-left"
                  >
                    <Image
                      src="/tape.png"
                      alt="logo"
                      width={100}
                      height={200}
                    />
                  </motion.div>
                </div>
              </div>
              <div className="h-64 w-full bg-primary border-black border shadow-md shadow-black text-black flex flex-col justify-center items-center py-40">
                <div className="flex flex-col w-fit self-center justify-center items-start gap-y-2">
                  <div className="flex flex-col sm:flex-row sm:gap-x-4 text-6xl sm:text-7xl font-[700] text-primary">
                    <div>Nina</div>
                    <div>Mindel</div>
                  </div>
                  <div className="flex flex-row gap-[4px] sm:self-end text-2xl sm:text-3xl font-[600]0">
                    <div className="text-white bg-black px-[3px] rounded-md">
                      researcher
                    </div>
                    <div className="text-secondary">&</div>
                    <div className="text-white bg-black px-[3px] rounded-md">
                      designer
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-row w-full justify-end relative">
                <div className="rotate-[30deg] absolute top-[-30px] left-[-30px] z-10 scale-[1.2] sm:scale-[1.5]">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: tapeUnfoldDuration,
                      ease: "easeInOut",
                      delay: 0.7,
                    }}
                    className="origin-left"
                  >
                    <Image
                      src="/tape.png"
                      alt="logo"
                      width={100}
                      height={200}
                    />
                  </motion.div>
                </div>
                <div className="text-3xl sm:text-4xl md:text-5xl text-secondary font-[600] self-end pr-4">
                  2024
                </div>
              </div>
            </motion.div>
            <motion.div
              className="absolute bottom-8 flex flex-col items-center"
              style={{
                opacity: useTransform(mainCardScroll, [0.5, 0.6], [1, 0]),
              }}
            >
              <span className="text-secondary text-md font-[700] animate-bounce rounded-lg">
                Scroll Down
              </span>
              <ChevronDownIcon className="h-8 w-8 text-secondary animate-bounce" />
            </motion.div>
          </div>
          <div className="flex flex-row w-full h-screen ml-[10vw]">
            <div className="flex flex-col justify-center w-screen h-[80vh] sm:h-[100vh]">
              <div className="flex flex-row p-8 md:p-10 lg:p-20 gap-8 md:gap-10 lg:gap-20 w-full h-[70%] sm:h-[70%] lg:h-[100%]">
                <div className="flex flex-col gap-8 md:gap-10 lg:gap-20 flex-grow basis-1/3">
                  <HomeCard
                    setIsShifted={setIsShifted}
                    linkName="Nina Mindel"
                    type="square"
                    rotateDirection={rotateDirections[0]}
                    cardAppearDuration={cardAppearDuration}
                    tapeUnfoldDuration={tapeUnfoldDuration}
                    initialY={initialYs}
                    delay={delays[0]}
                    basis="basis-[80%]"
                  ></HomeCard>
                  <HomeCard
                    setIsShifted={setIsShifted}
                    linkName="resume"
                    type="square"
                    rotateDirection={rotateDirections[1]}
                    cardAppearDuration={cardAppearDuration}
                    tapeUnfoldDuration={tapeUnfoldDuration}
                    initialY={initialYs}
                    delay={delays[1]}
                    basis="basis-[20%]"
                  ></HomeCard>
                </div>

                <div className="flex flex-col gap-8 md:gap-10 lg:gap-20 flex-grow basis-1/3">
                  <HomeCard
                    setIsShifted={setIsShifted}
                    linkName="My Own Voice"
                    type="horizontal"
                    rotateDirection={rotateDirections[2]}
                    cardAppearDuration={cardAppearDuration}
                    tapeUnfoldDuration={tapeUnfoldDuration}
                    initialY={initialYs}
                    delay={delays[2]}
                  ></HomeCard>
                  <HomeCard
                    setIsShifted={setIsShifted}
                    linkName="Elementary Student Solutions"
                    type="horizontal"
                    rotateDirection={rotateDirections[3]}
                    cardAppearDuration={cardAppearDuration}
                    tapeUnfoldDuration={tapeUnfoldDuration}
                    initialY={initialYs}
                    delay={delays[3]}
                  ></HomeCard>
                  <HomeCard
                    setIsShifted={setIsShifted}
                    linkName="Mixed Methods Testing"
                    type="horizontal"
                    rotateDirection={rotateDirections[4]}
                    cardAppearDuration={cardAppearDuration}
                    tapeUnfoldDuration={tapeUnfoldDuration}
                    initialY={initialYs}
                    delay={delays[4]}
                  ></HomeCard>
                </div>

                <div className="flex flex-col gap-8 md:gap-10 lg:gap-20 flex-grow basis-1/3">
                  <HomeCard
                    setIsShifted={setIsShifted}
                    linkName="misc-nina"
                    type="square"
                    rotateDirection={rotateDirections[5]}
                    cardAppearDuration={cardAppearDuration}
                    tapeUnfoldDuration={tapeUnfoldDuration}
                    initialY={initialYs}
                    delay={delays[5]}
                  ></HomeCard>
                  <HomeCard
                    setIsShifted={setIsShifted}
                    linkName="resume"
                    type="square"
                    rotateDirection={rotateDirections[6]}
                    cardAppearDuration={cardAppearDuration}
                    tapeUnfoldDuration={tapeUnfoldDuration}
                    initialY={initialYs}
                    delay={delays[6]}
                  ></HomeCard>
                </div>
              </div>
            </div>
            <div
              className="w-screen h-full p-16 flex flex-col gap-16"
              ref={contentRef}
            >
              <div className="flex flex-row w-full h-32 gap-8">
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
                      <Image
                        src="/tape.png"
                        alt="logo"
                        width={100}
                        height={200}
                      />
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
                      <Image
                        src="/tape.png"
                        alt="logo"
                        width={100}
                        height={200}
                      />
                    </motion.div>
                  </div>
                  <div>About Me</div>
                </div>
              </div>
              <div className="flex flex-row w-full h-full gap-8">
                <div className="basis-[40%] flex-col items-center justify-between flex">
                  <div className="relative flex flex-col items-center justify-end gap-y-4 py-4 w-[60%] h-[65%] shadow-md shadow-black bg-white outline-primary outline outline-4 rounded-xl">
                    <Image
                      src="/thumb_tack.png"
                      width={68}
                      height={72}
                      alt="Nina Mindel"
                      className="z-10 absolute top-[-30px]"
                      // className="w-[85%]"
                    ></Image>
                    <Image
                      src="/nina-headshot.png"
                      width={354}
                      height={339}
                      alt="Nina Mindel"
                      className="w-[85%]"
                    ></Image>
                    <Image
                      src="/handwritten-nina.png"
                      width={320}
                      height={57}
                      alt="Nina Mindel"
                      className="w-[70%]"
                    ></Image>
                  </div>
                  <div className="relative flex flex-row w-full justify-center  h-[20%]">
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
                      className="gap-x-12 flex h-full px-12 items-center flex-row w-full bg-primary border-black border shadow-md shadow-black text-white font-bold text-5xl"
                    >
                      <div className="flex flex-col text-white text-2xl items-start justify-center">
                        <div>B.S., Human Centered Design</div>
                        <div>Olin College of Engineering</div>
                        <div>May 2026</div>
                      </div>
                      <Image
                        src="/olin-logo.png"
                        width={170}
                        height={88}
                        alt="Olin logo"
                        className="w-[170px] h-[88px]"
                      ></Image>
                    </motion.div>
                  </div>
                </div>

                <div className="basis-[60%] relative justify-center flex h-full">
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
                    className="bg-primary w-full h-full justify-center flex border-black border shadow-md shadow-black text-black font-semibold p-8 text-5xl"
                  >
                    Hi, I'm Nina! I'm passionate about designing systems that
                    prioritize accessibility and empower users of all abilities.
                    I believe that great design starts with listening, which is
                    why I've conducted over 160 interviews on topics like
                    orientation & mobility techniques for the blind,
                    communication strategies for those who are deaf and hard of
                    hearing, and the unique experiences of death doulas. I'm
                    excited to apply my skills in user experience design and
                    research to create solutions that truly meet people's needs.
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </body>
    </html>
  );
}
