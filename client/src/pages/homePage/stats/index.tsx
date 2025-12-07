import React from "react";

const Stats = () => {
  return (
    <div className="bg-primary rounded-xl p-5 grid grid-cols-4 max-[1370px]:grid-cols-2 max-[745px]:grid-cols-1 max-[1370px]:divide-y-1 max-[1370px]:divide-x-0 divide-x-1 divide-dark-gray w-[85%] mx-auto place-items-center">
      <div className="text-center w-[300px] py-2">
        <h1 className="font-light text-[64px] text-white">546+</h1>
        <h2 className="font-bold text-2xl text-white">Registered Riders</h2>
      </div>

      <div className="text-center w-[300px] py-2">
        <h1 className="font-light text-[64px] text-white">789,900+</h1>
        <h2 className="font-bold text-2xl text-white">Orders Delivered</h2>
      </div>

      <div className="text-center w-[300px] py-2">
        <h1 className="font-light text-[64px] text-white">690+</h1>
        <h2 className="font-bold text-2xl text-white">Restaurants Partnered</h2>
      </div>

      <div className="text-center w-[300px] py-2">
        <h1 className="font-light text-[64px] text-white">17,457+</h1>
        <h2 className="font-bold text-2xl text-white">Food items</h2>
      </div>
    </div>
  );
};

export default Stats;
