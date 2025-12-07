import React from "react";
import Category from "./Category";

const Categories = () => {
  return (
    <div className="w-[95%] lg:w-[85%] mx-auto flex flex-col gap-5">
      <h1 className="max-[450px]:text-xl font-bold text-3xl">
        Order.uk Popular Categories 🤩
      </h1>

      <div className="max-[750px]:grid-cols-2 max-[1500px]:grid-cols-3 grid grid-cols-6 gap-3">
        <Category />
        <Category />
        <Category />
        <Category />
        <Category />
        <Category />
      </div>
    </div>
  );
};

export default Categories;
