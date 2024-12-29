"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Home() {
  // const delays = Array.from({ length: 7 }, () => Math.random() * 0.6);
  const delays = [
    0.3689941304808538, 0.08186425978894762, 0.010171132114838154,
    0.18628938768620332, 0.4543723256158352, 0.5398033912195236,
    0.11932311655708672,
  ];
  console.log(delays);
  const initialYs = 40;
  const duration = 0.5;

  return (
    <div
      className="w-full h-full bg-[url('/backtile4.png')] bg-repeat"
      style={{ fontFamily: "CrimsonText-Regular" }}
    >
      <div className="w-full h-screen flex flex-col items-center justify-center">
        <motion.div
          initial={{ scale: 5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          style={{ transformOrigin: "center center" }} // Ensures the div shrinks from its center
          className="flex flex-col font-bold w-3/4 md:w-[600px]"
        >
          <div className="rotate-[-4deg]">
            <div className="flex flex-row w-full justify-start relative">
              <div className="text-3xl sm:text-4xl md:text-5xl text-secondary font-[600] pl-4">
                UX Portfolio
              </div>
              <Image
                src="/tape.png"
                alt="logo"
                width={100}
                height={200}
                className="absolute bottom-[-50px] right-[-35px] rotate-[5deg]"
              />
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
              <Image
                src="/tape.png"
                alt="logo"
                width={100}
                height={200}
                className="absolute top-[-50px] left-[-35px] rotate-[5deg]"
              />
              <div className="text-3xl sm:text-4xl md:text-5xl text-secondary font-[600] self-end pr-4">
                2024
              </div>
            </div>
          </div>
        </motion.div>
      </div>
      {/* <div className="flex flex-row p-4 md:p-10 gap-8 md:gap-10 w-full h-[70vh] md:h-[100vh] text-3xl">
        <div className="flex flex-col gap-8 md:gap-10 flex-grow basis-1/3">
          <div className="flex items-center justify-center flex-grow basis-[80%] relative">
            <Image
              src="/tape.png"
              alt="logo"
              width={100}
              height={200}
              className="absolute top-[-38px] rotate-[-33deg] z-10"
            />
            <motion.div
              initial={{ y: initialYs }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: duration, delay: delays[0] }}
              className="bg-primary w-full h-full relative justify-center items-center flex"
            >
              <h1>About Nina!</h1>
            </motion.div>
          </div>
          <div className="flex items-center justify-center flex-grow basis-[20%] relative">
            <Image
              src="/tape.png"
              alt="logo"
              width={100}
              height={200}
              className="absolute top-[-38px] rotate-[-33deg] z-10"
            />
            <motion.div
              initial={{ y: initialYs }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: duration, delay: delays[1] }}
              className="bg-primary w-full h-full relative justify-center items-center flex"
            >
              <h1>LinkedIn</h1>
            </motion.div>
          </div>
        </div>

        <div className="flex flex-col gap-8 md:gap-10 flex-grow basis-1/3">
          <div className="flex items-center justify-center flex-grow relative">
            <Image
              src="/tape.png"
              alt="logo"
              width={100}
              height={200}
              className="absolute top-[-38px] rotate-[-33deg] z-10"
            />
            <motion.div
              initial={{ y: initialYs }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: duration, delay: delays[2] }}
              className="bg-primary w-full h-full relative justify-center items-center flex"
            >
              <h1>My Own Voice</h1>
            </motion.div>
          </div>
          <div className="flex items-center justify-center flex-grow relative">
            <Image
              src="/tape.png"
              alt="logo"
              width={100}
              height={200}
              className="absolute top-[-38px] rotate-[-33deg] z-10"
            />
            <motion.div
              initial={{ y: initialYs }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: duration, delay: delays[3] }}
              className="bg-primary w-full h-full relative justify-center items-center flex"
            >
              <h1>InCrediBuild</h1>
            </motion.div>
          </div>
          <div className="flex items-center justify-center flex-grow relative">
            <Image
              src="/tape.png"
              alt="logo"
              width={100}
              height={200}
              className="absolute top-[-38px] rotate-[-33deg] z-10"
            />
            <motion.div
              initial={{ y: initialYs }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: duration, delay: delays[4] }}
              className="bg-primary w-full h-full relative justify-center items-center flex"
            >
              <h1>Traverse Tech</h1>
            </motion.div>
          </div>
        </div>

        <div className="flex flex-col gap-8 md:gap-10 flex-grow basis-1/3">
          <div className="flex items-center justify-center flex-grow relative">
            <Image
              src="/tape.png"
              alt="logo"
              width={100}
              height={200}
              className="absolute top-[-38px] rotate-[-33deg] z-10"
            />
            <motion.div
              initial={{ y: initialYs }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: duration, delay: delays[5] }}
              className="bg-primary w-full h-full relative justify-center items-center flex"
            >
              <h1>Misc Nina</h1>
            </motion.div>
          </div>
          <div className="flex items-center justify-center flex-grow relative">
            <Image
              src="/tape.png"
              alt="logo"
              width={100}
              height={200}
              className="absolute top-[-38px] rotate-[-33deg] z-10"
            />
            <motion.div
              initial={{ y: initialYs }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: duration, delay: delays[6] }}
              className="bg-primary w-full h-full relative justify-center items-center flex"
            >
              <h1>Resume</h1>
            </motion.div>
          </div>
        </div>
      </div> */}
    </div>
  );
}
