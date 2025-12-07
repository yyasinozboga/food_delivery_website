import React from "react";

type Props = {
  image: string;
  title: string;
  subtitle: { text: string; style: string };
  content: string;
  btn?: React.JSX.Element;
};

const Box: React.FC<Props> = ({ image, title, subtitle, content, btn }) => {
  return (
    <div className={`card ${btn ? "join-us-sizes" : "card-sizes"}`}>
      <p
        className={`font-bold text-lg rounded-b-xl absolute max-[1200px]:text-sm top-0 ${subtitle.style} z-10`}
      >
        {subtitle.text}
      </p>

      <img src={image} alt="Image" className="size-full rounded-xl" />

      <div className="max-[600px]:static absolute bottom-5 start-10 z-10">
        <h3 className="text-primary max-[600px]:text-[13px]">{title}</h3>
        <h1
          className={`max-[600px]:text-dark max-[600px]:text-sm text-white font-bold truncate ${
            btn ? "text-4xl max-[1200px]:text-xl" : "text-2xl"
          }`}
        >
          {content}
        </h1>

        {btn && btn}
      </div>
    </div>
  );
};

export default Box;
