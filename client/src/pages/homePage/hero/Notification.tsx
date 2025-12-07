import React from "react";
import Logo from "../../../assets/images/LOGO 1.png";

type Props = {
  title: string;
  text: string;
  style: string;
};

const Notification: React.FC<Props> = ({ title, text, style }) => {
  return (
    <div
      className={`bg-white p-3 rounded-xl w-xs max-[1335px]:w-[250px] z-30 absolute ${style}`}
    >
      <div className="flex items-center justify-between">
        <img src={Logo} alt="Logo" className="w-20" />
        <p className="text-sm text-dark-gray">now</p>
      </div>

      <div>
        <p className="font-medium text-sm">{title}</p>
        <p className="text-sm ">{text}</p>
      </div>
    </div>
  );
};

export default Notification;
