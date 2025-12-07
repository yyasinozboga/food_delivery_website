import { APIProvider, Map, type MapEvent } from "@vis.gl/react-google-maps";
import React, { useEffect, useRef, useState } from "react";
import PlacesAutocomplete from "./PlacesAutocomplete";
import CroossSvg from "../../assets/icons/CrossSvg";
import LocationMarkerSvg from "../../assets/icons/LocationMarkerSvg";
import GetAddressBtn from "./GetAddressBtn";
import LocationDetails from "./LocationDetails";

type Props = {
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  currentLocation?: {
    address: string;
    image?: string;
    lat: number;
    lng: number;
  };
  role: "user" | "partner";
};

export type locationType = {
  address: string;
  lat: number;
  lng: number;
};

const LocationModal: React.FC<Props> = ({
  setIsOpen,
  currentLocation,
  role,
}) => {
  const [address, setAddress] = useState<string>("");
  const [poi, setPoi] = useState<null | Omit<locationType, "address">>(
    currentLocation
      ? { lat: currentLocation.lat, lng: currentLocation.lng }
      : JSON.parse(localStorage.getItem("currentLocation") as string)
  );
  const [location, setLocation] = useState<locationType | null>(null);

  const markerRef = useRef<HTMLDivElement | null>(null);
  const markers = useRef<google.maps.marker.AdvancedMarkerElement[]>([]);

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

  const getPlaceDetails = async (e?: MapEvent) => {
    if (!window.google?.maps?.Geocoder)
      throw new Error("Geocoder not available");

    const latlng = {
      lat: e?.map.getCenter()?.lat() as number,
      lng: e?.map.getCenter()?.lng() as number,
    };

    const geocoder = new window.google.maps.Geocoder();
    const results = await new Promise<google.maps.GeocoderResult[]>(
      (resolve, reject) =>
        geocoder.geocode({ location: e ? latlng : poi }, (res, status) => {
          if (status === google.maps.GeocoderStatus.OK && res) resolve(res);
          else reject(status);
        })
    );

    setAddress(results[0].formatted_address);
  };

  useEffect(() => {
    if (!currentLocation && !poi) {
      getRandomLocation();
    }

    getPlaceDetails();
  }, []);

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
        <div className={`modal ${location && "!pt-0 !px-0 relative"}`}>
          {!location ? (
            <div className="modal-header">
              <div>
                <h1 className="font-medium text-lg">
                  What is your current location?
                </h1>

                <p className="text-sm text-dark">
                  Sharing your restaurant's location allows users to see your
                  restaurant on the map.
                </p>
              </div>

              <button
                className="modal-close-btn"
                onClick={() => setIsOpen(false)}
              >
                <CroossSvg />
              </button>
            </div>
          ) : (
            <button
              className="modal-close-btn absolute top-5 end-5 z-10"
              onClick={() => setIsOpen(false)}
            >
              <CroossSvg />
            </button>
          )}

          <APIProvider apiKey="AIzaSyB0dnfe1zImnBXnhNtIWLBTV9swXvXi27c">
            {!location && (
              <PlacesAutocomplete address={address} setAddress={setAddress} />
            )}
            <Map
              style={{ height: location ? "200px" : "500px", width: "100%" }}
              defaultCenter={
                poi! && {
                  lat: poi.lat,
                  lng: poi.lng,
                }
              }
              zoomControl={location && false}
              fullscreenControl={location && false}
              defaultZoom={currentLocation ? 16 : 12}
              gestureHandling={location ? "none" : "greedy"}
              mapTypeControl={location && false}
              disableDoubleClickZoom={location && false}
              scrollwheel={location && false}
              streetViewControl={location && false}
              clickableIcons={location && false}
              disableDefaultUI
              mapId="a1b2c3d4e5f6g7h8"
              onDragend={getPlaceDetails}
            >
              {!location && (
                <div ref={markerRef} className="marker">
                  <LocationMarkerSvg width={40} height={40} />
                </div>
              )}
            </Map>

            {location && (
              <LocationDetails
                address={address}
                setLocation={setLocation}
                location={location}
                setIsOpen={setIsOpen}
                markers={markers}
              />
            )}
            {!location && (
              <GetAddressBtn
                markerRef={markerRef}
                address={address}
                role={role}
                setLocation={setLocation}
                markers={markers}
              />
            )}
          </APIProvider>
        </div>
      </div>
    </>
  );
};

export default LocationModal;
