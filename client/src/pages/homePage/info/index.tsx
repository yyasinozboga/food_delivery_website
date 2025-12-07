import React, { useState } from "react";
import InfoTop from "./InfoTop";
import OrderFood from "../../../assets/images/order-food 1.png";
import Food from "../../../assets/images/food 1.png";
import Order from "../../../assets/images/order 1.png";

type Props = {
  text: string;
  selected: string;
  setSelected: React.Dispatch<React.SetStateAction<string>>;
};

const Info = () => {
  const [selected, setSelected] = useState<string>("How does Order.UK work?");

  return (
    <div className="w-[85%] mx-auto my-10 flex flex-col gap-10 bg-gray-second rounded-xl p-30">
      <InfoTop />

      <div className="bg-white rounded-xl flex items-center gap-15 p-20">
        <div className="flex flex-col gap-3 items-center">
          <Btn
            text="How does Order.UK work?"
            selected={selected}
            setSelected={setSelected}
          />
          <Btn
            text="What payment methods are accepted?"
            selected={selected}
            setSelected={setSelected}
          />
          <Btn
            text="Can I track my order in real-time?"
            selected={selected}
            setSelected={setSelected}
          />
          <Btn
            text="Are there any special discounts or promotions available?"
            selected={selected}
            setSelected={setSelected}
          />
          <Btn
            text="Is Order.UK available in my area?"
            selected={selected}
            setSelected={setSelected}
          />
        </div>

        <div className="flex flex-col gap-5 items-center">
          <div className="grid grid-cols-3 justify-center items-center gap-3">
            <div className="flex flex-col gap-3 items-center bg-dark-gray rounded-xl p-3">
              <h3 className="font-bold text-lg">Place an Order!</h3>
              <img src={OrderFood} alt="Order Food" />
              <p className="font-medium text-center">
                Place order through our website or Mobile app
              </p>
            </div>

            <div className="flex flex-col gap-3 items-center bg-dark-gray rounded-xl p-3 justify-between">
              <h3 className="font-bold text-lg">Track Progress</h3>
              <img src={Food} alt="Order Food" />
              <p className="font-medium text-center">
                Your can track your order status with delivery time
              </p>
            </div>

            <div className="flex flex-col gap-3 items-center bg-dark-gray rounded-xl p-3">
              <h3 className="font-bold text-lg">Get your Order!</h3>
              <img src={Order} alt="Order Food" />
              <p className="font-medium text-center">
                Receive your order at a lighting fast speed!
              </p>
            </div>
          </div>

          <p className="text-center">
            Order.UK simplifies the food ordering process. Browse through our
            diverse menu, select your favorite dishes, and proceed to checkout.
            Your delicious meal will be on its way to your doorstep in no time!
          </p>
        </div>
      </div>
    </div>
  );
};

export default Info;

const Btn: React.FC<Props> = ({ text, selected, setSelected }) => (
  <button
    onClick={() => setSelected(text)}
    className={`info-question ${selected === text && "bg-primary"}`}
  >
    {text}
  </button>
);
