import { useMap } from "@vis.gl/react-google-maps";
import React from "react";
import { useSetLocation } from "../../service/auth";
import TargetSvg from "../../assets/icons/TargetSvg";

type Props = {
  userLocation: {
    lat?: number;
    lng?: number;
  };
  inputRef: React.RefObject<HTMLInputElement | null>;
};

const CurrentLocationBtn: React.FC<Props> = ({ userLocation, inputRef }) => {
  const { mutate } = useSetLocation();
  const map = useMap();

  const getCurrentLocation = () => {
    inputRef.current!.value = "";

    if (userLocation.lat && userLocation.lng) {
      map?.setCenter({ lat: userLocation.lat, lng: userLocation.lng });
      map?.setZoom(16);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position: GeolocationPosition) => {
        const pos = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        };

        const apiKey = "AIzaSyB0dnfe1zImnBXnhNtIWLBTV9swXvXi27c";
        const res = await fetch(
          `https://maps.googleapis.com/maps/api/geocode/json?latlng=${pos.lat},${pos.lng}&key=${apiKey}`
        );

        const data = (await res.json()) as google.maps.GeocoderResponse;

        mutate({ address: data.results[0].formatted_address, ...pos });

        localStorage.removeItem("currentLocation");

        map?.setCenter(pos);
        map?.setZoom(16);
      },
      () => {
        throw new Error("Location failed");
      }
    );
  };

  return (
    <button
      onClick={getCurrentLocation}
      className="absolute bottom-10 end-10 bg-white p-2 rounded-lg hover:cursor-pointer"
    >
      <TargetSvg />
    </button>
  );
};

export default CurrentLocationBtn;
