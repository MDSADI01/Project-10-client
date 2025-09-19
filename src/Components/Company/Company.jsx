import React from "react";
import Marquee from "react-fast-marquee";

const Company = () => {
  return (
    <div className="my-40">
      <h1 className="text-4xl font-extrabold text-center">
        Our Associated Companies
      </h1>
      <Marquee direction="right" speed={50}>
        <div className="flex justify-center items-center my-10">
          <div className="mr-70">
            <img
              className="w-30"
              src="https://i.postimg.cc/vDF3GDPq/linkedin-logo-linkedin-logo-transparent-linkedin-icon-transparent-free-free-png.webp"
            />
          </div>
          <div className="mr-70">
            <img
              className="w-30"
              src="https://i.postimg.cc/yNpqsX0L/Upwork-Logo-svg.png"
            />
          </div>
          <div className="mr-70">
            <img
              className="w-30"
              src="https://i.postimg.cc/vHFJYm6w/software-icon-1723633568.webp"
            />
          </div>
          <div className="mr-70">
            <img
              className="w-30"
              src="https://i.postimg.cc/sxFNgnx4/images.png"
            />
          </div>
        </div>
      </Marquee>
    </div>
  );
};

export default Company;
