import React from "react";
import Logo from "../../assets/images/LOGO 2.png";
import PlayStore from "../../assets/images/Group.png";
import AppStore from "../../assets/images/App Store.png";
import FacebookSvg from "../../assets/icons/FacebookSvg";
import InstagramSvg from "../../assets/icons/InstagramSvg";
import TikTokSvg from "../../assets/icons/TikTokSvg";
import SnapchatSvg from "../../assets/icons/SnapchatSvg";
import { Link } from "react-router";

const Footer = () => {
  return (
    <div>
      <div className="bg-dark-gray py-20 mt-10">
        <div className="grid grid-cols-4 justify-items-end gap-5 w-[95%] lg:w-[85%] mx-auto max-[1090px]:grid-cols-2 max-[1090px]:justify-items-start max-[640px]:grid-cols-1 max-[640px]:justify-items-center">
          <div className="flex flex-col gap-4 max-[640px]:items-center">
            <img src={Logo} alt="Logo" className="w-[270px]" />

            <div className="flex items-center">
              <button className="hover:cursor-pointer">
                <img src={AppStore} alt="App Store" className="w-[180px]" />
              </button>

              <button className="hover:cursor-pointer">
                <img src={PlayStore} alt="Play Store" className="w-[180px]" />
              </button>
            </div>

            <p className="text-[15px]">
              Company # 490039-445, Registered with House of companies.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-dark-second font-bold text-lg">
              Get Exclusive Deals in your Inbox
            </h3>

            <div className="relative">
              <input
                type="text"
                placeholder="youremail@gmail.com"
                className="hero-input !bg-dark-gray !pr-[120px]"
              />
              <button className="hero-btn !px-0 w-[120px]">Subscribe</button>
            </div>

            <p className="text-[13px] text-dark-second">
              we wont spam, read our{" "}
              <span className="underline">email policy</span>
            </p>

            <div className="flex items-center gap-3">
              <button>
                <FacebookSvg />
              </button>

              <button>
                <InstagramSvg />
              </button>

              <button>
                <TikTokSvg />
              </button>

              <button>
                <SnapchatSvg />
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-4 max-[640px]:mr-auto">
            <h3 className="font-bold text-lg">Legal Pages</h3>

            <Link to="/" className="underline">
              Terms and conditions
            </Link>
            <Link to="/" className="underline">
              Privacy
            </Link>
            <Link to="/" className="underline">
              Cookies
            </Link>
            <Link to="/" className="underline">
              Modern Slavery Statement
            </Link>
          </div>

          <div className="flex flex-col gap-4 max-[640px]:mr-auto">
            <h3 className="font-bold text-lg">Important Links</h3>

            <Link to="/" className="underline">
              Get help
            </Link>
            <Link to="/" className="underline">
              Add your restaurant
            </Link>
            <Link to="/" className="underline">
              Sign up to deliver
            </Link>
            <Link to="/" className="underline">
              Create a business account
            </Link>
          </div>
        </div>
      </div>

      <div className="bg-dark-second py-5">
        <div className="flex justify-between items-center max-[850px]:justify-center w-[95%] lg:w-[85%] mx-auto">
          <p className="text-white text-sm max-[850px]:text-[16px]">
            Order.uk Copyright 2024, All Rights Reserved.
          </p>

          <div className="flex items-center gap-10 max-[930px]:gap-5 max-[850px]:hidden">
            <p className="text-white text-sm">Privacy Policy</p>
            <p className="text-white text-sm">Terms</p>
            <p className="text-white text-sm">Pricing</p>
            <p className="text-white text-sm">
              Do not sell or share my personal information
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
