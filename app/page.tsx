"use client";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import HomeCard from "./components/HomeCard";
import { useRef } from "react";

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

  return (
    <div
      className="w-full h-full bg-[url('/backtile.png')] bg-repeat"
      style={{ fontFamily: "CrimsonText-Regular" }}
    >
      <div
        className="w-full h-screen flex flex-col items-center justify-center"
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
                <Image src="/tape.png" alt="logo" width={100} height={200} />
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
                <div className="text-white bg-secondary px-[3px] rounded-md">
                  researcher
                </div>
                <div className="text-secondary">&</div>
                <div className="text-white bg-secondary px-[3px] rounded-md">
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
                <Image src="/tape.png" alt="logo" width={100} height={200} />
              </motion.div>
            </div>
            <div className="text-3xl sm:text-4xl md:text-5xl text-secondary font-[600] self-end pr-4">
              2024
            </div>
          </div>
        </motion.div>
        <motion.div
          className="absolute bottom-8 flex flex-col items-center"
          style={{ opacity: useTransform(mainCardScroll, [0.5, 0.6], [1, 0]) }}
        >
          <span className="text-secondary text-md font-[700] animate-bounce rounded-lg">
            Scroll Down
          </span>
          <ChevronDownIcon className="h-8 w-8 text-secondary animate-bounce" />
        </motion.div>
      </div>
      <div className="flex flex-col justify-center w-full h-[80vh] sm:h-[100vh]">
        <div className="flex flex-row p-8 md:p-10 lg:p-20 gap-8 md:gap-10 lg:gap-20 w-full h-[70%] sm:h-[70%] lg:h-[100%]">
          <div className="flex flex-col gap-8 md:gap-10 lg:gap-20 flex-grow basis-1/3">
            <HomeCard
              linkName="about"
              type="square"
              rotateDirection={rotateDirections[0]}
              cardAppearDuration={cardAppearDuration}
              tapeUnfoldDuration={tapeUnfoldDuration}
              initialY={initialYs}
              delay={delays[0]}
              basis="basis-[80%]"
            >
              <h1 className="text-center">About Nina</h1>
            </HomeCard>
            <HomeCard
              linkName="linkedIn"
              type="square"
              rotateDirection={rotateDirections[1]}
              cardAppearDuration={cardAppearDuration}
              tapeUnfoldDuration={tapeUnfoldDuration}
              initialY={initialYs}
              delay={delays[1]}
              basis="basis-[20%]"
            >
              <h1 className="text-center">LinkedIn</h1>
            </HomeCard>
          </div>

          <div className="flex flex-col gap-8 md:gap-10 lg:gap-20 flex-grow basis-1/3">
            <HomeCard
              linkName="my-own-voice"
              type="horizontal"
              rotateDirection={rotateDirections[2]}
              cardAppearDuration={cardAppearDuration}
              tapeUnfoldDuration={tapeUnfoldDuration}
              initialY={initialYs}
              delay={delays[2]}
            >
              <h1 className="text-center">My Own Voice</h1>
            </HomeCard>
            <HomeCard
              linkName="incredibuild"
              type="horizontal"
              rotateDirection={rotateDirections[3]}
              cardAppearDuration={cardAppearDuration}
              tapeUnfoldDuration={tapeUnfoldDuration}
              initialY={initialYs}
              delay={delays[3]}
            >
              <h1 className="text-center">InCrediBuild</h1>
            </HomeCard>
            <HomeCard
              linkName="traverse-tech"
              type="horizontal"
              rotateDirection={rotateDirections[4]}
              cardAppearDuration={cardAppearDuration}
              tapeUnfoldDuration={tapeUnfoldDuration}
              initialY={initialYs}
              delay={delays[4]}
            >
              <h1 className="text-center">Traverse Tech</h1>
            </HomeCard>
          </div>

          <div className="flex flex-col gap-8 md:gap-10 lg:gap-20 flex-grow basis-1/3">
            <HomeCard
              linkName="misc-nina"
              type="square"
              rotateDirection={rotateDirections[5]}
              cardAppearDuration={cardAppearDuration}
              tapeUnfoldDuration={tapeUnfoldDuration}
              initialY={initialYs}
              delay={delays[5]}
            >
              <h1 className="text-center">Misc Nina</h1>
            </HomeCard>
            <HomeCard
              linkName="resume"
              type="square"
              rotateDirection={rotateDirections[6]}
              cardAppearDuration={cardAppearDuration}
              tapeUnfoldDuration={tapeUnfoldDuration}
              initialY={initialYs}
              delay={delays[6]}
            >
              <h1 className="text-center">Resume</h1>
            </HomeCard>
          </div>
        </div>
      </div>
    </div>
  );
}
