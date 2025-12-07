import React from "react";
import CategoryImage from "../../../assets/images/Rectangle 13.png";

const Category = () => {
  return (
    <div className="overflow-hidden rounded-xl cursor-pointer">
      <img
        src={CategoryImage}
        alt="Category Image"
        className="h-[200px] w-full"
      />

      <div className="py-2 pl-4 bg-gray-second border-b border-x border-dark-gray rounded-b-xl">
        <h3 className="font-bold text-lg">Burgers & Fast food</h3>
        <p className="text-primary text-sm">21 Restaurants</p>
      </div>
    </div>
  );
};

export default Category;
