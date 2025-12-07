import React, { useEffect, useRef, useState } from "react";
import {
  AdvancedMarker,
  APIProvider,
  ControlPosition,
  Map,
  MapControl,
  useAdvancedMarkerRef,
} from "@vis.gl/react-google-maps";
import { useProfile } from "../../service/auth";
import CurrentLocationBtn from "./CurrentLocationBtn";
import GeolocationMarker from "./GeolocationMarker";
import PlaceAutocomplete, { MapHandler } from "./PlaceAutocomplete";

const MapPage = () => {
  const { isPending, user } = useProfile();
  const [poi, setPoi] = useState<null | { lat: number; lng: number }>(
    JSON.parse(localStorage.getItem("currentLocation") as string)
  );
  const [selectedPlace, setSelectedPlace] =
    useState<google.maps.places.PlaceResult | null>(null);
  const [markerRef, marker] = useAdvancedMarkerRef();
  const inputRef = useRef<HTMLInputElement>(null);

  const getRandomLocation = async () => {
    try {
      const res = await fetch("https://ipapi.co/json/");
      const data = await res.json();

      const positionData = {
        lat: data.latitude,
        lng: data.longitude,
      };

      localStorage.setItem("currentLocation", JSON.stringify(positionData));

      setPoi(positionData);
    } catch (err) {
      throw new Error("Location getting failed");
    }
  };

  useEffect(() => {
    if (!isPending && !user?.data.location && !poi) {
      getRandomLocation();
    }
  }, [isPending]);

  return (
    <APIProvider apiKey="AIzaSyB0dnfe1zImnBXnhNtIWLBTV9swXvXi27c">
      {!isPending && (user?.data.location || poi) && (
        <>
          <Map
            style={{ width: "100vw", height: "100vh" }}
            defaultCenter={
              selectedPlace
                ? {
                    lat: selectedPlace.geometry?.location?.lat() as number,
                    lng: selectedPlace.geometry?.location?.lng() as number,
                  }
                : user?.data.location
                ? {
                    lat: user?.data.location?.lat,
                    lng: user?.data.location.lng,
                  }
                : poi!
            }
            defaultZoom={user?.data.location ? 16 : 12}
            gestureHandling="greedy"
            disableDefaultUI
            mapId="a1b2c3d4e5f6g7h8"
          >
            <AdvancedMarker ref={markerRef} position={null} />

            <CurrentLocationBtn
              userLocation={{
                lat: user?.data.location?.lat,
                lng: user?.data.location?.lng,
              }}
              inputRef={inputRef}
            />
          </Map>

          <MapControl position={ControlPosition.LEFT_TOP}>
            <PlaceAutocomplete
              onPlaceSelect={setSelectedPlace}
              inputRef={inputRef}
            />
          </MapControl>

          <MapHandler place={selectedPlace} marker={marker} />

          {user?.data.location && (
            <GeolocationMarker
              position={{
                lat: user?.data.location.lat,
                lng: user?.data.location.lng,
              }}
              accuracy={25}
            />
          )}
        </>
      )}
    </APIProvider>
  );
};

export default MapPage;
