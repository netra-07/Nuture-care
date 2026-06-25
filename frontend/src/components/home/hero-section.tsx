"use client";

import Navbar from "./navbar";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <div
      className="w-full min-h-screen relative top-0 left-0 lg:bg-contain bg-cover bg-center bg-no-repeat lg:bg-repeat text-white"
      style={{
        backgroundImage: "url(/image.png)",
      }}
    >
      <Navbar />
      <div className="flex items-center justify-center lg:pt-72 pt-48 flex-col gap-4">
        <div className="flex items-center justify-center flex-col gap-3 text-center">
          <span className="text-4xl font-extrabold lg:text-7xl tracking-wide">
            Early Care. Better Health.
          </span>
          <span className="text-4xl font-extrabold lg:text-7xl tracking-wide">
            Brighter Futures.
          </span>
        </div>
        <div className="flex items-center justify-center flex-col text-white/30 xl:text-lg text-xs px-5 text-center">
          <span>Every child’s health today shapes tomorrow’s world.</span>
          <span>Track. Protect. Nurture. every child</span>
        </div>
      </div>

      <div className="flex items-center justify-center gap-8 mt-10 flex-col">
        {/* <div className="flex items-center justify-center gap-6 lg:flex-row flex-col">
          <Input
            className="lg:w-72 w-56 border text-xs lg:text-sm"
            placeholder="Search Child id "
          />
          <Button className="text-xs lg:text-sm">Search</Button>
        </div> */}
        <div className="text-white/30 gap-5 flex items-center text-xs lg:text-sm">
          <span>macOs 10.14+</span>
          <span>v10.0</span>
          <Button
            variant={"secondary"}
            className="text-red-400 text-xs lg:text-sm"
          >
            Beta
          </Button>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
