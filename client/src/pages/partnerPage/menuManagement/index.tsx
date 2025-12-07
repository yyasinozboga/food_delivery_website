import React, { useState } from "react";
import Modal from "./Modal";
import { useGetFoods } from "../../../service/food";
import MoreSvg from "../../../assets/icons/MoreSvg";

const MenuManagement = () => {
  const { isPending, error, foods } = useGetFoods();
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <div className="w-[80%]">
      <button
        onClick={() => setIsOpen(true)}
        className="absolute top-30 end-20 border border-primary text-primary py-2 px-5 rounded-full hover:cursor-pointer"
      >
        Create a new food
      </button>

      {isPending ? (
        <h1>Loading...</h1>
      ) : error ? (
        <h1>{error.message}</h1>
      ) : (
        foods &&
        foods.data && (
          <div className="grid grid-cols-2 gap-2">
            {foods.data.map((food) => (
              <div
                key={food.id}
                className="flex items-center justify-between border border-dark-gray rounded-xl p-3 relative"
              >
                <div className="flex flex-col gap-1">
                  <h2>{food.name}</h2>
                  <p>{food.price} TL</p>
                  <p className="line-clamp-2">{food.ingredients}</p>
                </div>

                <img
                  src={food.image as string}
                  alt={food.name}
                  className="w-[200px]"
                />

                <button className="absolute top-2 end-2 cursor-pointer">
                  <MoreSvg />
                </button>
              </div>
            ))}
          </div>
        )
      )}

      {isOpen && <Modal setIsOpen={setIsOpen} />}
    </div>
  );
};

export default MenuManagement;
