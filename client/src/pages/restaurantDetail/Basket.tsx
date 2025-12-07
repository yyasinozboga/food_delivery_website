import React, { useEffect, useRef, useState } from "react";
import { useGetCartByRestaurantId } from "../../service/cart";
import BasketItem from "../../components/basketItem";

type Props = {
  restaurant_id: string;
};

const Basket: React.FC<Props> = ({ restaurant_id }) => {
  const [isBottom, setIsBottom] = useState<boolean>(false);
  const divRef = useRef<HTMLDivElement | null>(null);
  const detailsRef = useRef<HTMLDivElement | null>(null);
  const { isPending, error, cart } = useGetCartByRestaurantId(restaurant_id);

  //! Detecting scroll to bottom
  useEffect(() => {
    const handleScroll = () => {
      const div = divRef.current;
      const isAtBottom =
        Math.ceil(div!.scrollTop + div!.clientHeight) >= div!.scrollHeight;

      if (isAtBottom) {
        setIsBottom(true);
      } else {
        setIsBottom(false);
      }
    };

    const div = divRef.current;
    div?.addEventListener("scroll", handleScroll);

    return () => div?.removeEventListener("scroll", handleScroll);
  }, [divRef?.current]);

  // Clicked details scroll handler
  const handleClick = () => {
    // Scroll to details section
    divRef.current?.scrollTo({
      top: detailsRef.current?.offsetTop,
      behavior: "smooth",
    });

    // Add and remove highlight effect
    setTimeout(() => {
      detailsRef.current?.classList.add("bg-primary/10");
    }, 500);

    setTimeout(() => {
      detailsRef.current?.classList.remove("bg-primary/10");
    }, 1000);
  };

  return (
    <aside className="basket">
      <h2 className="text-lg font-medium mb-2 pt-5 pl-5">Products</h2>

      {isPending ? (
        <h1>Loading...</h1>
      ) : error ? (
        <h1>{error.stack}</h1>
      ) : cart && cart.data && cart.data.products.length > 0 ? (
        <div ref={divRef} className="products-list">
          <div className="grid grid-cols-1 divide-y-1 divide-dark-gray-second">
            {cart.data.products.map(({ product, quantity }) => (
              <BasketItem key={product.id} item={{ product, quantity }} />
            ))}
          </div>

          <div
            ref={detailsRef}
            className="p-5 transition-colors duration-300 ease-in-out flex flex-col gap-2 border-t border-t-dark-gray-second"
          >
            <div className="flex items-center justify-between text-sm">
              <p>Total</p>
              <p>305 TL</p>
            </div>

            <div className="flex items-center justify-between text-sm">
              <p>Delivery Fee</p>
              <p>Free</p>
            </div>

            <div className="flex items-center justify-between text-sm">
              <p>Service Fee</p>
              <p>5,99 TL</p>
            </div>
          </div>
        </div>
      ) : (
        <h1 className="pl-5">There is no product</h1>
      )}

      <div
        className={`mt-auto flex flex-col gap-2 p-5 transition-shadow duration-200 ease-in-out ${
          !isBottom && "shadow-[0_0px_24px_rgba(0,0,0,0.20)]"
        }`}
      >
        <div className="flex items-center justify-between">
          <h2>
            Total{" "}
            <span className="text-xs text-dark-gray-second">
              (including fees and taxes)
            </span>
          </h2>
          <p>310 TL</p>
        </div>

        <u className="cursor-pointer" role="button" onClick={handleClick}>
          Details
        </u>

        <button className="checkout-btn">Checkout</button>
      </div>
    </aside>
  );
};

export default Basket;
