import ChildWelfareFooter from "@/components/home/footer";
import Navbar from "@/components/home/navbar";
import ListHolder from "@/components/parent/list-holder";
import React from "react";

const Page = () => {
  return (
    <>
      <div>
        <Navbar />      
        <ListHolder />
        <ChildWelfareFooter />
      </div>
    </>
  );
};

export default Page;
