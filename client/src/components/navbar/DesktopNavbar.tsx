import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router";
import UserSvg from "../../assets/icons/UserSvg";
import Logo from "../../assets/images/LOGO 1.png";
import { useLogout, useProfile } from "../../service/auth";
import LoginModal from "../header/LoginModal";

const DesktopNavbar = () => {
  const { isPending, error, user } = useProfile();
  const { mutate } = useLogout();
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isOpenLogin, setIsOpenLogin] = useState<boolean>(false);
  const navigate = useNavigate();

  return (
    <div className="w-full md:w-[90%] lg:w-[85%] max-[950px]:flex-col max-[950px]:gap-5 max-[440px]:hidden flex justify-between items-center mx-auto my-10">
      {isOpenLogin && <LoginModal setIsOpen={setIsOpenLogin} />}

      <Link to="/">
        <img
          src={Logo}
          alt="Logo"
          className="max-[1024px]:w-30 max-[1460px]:w-40"
        />
      </Link>

      <nav className="flex flex-wrap md:flex-nowrap justify-center px-5 items-center gap-2 xl:gap-8">
        <NavLink
          to="/"
          className={({ isActive }) => (isActive ? "active-link" : "link")}
        >
          Home
        </NavLink>

        <NavLink
          to="/menu"
          className={({ isActive }) => (isActive ? "active-link" : "link")}
        >
          Browse Menu
        </NavLink>

        <NavLink
          to="/offers"
          className={({ isActive }) => (isActive ? "active-link" : "link")}
        >
          Special Offers
        </NavLink>

        <NavLink
          to="/restaurants"
          className={({ isActive }) => (isActive ? "active-link" : "link")}
        >
          Restaurants
        </NavLink>

        <NavLink
          to="/orders"
          className={({ isActive }) => (isActive ? "active-link" : "link")}
        >
          Track Order
        </NavLink>

        <div className="relative">
          <button
            className="nav-btn"
            onClick={() => (user ? setIsOpen(!isOpen) : setIsOpenLogin(true))}
          >
            <UserSvg />
            {user?.data
              ? user.data.name + " " + user.data.surname
              : "Login/Signup"}
          </button>

          {isOpen && user && (
            <div className="rounded-lg overflow-hidden shadow-xl flex flex-col absolute top-15 w-full z-10 bg-white">
              <button
                className="p-2 hover:cursor-pointer hover:bg-primary hover:text-white"
                onClick={() => {
                  navigate(user.data.role === "user" ? "/account" : "/partner");
                  setIsOpen(false);
                }}
              >
                My account
              </button>
              <button
                onClick={() => {
                  mutate();
                  setIsOpen(false);
                }}
                className="p-2 hover:cursor-pointer hover:bg-primary hover:text-white"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </nav>
    </div>
  );
};

export default DesktopNavbar;
