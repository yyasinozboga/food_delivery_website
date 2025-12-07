import React, { useEffect } from "react";
import { NavLink } from "react-router";

type Props = {
  close: () => void;
};

const MobileNavbar: React.FC<Props> = ({ close }) => {
  return (
    <nav className="mobile-navbar">
      <NavLink
        to="/"
        onClick={close}
        className={({ isActive }) =>
          isActive ? "mobile-navbar-active-link" : "mobile-navbar-link"
        }
      >
        Home
      </NavLink>
      <NavLink
        to="/menu"
        onClick={close}
        className={({ isActive }) =>
          isActive ? "mobile-navbar-active-link" : "mobile-navbar-link"
        }
      >
        Browse Menu
      </NavLink>
      <NavLink
        to="/offers"
        onClick={close}
        className={({ isActive }) =>
          isActive ? "mobile-navbar-active-link" : "mobile-navbar-link"
        }
      >
        Special Offers
      </NavLink>
      <NavLink
        to="/restaurants"
        onClick={close}
        className={({ isActive }) =>
          isActive ? "mobile-navbar-active-link" : "mobile-navbar-link"
        }
      >
        Restaurants
      </NavLink>
      <NavLink
        to="/orders"
        onClick={close}
        className={({ isActive }) =>
          isActive ? "mobile-navbar-active-link" : "mobile-navbar-link"
        }
      >
        Track Order
      </NavLink>
    </nav>
  );
};

export default MobileNavbar;
