import React from "react";
import Image from "next/image";

interface NextPrevInterface {
  selectedContent: number;
  setSelectedContent: React.Dispatch<React.SetStateAction<number>>;
}

export default function NextPrev({
  selectedContent,
  setSelectedContent,
}: NextPrevInterface) {
  return (
    <div className="flex flex-row gap-4 w-full justify-center">
      <button
        onClick={() => setSelectedContent((prev) => prev - 1)}
        className={`w-[33%] min-w-32 ${
          selectedContent === 0 ? "hidden" : ""
        } hover:cursor-[url('/pointer.svg')_10_10,_auto]`}
      >
        <div className="flex flex-col relative">
          <Image
            src="/prev.png"
            alt="next"
            width={320}
            height={104}
            className="inline w-full"
          ></Image>
          <h1 className="text-black text-3xl absolute top-[43%] left-[52%] transform -translate-x-1/2 -translate-y-1/2">
            Prev
          </h1>
        </div>
      </button>
      <button
        onClick={() =>
          setSelectedContent((prev) => {
            if (prev >= 2) return 2;
            return prev + 1;
          })
        }
        className={`w-[33%] min-w-32 ${
          selectedContent >= 2 ? "hidden" : ""
        } hover:cursor-[url('/pointer.svg')_10_10,_auto]`}
      >
        <div className="flex flex-col relative">
          <Image
            src="/next.png"
            alt="next"
            width={320}
            height={104}
            className="inline w-full"
          ></Image>
          <h1 className="text-black text-3xl absolute top-[43%] left-[48%] transform -translate-x-1/2 -translate-y-1/2">
            Next
          </h1>
        </div>
      </button>
    </div>
  );
}
