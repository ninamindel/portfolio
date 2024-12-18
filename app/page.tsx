export default function Home() {
  return (
    <div className="w-full h-full bg-[url('/background.png')] bg-repeat bg-slate-500">
      <div className="w-full h-screen flex flex-col items-center justify-center">
        <div
          className="flex flex-col w-1/2 text-white"
          style={{ fontFamily: "CrimsonText-Regular" }}
        >
          <div>UX Portfolio</div>
          <div className="h-64 w-full bg-red-200 text-black flex flex-col justify-center">
            <div className="self-center">Nina Mindel</div>
            <div className="flex flex-row gap-2 self-end">
              <div>researcher</div>
              <div>&</div>
              <div>designer</div>
            </div>
          </div>
          <div className="self-end pr-4">2024</div>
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
