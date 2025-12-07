import React from "react";
import PromoImage from "../../../assets/images/friends-laughing-using-mobiles 2.png";
import Logo from "../../../assets/images/LOGO 1.png";
import PlayStore from "../../../assets/images/Group.png";
import AppStore from "../../../assets/images/App Store.png";

const PromoSection = () => {
  return (
    <div className="promo-section">
      <img
        src={PromoImage}
        alt="Promo Image shadow"
        className="promo-section-img promo-section-img-hide-mobile opacity-20 -top-3 "
      />

      <img
        src={PromoImage}
        alt="Promo Image"
        className="promo-section-img promo-section-img-mobile start-5 bottom-0 z-20 "
      />

      <div className="black-bg" />

      <div className="flex flex-col items-center w-1/2 relative ms-auto pt-20 max-[1600px]:pt-10 max-[660px]:mx-auto max-[660px]:w-full">
        <div className="flex items-center">
          <img
            src={Logo}
            alt="Logo"
            className="max-[1400px]:w-[150px] max-[880px]:w-[100px]"
          />
          <h1 className="text-[68px] font-bold text-dark-second tracking-[-0.06em] max-[1400px]:text-5xl max-[880px]:text-4xl">
            ing is more
          </h1>
        </div>

        <div className="z-10 max-[1400px]:mt-10 max-[760px]:mt-5">
          <span className="text-primary underline font-medium tracking-[-0.06em] text-[54px] max-[1400px]:text-5xl max-[1180px]:text-3xl max-[880px]:text-2xl">
            Personalized
          </span>{" "}
          <span className="text-white font-medium tracking-[-0.06em] text-[54px] max-[1400px]:text-5xl max-[1180px]:text-3xl max-[880px]:text-2xl">
            & Instant
          </span>
        </div>

        <p className="text-2xl font-light text-center tracking-[-0.06em] my-5 max-[1180px]:text-lg max-[880px]:text-sm max-[760px]:w-[150px] max-[660px]:w-auto">
          Download the Order.uk app for faster ordering
        </p>

        <div className="flex items-center">
          <button className="hover:cursor-pointer">
            <img
              src={AppStore}
              alt="App Store"
              className="h-[61px] w-[206px] max-[1180px]:w-[150px] max-[1180px]:h-[45px] max-[880px]:w-[100px] max-[880px]:h-[30px]"
            />
          </button>

          <button className="hover:cursor-pointer">
            <img
              src={PlayStore}
              alt="Play Store"
              className="max-[1180px]:w-[150px] max-[880px]:w-[100px]"
            />
          </button>
        </div>
      </div>
    </div>
  );
};

export default PromoSection;
