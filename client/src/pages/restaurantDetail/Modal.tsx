import React, { useEffect } from "react";
import type { IRestaurantResponse } from "../../types";
import CroossSvg from "../../assets/icons/CrossSvg";

type Props = {
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  restaurant: IRestaurantResponse;
};

const Modal: React.FC<Props> = ({ setIsOpen, restaurant }) => {
  useEffect(() => {
    document.body.classList.add("overflow-hidden");

    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, []);

  const keyToTitle = (key: string) => {
    const title = key
      .split("_")
      .map((item) => item[0].toUpperCase() + item.slice(1))
      .join(" ");

    return title;
  };

  const getClosingTime = (time: string) => {
    const closingTime = time.split("-")[1];

    return closingTime.trim() === "" ? "Closed" : closingTime;
  };

  const about = { ...(restaurant.about ?? {}) };
  delete about.working_hours;
  delete about.location;
  const entries = Object.entries(about);

  return (
    <>
      {/* backdrop */}
      <div
        className="backdrop"
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />

      {/* centered modal */}
      <div className="modal-container">
        <div className="modal">
          <header className="modal-header">
            <h1 className="text-2xl font-medium">
              {restaurant.restaurant_name}
            </h1>

            <button
              onClick={() => setIsOpen(false)}
              className="modal-close-btn"
            >
              <CroossSvg width={22} height={22} />
            </button>
          </header>

          <h1 className="text-lg-medium">
            Open until:{" "}
            {getClosingTime(
              restaurant.about?.working_hours![new Date().getDay()]
                .hours as string
            )}
          </h1>

          {restaurant?.about?.location && (
            <div className="flex flex-col gap-2">
              <h1 className="text-lg-medium">
                {restaurant.about.location.address}
              </h1>

              <img
                src={restaurant.about.location.image}
                className="rounded-lg w-full h-[176px]"
              />
            </div>
          )}

          {entries.map((item, i) => (
            <div key={i} className="modal-group">
              <h1 className="text-lg-medium">{keyToTitle(item[0])}</h1>

              {typeof item[1] === "object" ? (
                <div className="flex flex-col gap-2">
                  <p>KEP Address: {about.restaurant_info?.kep_address}</p>
                  <p>MERSIS No: {about.restaurant_info?.mersis_no}</p>
                </div>
              ) : (
                <p>{item[1]}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Modal;
