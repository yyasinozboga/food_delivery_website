import React, { useEffect, useState } from "react";
import { useGetRestaurantById } from "../../service/restaurant";
import { useLocation } from "react-router";
import RestaurantDetailTop from "./RestaurantDetailTop";
import Food from "../../components/food";
import Basket from "./Basket";

const RestaurantDetailPage = () => {
  const { state } = useLocation();
  const { isPending, error, restaurant } = useGetRestaurantById(state.id);
  const [categories, setCategories] = useState<string[]>([]);

  // Generating categories from foods
  useEffect(() => {
    if (isPending) return;

    const unique = Array.from(
      new Set(restaurant?.foods.map((f) => f.category))
    );
    setCategories(unique);
  }, [isPending, restaurant?.id]);

  return (
    <div>
      {isPending ? (
        <h1>Loading...</h1>
      ) : error ? (
        <h1>{error.stack}</h1>
      ) : (
        restaurant && (
          <div className="w-[85%] mx-auto">
            <RestaurantDetailTop restaurant={restaurant} />

            <div className="flex gap-5">
              <div className="flex flex-col gap-10 flex-1">
                {categories.map((category) => (
                  <div key={category} className="flex flex-col gap-5">
                    <h1 className="font-medium text-3xl capitalize">
                      {category}
                    </h1>

                    <div className="grid grid-cols-2 gap-5">
                      {restaurant.foods.map(
                        (food) =>
                          food.category === category && (
                            <Food key={food.id} food={food} />
                          )
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <Basket restaurant_id={restaurant.id} />
            </div>
          </div>
        )
      )}
    </div>
  );
};

export default RestaurantDetailPage;
