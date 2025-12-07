import React from "react";
import Restaurant from "./Restaurant";
import { Splide, SplideSlide } from "@splidejs/react-splide";
import type { IRestaurantResponse } from "../../types";

type Props = {
  title: string;
  restaurants: IRestaurantResponse[];
};

const Restaurants: React.FC<Props> = ({ title, restaurants }) => {
  return (
    <div className="flex flex-col gap-5 w-[85%] mx-auto my-10">
      <h1 className="font-bold text-3xl">{title}</h1>

      <Splide
        options={{
          arrows: false,
          drag: true,
          pagination: false,
          autoWidth: true,
          gap: 20,
          breakpoints: {
            600: {
              height: "190px",
            },
            950: {
              height: "200px",
            },
            1024: {
              height: "325px",
            },
          },
        }}
        tag="div"
      >
        {restaurants.map((restaurant) => (
          <SplideSlide key={restaurant.id}>
            <Restaurant
              restaurant={{ ...restaurant, image: restaurant.image! }}
            />
          </SplideSlide>
        ))}
      </Splide>
    </div>
  );
};

export default Restaurants;
