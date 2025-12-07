import React from "react";
import HeroImage from "../../../assets/images/Hero.png";
import HeroImage2 from "../../../assets/images/Hero 2.png";
import Notification from "./Notification";
import NextPageSvg from "../../../assets/icons/NextPageSvg";

const Hero = () => {
  return (
    <div className="bg-gray max-[1700px]:h-[500px] max-[1335px]:h-[400px] h-[600px] w-[95%] md:w-[90%] lg:w-[85%] mx-auto rounded-xl border border-dark-gray-second flex relative max-[930px]:justify-center">
      <div className="w-xl flex flex-col gap-3 justify-center h-full pl-10 max-[930px]:w-full max-[930px]:items-center max-[930px]:pl-0">
        <p className="text-sm">Order Restaurant food, takeaway and groceries</p>

        <h1 className="font-bold 2xl:text-6xl max-[1550px]:text-4xl max-[1550px]:w-sm max-[930px]:w-auto max-[930px]:text-5xl max-[930px]:text-center max-[700px]:text-4xl">
          Feast Your Senses,{" "}
          <span className="text-primary">Fast and Fresh</span>
        </h1>

        <div className="flex flex-col gap-2 mt-5 max-[930px]:w-2xl max-[930px]:items-center">
          <p className="text-sm">Enter a postcode to see what we deliver</p>

          <div className="hero-input-container">
            <input
              type="text"
              placeholder="e.g. EC4R 3TE"
              className="hero-input"
            />
            <button className="hero-btn max-[440px]:hidden block">
              Search
            </button>

            <button className="hero-btn !w-[45px] !h-[45px] !px-0 max-[440px]:flex justify-center items-center hidden">
              <NextPageSvg />
            </button>
          </div>
        </div>
      </div>

      <div className="flex max-[930px]:hidden">
        <img
          src={HeroImage}
          alt="Image"
          className="absolute bottom-0 z-20 end-90 max-[1700px]:end-80 max-[1700px]:w-[650px] max-[1335px]:w-[550px] max-[1335px]:end-65 max-[1200px]:end-35 max-[1000px]:end-25"
        />

        <img
          src={HeroImage2}
          alt="Image"
          className="absolute bottom-0 z-10 end-60 max-[1335px]:end-50 max-[1700px]:w-[300px] max-[1335px]:w-[250px] max-[1200px]:hidden"
        />

        <div className="h-[95%] absolute end-0 bottom-0 max-[1335px]:w-[400px] max-[1700px]:w-[500px] w-[600px] bg-primary rounded-tl-[50%] max-[1335px]:rounded-tl-[60%] rounded-br-xl max-[1000px]:w-[380px] max-[1000px]:rounded-tl-[60%]">
          <Notification
            title="We’ve Received your order!"
            text="Awaiting Restaurant acceptance"
            style="top-20 end-40 max-[1700px]:end-30 max-[1335px]:top-10 max-[1335px]:end-25 max-[1000px]:end-15"
          />

          <Notification
            title="Order Accepted! "
            text="Your order will be delivered shortly"
            style="top-60 end-10 max-[1700px]:top-55 max-[1335px]:top-40 max-[1000px]:end-5"
          />

          <Notification
            title="Your rider's nearby 🎉"
            text="They're almost there - get ready!"
            style="bottom-20 end-20 max-[1700px]:bottom-5 max-[1000px]:end-10"
          />
        </div>
      </div>
    </div>
  );
};

export default Hero;
