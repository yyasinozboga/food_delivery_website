import { useMap, useMapsLibrary } from "@vis.gl/react-google-maps";
import React, { useRef } from "react";
import { useUpdateRestaurant } from "../../service/restaurant";
import type { locationType } from ".";

type Props = {
  address: string;
  markerRef: React.RefObject<HTMLDivElement | null>;
  role: "user" | "partner";
  setLocation?: React.Dispatch<React.SetStateAction<locationType | null>>;
  markers: React.RefObject<google.maps.marker.AdvancedMarkerElement[]>;
};

const GetAddressBtn: React.FC<Props> = ({
  address,
  markerRef,
  role,
  setLocation,
  markers,
}) => {
  const { mutate } = useUpdateRestaurant();
  const map = useMap();
  const markerLibrary = useMapsLibrary("marker");

  const handleClick = () => {
    const { AdvancedMarkerElement } = markerLibrary!;

    const c = map!.getCenter();

    const poi = {
      lat: c?.lat() as number,
      lng: c?.lng() as number,
    };

    const marker = new AdvancedMarkerElement({
      map,
      position: poi,
      title: address,
    });

    markers.current.push(marker);

    markerRef.current!.hidden = true;

    if (role === "partner") {
      const api_key = "AIzaSyB0dnfe1zImnBXnhNtIWLBTV9swXvXi27c";

      const url = `https://maps.googleapis.com/maps/api/staticmap?center=${poi.lat},${poi.lng}&zoom=16&size=512x512&markers=color:red%7C${poi.lat},${poi.lng}&key=${api_key}`;

      const selectedLocation = {
        lat: poi.lat,
        lng: poi.lng,
        image: url,
        address,
      };

      mutate({ about: { location: selectedLocation } });
    } else {
      const selectedLocation = {
        lat: poi.lat,
        lng: poi.lng,
        address,
      };

      setLocation!(selectedLocation);
    }
  };

  return (
    <button onClick={handleClick} className={"btn"}>
      {role === "user" ? "Use this address" : "Save and Continue"}
    </button>
  );
};

export default GetAddressBtn;
