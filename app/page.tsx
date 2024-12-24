import Image from "next/image";
export default function Home() {
  return (
    <div className="w-full h-full bg-[url('/background.png')] bg-repeat bg-slate-500">
      <div className="w-full h-screen flex flex-col items-center justify-center">
        <div className="flex flex-col w-1/2 font-bold rotate-[-4deg]">
          <div className="flex flex-row w-full justify-start relative">
            <div className="text-3xl text-[#686AEA] font-[600] pl-4">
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
          <div className="h-64 w-full bg-[#CFD5F0] border-black border shadow-md shadow-black text-black flex flex-col justify-center">
            <div className="flex flex-col w-fit self-center">
              <div className="self-center text-7xl font-[700]">Nina Mindel</div>
              <div className="flex flex-row gap-[4px] self-end text-3xl font-[600]">
                <div className="text-white bg-[#566DA2] px-[3px] rounded-md">
                  researcher
                </div>
                <div className="text-[#566DA2]">&</div>
                <div className="text-white bg-[#566DA2] px-[3px] rounded-md">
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
            <div className="text-3xl text-[#686AEA] font-[600] self-end pr-4">
              2024
            </div>
          </div>
        </div>
      </div>
      {/* <div className="grid grid-cols-3 gap-10 p-10 w-full h-screen">
        <div className="grid gap-10">
          <div className="h- bg-red-200 flex items-center justify-center">
            About Nina!
          </div>
          <div className="h- bg-red-200 flex items-center justify-center">
            LinkedIn (yuck!)
          </div>
        </div>

        <div className="grid gap-10">
          <div className="h- bg-red-200 flex items-center justify-center">
            My Own Voice
          </div>
          <div className="h- bg-red-200 flex items-center justify-center">
            InCrediBuild
          </div>
          <div className="h- bg-red-200 flex items-center justify-center">
            Traverse Tech
          </div>
        </div>

        <div className="grid gap-10">
          <div className="h- bg-red-200 flex items-center justify-center">
            Misc Nina
          </div>
          <div className="h- bg-red-200  flex items-center justify-center">
            Resume
          </div>
        </div>
      </div> */}
      <div className="flex flex-row p-4 md:p-10 gap-4 md:gap-10 w-full h-[70vh] md:h-[100vh]">
        <div className="flex flex-col gap-4 md:gap-10 flex-grow basis-1/3">
          <div className="bg-red-200 flex items-center justify-center flex-grow basis-[80%]">
            About Nina!
          </div>
          <div className="bg-red-200 flex items-center justify-center flex-grow basis-[20%]">
            LinkedIn (yuck!)
          </div>
        </div>

        <div className="flex flex-col gap-4 md:gap-10 flex-grow basis-1/3">
          <div className="bg-red-200 flex items-center justify-center flex-grow">
            My Own Voice
          </div>
          <div className="bg-red-200 flex items-center justify-center flex-grow">
            InCrediBuild
          </div>
          <div className="bg-red-200 flex items-center justify-center flex-grow">
            Traverse Tech
          </div>
        </div>

        <div className="flex flex-col gap-4 md:gap-10 flex-grow basis-1/3">
          <div className="bg-red-200 flex items-center justify-center flex-grow">
            Misc Nina
          </div>
          <div className="bg-red-200 flex items-center justify-center flex-grow">
            Resume
          </div>
        </div>
      </div>
    </div>
  );
}
