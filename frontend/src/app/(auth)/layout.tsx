import Navbar from "@/components/home/navbar";
import Image from "next/image";
import Link from "next/link";
import React from "react";

interface pageprops {
  children: React.ReactElement;
}

const Layout = ({ children }: pageprops) => {

  return (
    <div className="flex items-center justify-center min-h-screen relative">
     <Navbar />
      {children}
    </div>
  );
};

export default Layout;
