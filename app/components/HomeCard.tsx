import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";
import Link from "next/link";

interface HomeCardProps {
  children: React.ReactNode;
  linkName: string;
  rotateDirection: string;
  cardAppearDuration: number;
  tapeUnfoldDuration: number;
  initialY: number;
  delay: number;
  basis?: string;
}

export default function HomeCard({
  children,
  linkName,
  rotateDirection,
  cardAppearDuration,
  tapeUnfoldDuration,
  initialY,
  delay,
  basis,
}: HomeCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  console.log(isHovered);
  return (
    <Link
      href={`/${linkName}`}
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
              ? { translateY: "-140%", scale: 1.3 }
              : { translateY: 0, scale: 1 }
          }
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="inline-block"
        >
          <Image
            // style={{ scale: 0.5 }}
            className="scale-50 sm:scale-75 lg:scale-100"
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
        animate={
          isHovered
            ? { scale: 1.1, rotate: rotateDirection === "right" ? 4 : -4 }
            : { scale: 1, rotate: 0 }
        }
        transition={{ delay: 0.2 }}
        className="w-full h-full"
      >
        <motion.div
          initial={{ y: initialY }}
          whileInView={{ y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: cardAppearDuration, delay: delay }}
          className="bg-primary w-full h-full justify-center items-center flex border-black border shadow-md shadow-black p-2"
        >
          {children}
        </motion.div>
      </motion.div>
    </Link>
  );
}
