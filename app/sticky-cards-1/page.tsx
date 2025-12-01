import React from "react";
import StickyCards1 from "./components/StickyCards1";

const page = () => {
  return (
    <div>
      <section className="text-white bg-black w-full h-[100svh] flex justify-center items-center text-center">
        <h1 className="text-3xl">TITLE</h1>
      </section>

    <StickyCards1 />

      <section className="text-white bg-black w-full h-[100svh] flex justify-center items-center text-center">
        <h1 className="text-3xl">ENDING</h1>
      </section>
    </div>
  );
};

export default page;
