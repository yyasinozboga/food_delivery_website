import React, { useState } from "react";
import LocationSvg from "../../assets/icons/LocationSvg";
import ShoppingBasketSvg from "../../assets/icons/ShoppingBasketSvg";
import ForwardSvg from "../../assets/icons/ForwardSvg";
import { useProfile } from "../../service/auth";
import LocationModal from "../locationModal";
import { useGetCartsByUserId } from "../../service/cart";

const DesktopHeader = () => {
  const { isPending, error, user } = useProfile();
  const { carts } = useGetCartsByUserId();
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <div className="header">
      {isOpen && (
        <LocationModal
          setIsOpen={setIsOpen}
          currentLocation={user?.data.location}
          role="user"
        />
      )}

      <p className="hidden sm:block sm:w-[250px] lg:w-auto text-xs md:text-sm font-medium text-center">
        <span className="text-xl">🌟</span> Get 5% Off your first order,{" "}
        <span className="text-primary font-bold underline">Promo: ORDER5</span>
      </p>

      <div className="flex flex-col items-center text-sm font-medium xl:flex-row xl:gap-5">
        {user?.data.location && (
          <div className="flex gap-2 xl:gap-5 items-center text-center">
            <LocationSvg />
            <p className="text-xs md:text-sm">{user.data.location.address}</p>
          </div>
        )}
        <button
          onClick={() => setIsOpen(true)}
          className="text-primary underline text-xs md:text-sm cursor-pointer"
        >
          Change Location
        </button>
      </div>

      <div className="header-right">
        <div className="header-right-col">
          <ShoppingBasketSvg />
        </div>

        <div className="header-right-col">
          <p className="font-medium text-xs md:text-sm text-white text-center">
            {carts ? carts.data.length : 0} Carts
          </p>
        </div>

        <div className="header-right-col">
          <ForwardSvg />
        </div>
      </div>
    </div>
  );
};

export default DesktopHeader;
