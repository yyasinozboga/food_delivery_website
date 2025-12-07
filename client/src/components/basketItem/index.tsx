import React from "react";
import TrashSvg from "../../assets/icons/TrashSvg";
import PlusSvg from "../../assets/icons/PlusSvg";
import {
  useAddProductToCart,
  useRemoveProductFromCart,
} from "../../service/cart";
import type { ICart } from "../../types";
import MinusSvg from "../../assets/icons/MinusSvg";

type Props = {
  item: ICart["products"][0];
};

const BasketItem: React.FC<Props> = ({ item }) => {
  const { mutate } = useAddProductToCart();
  const { mutate: remove } = useRemoveProductFromCart();

  const { quantity, product } = item;

  const handleClick = (event: "add" | "remove") => {
    if (event === "add") {
      mutate({ product_id: product.id });
    } else {
      remove({ product_id: product.id, restaurant_id: product.restaurant_id });
    }
  };

  return (
    <div className="flex p-5">
      <img src={product.image} alt="Image" className="w-[100px]" />

      <div className="flex flex-col gap-2 text-sm">
        <h2>{product.name}</h2>

        <p className="text-xs">Peynir istemiyorum</p>

        <p>{product.price} TL</p>
      </div>

      <div className="quantity-container">
        <button onClick={() => handleClick("remove")} className="quantity-btn">
          {quantity > 1 ? <MinusSvg /> : <TrashSvg width={15} height={15} />}
        </button>

        <p className="font-medium">{quantity}</p>

        <button onClick={() => handleClick("add")} className="quantity-btn">
          <PlusSvg width={15} height={15} />
        </button>
      </div>
    </div>
  );
};

export default BasketItem;
