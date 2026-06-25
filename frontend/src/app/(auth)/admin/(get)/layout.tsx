import ChildWelfareFooter from "@/components/home/footer";
import Navbar from "@/components/home/navbar";
import React from "react";

interface pageprops {
  children: React.ReactElement;
}

const Layout = ({ children }: pageprops) => {
  return (
    <div className="w-full flex flex-col ">
      <Navbar />
      {children}
      <ChildWelfareFooter />
    </div>
  );
};

export default Layout;
