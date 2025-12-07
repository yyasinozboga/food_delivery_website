import React from "react";
import { Link } from "react-router";

type Props = {
  restaurant: {
    id: string;
    restaurant_name: string;
    image: string;
  };
};

const Restaurant: React.FC<Props> = ({ restaurant }) => {
  return (
    <Link
      to={`/restaurants/${restaurant.restaurant_name}`}
      state={{ id: restaurant.id }}
    >
      <div className="flex flex-col rounded-xl overflow-hidden cursor-pointer">
        <img
          src={restaurant.image}
          alt="Restaurant Image"
          className="w-[240px] max-[600px]:h-[130px] max-[900px]:h-[150px]"
        />

        <p className="text-white font-bold text-sm bg-primary py-4 text-center">
          {restaurant.restaurant_name}
        </p>
      </div>
    </Link>
  );
};

export default Restaurant;
