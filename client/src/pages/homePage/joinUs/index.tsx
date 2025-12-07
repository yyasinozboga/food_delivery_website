import React from "react";
import JoinUsImage1 from "../../../assets/images/Rectangle 9.png";
import JoinUsImage2 from "../../../assets/images/Rectangle 10.png";

const JoinUs = () => {
  return (
    <div className="w-[95%] lg:w-[85%] mx-auto my-10 flex gap-3 max-[600px]:flex-col">
      <div className="card join-us-sizes">
        <p className="join-us-subtitle">Earn more with lower fees</p>

        <img src={JoinUsImage1} alt="Image" className="size-full rounded-xl" />

        <div className="absolute bottom-5 start-10 z-10">
          <h3 className="text-primary max-[600px]:text-[13px]">
            Signup as a business
          </h3>
          <h1 className="max-[600px]:text-sm text-white font-bold text-4xl max-[1200px]:text-xl">
            Partner with us
          </h1>

          <button className="btn-primary mt-3">Get Started</button>
        </div>
      </div>

      <div className="card join-us-sizes">
        <p className="join-us-subtitle">Avail exclusive perks</p>

        <img src={JoinUsImage2} alt="Image" className="size-full rounded-xl" />

        <div className="absolute bottom-5 start-10 z-10">
          <h3 className="text-primary max-[600px]:text-[13px]">
            Signup as a rider
          </h3>
          <h1 className="max-[600px]:text-sm text-white font-bold text-4xl max-[1200px]:text-xl">
            Ride with us
          </h1>

          <button className="btn-primary mt-3">Get Started</button>
        </div>
      </div>
    </div>
  );
};

export default JoinUs;
