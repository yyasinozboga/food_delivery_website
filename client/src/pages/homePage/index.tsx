import React from "react";
import Hero from "./hero";
import Deals from "./deals";
import Categories from "./categories";
import Restaurants from "../../components/restaurants";
import PromoSection from "./promoSection";
import JoinUs from "./joinUs";
import Info from "./info";
import Stats from "./stats";
import { useGetRestaurants } from "../../service/restaurant";

const HomePage = () => {
  const { restaurants } = useGetRestaurants();

  return (
    <div>
      <Hero />

      <Deals />

      <Categories />

      {restaurants && (
        <Restaurants
          title="Popular Restaurants"
          restaurants={restaurants.data}
        />
      )}

      <PromoSection />

      <JoinUs />

      <Info />

      <Stats />
    </div>
  );
};

export default HomePage;
