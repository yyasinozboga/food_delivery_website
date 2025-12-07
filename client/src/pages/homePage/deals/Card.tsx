import React from "react";

type Props = {
  image: string;
  subtitle: string;
  title: string;
};

const Card: React.FC<Props> = ({ image, subtitle, title }) => {
  return (
    <div className="card deals-card-sizes">
      <p className="deals-card-subtitle">{subtitle}</p>

      <img src={image} alt="Image" className="size-full rounded-xl" />

      <div className="max-[600px]:static absolute bottom-5 start-10 z-10">
        <h3 className="text-primary max-[600px]:text-[13px]">Restaurant</h3>
        <h1 className="max-[600px]:text-dark max-[600px]:text-sm text-white font-bold truncate text-2xl">
          {title}
        </h1>
      </div>
    </div>
  );
};

export default Card;
