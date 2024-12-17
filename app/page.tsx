import Image from "next/image";

export default function Home() {
  return (
    <div className="w-full h-full bg-[url('/background.png')] bg-repeat bg-slate-500">
      <div className="w-full h-screen flex flex-col items-center justify-center">
        <div className="flex flex-col w-1/2 bg-purple-500">
          <div>UX Portfolio</div>
          <div className="h-64 w-full bg-red-500 flex flex-col">
            <div>Nina Mindel</div>
            <div className="flex flex-row gap-2">
              <div>researcher</div>
              <div>&</div>
              <div>designer</div>
            </div>
          </div>
          <div className="self-end pr-4">2024</div>
        </div>
      </div>
      <div className="w-full h-screen flex flex-col items-center justify-center">
        <div className="w-10/12 h-96 bg-red-500"></div>
      </div>
    </div>
  );
}
