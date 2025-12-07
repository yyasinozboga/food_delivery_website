import React, { useState } from "react";
import ShoppingBagSvg from "../../assets/icons/ShoppingBagSvg";
import DashboardSvg from "../../assets/icons/DashboardSvg";
import ChartSvg from "../../assets/icons/ChartSvg";
import ReceiptSvg from "../../assets/icons/ReceiptSvg";
import StarSvg from "../../assets/icons/StarSvg";
import Logo from "../../assets/images/LOGO 1.png";
import SettingsSvg from "../../assets/icons/SettingsSvg";
import PartnerSettings from "./partnerSettings";
import FoodMenuSvg from "../../assets/icons/FoodMenuSvg";
import TimeSvg from "../../assets/icons/TimeSvg";
import InfoSvg from "../../assets/icons/InfoSvg";
import WorkingHours from "./workingHours";
import About from "./about";
import MenuManagement from "./menuManagement";

const PartnerPage = () => {
  const [selected, setSelected] = useState<string>("menu_management");

  return (
    <div className="flex items-center">
      <div className="flex flex-col w-[400px] p-10 gap-5 h-screen">
        <img src={Logo} alt="Logo" className="w-[150px]" />

        <span className="text-gray-500">Check your performance</span>

        <button className=" text-xl flex items-start gap-7">
          <ShoppingBagSvg width={25} height={25} /> Instant Orders
        </button>
        <button className=" text-xl flex items-start gap-7">
          <DashboardSvg width={25} height={25} /> Home
        </button>
        <button className=" text-xl flex items-start gap-7">
          <ReceiptSvg width={25} height={25} /> Orders
        </button>
        <button className=" text-xl flex items-start gap-7">
          <ChartSvg width={25} height={25} /> Reports
        </button>
        <button className=" text-xl flex items-start gap-7">
          <StarSvg width={25} height={25} /> Comment and Score
        </button>

        <span className="text-gray-500">Manage your business</span>

        <button className=" text-xl flex items-start gap-7">
          <FoodMenuSvg width={25} height={25} />
          Menu Management
        </button>
        <button
          onClick={() => setSelected("working_hours")}
          className=" text-xl flex items-start gap-7"
        >
          <TimeSvg width={25} height={25} />
          Working Hours
        </button>
        <button
          onClick={() => setSelected("about")}
          className=" text-xl flex items-start gap-7"
        >
          <InfoSvg width={25} height={25} />
          About
        </button>

        <button
          onClick={() => setSelected("settings")}
          className=" text-xl flex items-start gap-7 mt-auto hover:cursor-pointer"
        >
          <SettingsSvg width={25} height={25} /> Settings
        </button>
      </div>

      {selected === "settings" ? (
        <PartnerSettings />
      ) : selected === "working_hours" ? (
        <WorkingHours />
      ) : selected === "about" ? (
        <About />
      ) : (
        selected === "menu_management" && <MenuManagement />
      )}
    </div>
  );
};

export default PartnerPage;
