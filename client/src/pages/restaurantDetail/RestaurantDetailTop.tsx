import React, { useState } from "react";
import InfoSvg from "../../assets/icons/InfoSvg";
import type { IRestaurantResponse } from "../../types";
import Modal from "./Modal";

type Props = {
  restaurant: IRestaurantResponse;
};

const RestaurantDetailTop: React.FC<Props> = ({ restaurant }) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <>
      <div className="flex items-center gap-3">
        <img
          src={restaurant?.image}
          alt="Restaurant image"
          className="w-[200px] h-[200px]"
        />

        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-medium">{restaurant.restaurant_name}</h1>

          <div className="flex gap-3 items-end">
            {!restaurant.free_delivery && (
              <span className="text-primary font-medium">Free Delivery</span>
            )}
            <p>Min. sepet tutarı 200 TL</p>
          </div>

          <div
            role="button"
            onClick={() => setIsOpen(true)}
            className="flex items-center gap-2 hover:cursor-pointer"
          >
            <InfoSvg width={20} height={20} />
            <p>About</p>
          </div>
        </div>
      </div>

      {isOpen && <Modal setIsOpen={setIsOpen} restaurant={restaurant} />}
    </>
  );
};

export default RestaurantDetailTop;
