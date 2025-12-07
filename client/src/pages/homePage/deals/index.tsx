import React, { useState } from "react";
import RestaurantCard from "../../../assets/images/Rectangle 8.png";
import DealsMobileMenu from "./DealsMobileMenu";
import NextPageSvg from "../../../assets/icons/NextPageSvg";
import { Splide, SplideSlide } from "@splidejs/react-splide";
import Card from "./Card";

type Props = {
  text: string;
  selected: string;
  setSelected: React.Dispatch<React.SetStateAction<string>>;
};

const Deals = () => {
  const [selected, setSelected] = useState<string>("Pizza & Fast Food");
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <div className="lg:w-[85%] w-[95%] mx-auto my-10">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold max-[700px]:hidden block">
          Up to -40% 🎊 Order.uk exclusive deals
        </h1>

        <h1 className="text-2xl font-bold max-[700px]:block hidden max-[600px]:text-lg max-[480px]:text-sm">
          Up to -40% Discount Offers 🎊
        </h1>

        <div
          className={`flex-col gap-2 border border-dark-second py-2 max-[950px]:flex hidden w-[170px] ${
            isOpen ? "rounded-xl" : "rounded-full"
          }`}
        >
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex gap-3 items-center text-[10px] max-[600px]:text-xs hover:cursor-pointer px-3"
          >
            <NextPageSvg
              className={isOpen ? "rotate-0" : "rotate-90"}
              width={18}
              height={18}
            />{" "}
            {selected}
          </button>

          {isOpen && (
            <DealsMobileMenu
              setIsOpen={setIsOpen}
              setSelected={setSelected}
              isOpen={isOpen}
              selected={selected}
            />
          )}
        </div>

        <div className="flex items-center gap-5 max-[950px]:hidden">
          <Btn text="Vegan" selected={selected} setSelected={setSelected} />
          <Btn text="Sushi" selected={selected} setSelected={setSelected} />
          <Btn
            text="Pizza & Fast Food"
            selected={selected}
            setSelected={setSelected}
          />
          <Btn text="Others" selected={selected} setSelected={setSelected} />
        </div>
      </div>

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
        className="mt-10"
      >
        <SplideSlide>
          <Card
            image={RestaurantCard}
            subtitle="-40%"
            title="Chef Burgers London"
          />
        </SplideSlide>

        <SplideSlide>
          <Card
            image={RestaurantCard}
            subtitle="-20%"
            title="Grand Ai Cafe London"
          />
        </SplideSlide>

        <SplideSlide>
          <Card
            image={RestaurantCard}
            subtitle="-17%"
            title="Butterbrot Caf’e London"
          />
        </SplideSlide>
      </Splide>
    </div>
  );
};

export default Deals;

const Btn: React.FC<Props> = ({ text, selected, setSelected }) => (
  <button
    className={`deals-btn ${selected === text && "deals-btn-active"}`}
    onClick={() => setSelected(text)}
  >
    {text}
  </button>
);
