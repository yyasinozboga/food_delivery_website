import React from "react";
import type { IFood } from "../../types";
import PlusSvg from "../../assets/icons/PlusSvg";
import {
  useAddProductToCart,
  useGetCartByRestaurantId,
} from "../../service/cart";

type Props = {
  food: IFood;
};

const Food: React.FC<Props> = ({ food }) => {
  const { mutate } = useAddProductToCart();
  const { cart } = useGetCartByRestaurantId(food.restaurant_id);

  const handleClick = () => {
    mutate({ product_id: food.id, restaurant_id: food.restaurant_id });
  };

  // If product exits in cart get quantity
  const quantity = cart?.data.products.find(
    ({ product }) => product.id === food.id
  )?.quantity;

  return (
    <div className="flex items-center justify-between border border-dark-gray rounded-xl p-3 ">
      <div className="flex flex-col gap-3 w-[60%]">
        <h2 className="font-medium">{food.name}</h2>
        <p className="line-clamp-2 text-xs text-dark">{food.ingredients}</p>
        <p className="font-medium">{food.price} TL</p>
      </div>

      <div className="relative">
        <img
          src={food.image as string}
          alt={food.name}
          className="w-[200px] h-[150px]"
        />

        <button
          onClick={handleClick}
          className="absolute bottom-2 end-10 w-[35px] h-[35px] flex justify-center items-center bg-white rounded-full shadow-lg hover:cursor-pointer"
        >
          {quantity ? quantity : <PlusSvg width={23} height={23} />}
        </button>
      </div>
    </div>
  );
};

export default Food;
