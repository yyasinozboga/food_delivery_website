import React from "react";
import usePlacesAutocomplete, {
  getGeocode,
  getLatLng,
} from "use-places-autocomplete";
import SearchSvg from "../../assets/icons/SearchSvg";
import InputCrossSvg from "../../assets/icons/InputCrossSvg";
import { useMap } from "@vis.gl/react-google-maps";

type Props = {
  address: string;
  setAddress: React.Dispatch<React.SetStateAction<string>>;
};

const PlacesAutocomplete: React.FC<Props> = ({ address, setAddress }) => {
  const {
    value,
    setValue,
    suggestions: { status, data },
    clearSuggestions,
  } = usePlacesAutocomplete({ debounce: 300 });

  const mapRef = useMap();

  const handleSelect = async (address: string) => {
    setValue(address, false);
    clearSuggestions();

    const results = await getGeocode({ address });

    const { lat, lng } = await getLatLng(results[0]);

    setAddress(address);

    if (mapRef) {
      mapRef.setCenter({ lat, lng });
    }
  };

  const handleClick = () => {
    setValue("");
    setAddress("");
  };

  return (
    <div className="relative">
      <div className="flex justify-between items-center">
        <input
          type="text"
          value={address === "" ? value : address}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Search an address"
          className="truncate border-l border-y border-dark-gray-second rounded-l-lg w-full px-4 py-3"
        />

        <button
          onClick={handleClick}
          className="hover:cursor-pointer border-r border-y border-dark-gray-second rounded-r-lg py-3 pr-4"
        >
          <InputCrossSvg />
        </button>
      </div>

      {status === "OK" && (
        <div className="absolute top-15 bg-white w-full z-10 rounded-lg shadow-[0_0_48px_0_rgba(0,0,0,0.24)]">
          <h3 className="p-4 text-xs font-medium">Did you mean this?</h3>

          <ul className="overflow-hidden overflow-y-auto h-[204px]">
            {data.map(({ place_id, description }) => (
              <li
                role="button"
                onClick={(e) => handleSelect(e.currentTarget.textContent)}
                key={place_id}
                className="flex items-center gap-2 p-4 hover:cursor-pointer transition-colors duration-200 ease-in-out hover:bg-primary/20"
              >
                <SearchSvg />
                <span className="text-sm truncate flex-1">{description}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default React.memo(PlacesAutocomplete);
