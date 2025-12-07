import React, { useEffect, useState } from "react";
import Logo from "../../assets/images/LOGO 1.png";
import MenuSvg from "../../assets/icons/MenuSvg";
import UserSvg from "../../assets/icons/UserSvg";
import ShoppingBasketMobileSvg from "../../assets/icons/ShoppingBasketMobileSvg";
import LocationSvg from "../../assets/icons/LocationSvg";
import MobileNavbar from "../navbar/MobileNavbar";

const MobileHeader = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleResize = () => {
      setIsOpen(false);
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <div className="max-[440px]:flex flex-col hidden">
        <div className="pl-5 flex justify-between items-center">
          <img src={Logo} alt="Logo" className="w-[150px]" />

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="border-l border-dark-gray-second p-2 hover:cursor-pointer"
          >
            <MenuSvg />
          </button>
        </div>

        <div className="flex">
          <div className="flex items-center gap-3 w-1/2 bg-dark-gray px-5 py-3">
            <UserSvg />
            <h3 className="font-semibold">Login/Signup</h3>
          </div>

          <div className="flex items-center gap-3 w-1/2 bg-green px-5 py-3">
            <ShoppingBasketMobileSvg />
            <h3 className="text-white font-semibold">GBP 79.89</h3>
          </div>
        </div>

        <div className="flex gap-2 items-center justify-center my-2">
          <LocationSvg />
          <p>Regent Street, A4, A4201, London</p>
        </div>
      </div>

      {isOpen && <MobileNavbar close={() => setIsOpen(false)} />}
    </>
  );
};

export default MobileHeader;
