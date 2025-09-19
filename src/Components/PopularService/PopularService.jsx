import React from "react";

const PopularService = () => {
  return (
    <div>
      <h1 className="text-4xl font-extrabold text-center my-20">
        Our Popular Service
      </h1>
      <div className="grid grid-cols-3 place-items-center space-y-20">
        <div className="bg-blue-200 text-center p-8 rounded-2xl">
          <img
            className="w-50 h-30"
            src="https://i.postimg.cc/MGsGNFtH/images-3.jpg"
          />
          <h1 className="font-bold mt-3">AI SERVICE</h1>
        </div>

        <div className="bg-green-200 text-center p-8 rounded-2xl">
          <img
            className="w-50 h-30"
            src="https://i.postimg.cc/B6VXLV1k/11-Online-Writing-Courses-Including-Freelance-Writing-Classes.jpg"
          />
          <h1 className="font-bold mt-3">ONLINE WRITING</h1>
        </div>

        <div className="bg-purple-200 text-center p-8 rounded-2xl">
          <img
            className="w-50 h-30"
            src="https://i.postimg.cc/hvmTSB3p/course-1663052056.jpg"
          />
          <h1 className="font-bold mt-3">WEB DEVELOPMENT</h1>
        </div>

        <div className="bg-yellow-200 text-center p-8 rounded-2xl">
          <img
            className="w-50 h-30"
            src="https://i.postimg.cc/tTYFMPd0/mobile-application-development-guidelines-riseuplabs.webp"
          />
          <h1 className="font-bold mt-3">APP DEVELOPMENT</h1>
        </div>

        <div className="bg-slate-200 text-center p-8 rounded-2xl">
          <img
            className="w-50 h-30"
            src="https://i.postimg.cc/FKKSYcBf/images-1.png"
          />
          <h1 className="font-bold mt-3">SEO</h1>
        </div>

        <div className="bg-red-200 text-center p-8 rounded-2xl">
          <img
            className="w-50 h-30"
            src="https://i.postimg.cc/SQYWL6NC/images-2.jpg"
          />
          <h1 className="font-bold mt-3">VIDEO EDITING</h1>
        </div>
      </div>
    </div>
  );
};

export default PopularService;
