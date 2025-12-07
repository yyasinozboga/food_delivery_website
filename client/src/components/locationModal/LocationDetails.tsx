import React, { useEffect, useState } from "react";
import LocationSvg from "../../assets/icons/LocationSvg";
import { Form, Formik } from "formik";
import { address_details } from "../../constants/form";
import CustomInput from "../customInput";
import CustomSelect from "../customSelect";
import type { locationType } from ".";
import { useProfile, useUpdateUser } from "../../service/auth";

type Props = {
  address: string;
  setLocation: React.Dispatch<React.SetStateAction<locationType | null>>;
  location: locationType;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  markers: React.RefObject<google.maps.marker.AdvancedMarkerElement[]>;
};

type initialValuesType = {
  apartment: string;
  company: string;
  flat: string;
  floor: string;
  phone: { code: string; tel: string };
  note: string;
};

const LocationDetails: React.FC<Props> = ({
  address,
  setLocation,
  location,
  setIsOpen,
  markers,
}) => {
  const { user } = useProfile();
  const { mutate } = useUpdateUser();

  const [initialValues, setInitialValues] = useState<initialValuesType>({
    apartment: user?.data.location?.apartment || "",
    company: user?.data.location?.company || "",
    flat: user?.data.location?.flat || "",
    floor: user?.data.location?.floor || "",
    phone: {
      code: user?.data.phone?.code || "",
      tel: user?.data.phone?.tel || "",
    },
    note: user?.data.note || "",
  });

  useEffect(() => {
    address_details.forEach(({ name }) => {
      if (name === "phone" && !user?.data.phone) {
        fetch("https://api.ipwho.org/me")
          .then((res) => res.json())
          .then((data) => {
            setInitialValues((prev) => ({
              ...prev,
              phone: { code: data.data.dial_code, tel: "" },
            }));
          })
          .catch(() => {
            setInitialValues((prev) => ({
              ...prev,
              phone: { code: "+1", tel: "" },
            }));
          });
      }
    });
  }, []);

  const handleSubmit = (values: initialValuesType) => {
    const { phone, note, ...newValues } = values;

    const body = {
      location: {
        ...location,
        ...newValues,
      },
      phone: {
        code: phone.code,
        tel: phone.tel,
      },
      note,
    };

    mutate(body);
    setIsOpen(false);
  };

  const handleClick = () => {
    for (let i = 0; i < markers.current.length; i++) {
      const marker = markers.current[i];

      marker.map = null;
    }
    markers.current = [];

    setLocation(null);
  };

  return (
    <div className="address_detail_container">
      <header className="address_detail_container_header">
        <div className="flex gap-1">
          <LocationSvg />
          <h1 className="line-clamp-2">{address}</h1>
        </div>

        <button onClick={handleClick} className="cursor-pointer px-2">
          Edit
        </button>
      </header>

      <div className="w-full h-[1px] bg-dark-gray-second" />

      <div className="flex flex-col gap-5">
        <h1 className="text-sm-medium">Address Details</h1>

        <Formik
          enableReinitialize
          initialValues={initialValues}
          onSubmit={(values) => handleSubmit(values)}
        >
          {({ handleChange, values }) => (
            <Form>
              <div className="grid grid-cols-2 gap-5">
                {address_details.map(
                  ({ name, label, type }, i) =>
                    name !== "phone" &&
                    name !== "note" && (
                      <CustomInput
                        key={i}
                        name={name}
                        label={label}
                        value={
                          values[name as keyof Omit<initialValuesType, "phone">]
                        }
                        type={type}
                        handleChange={handleChange}
                      />
                    )
                )}
              </div>

              <div className="flex gap-5 my-5">
                <CustomSelect
                  name="phone.code"
                  handleChange={handleChange}
                  value={values.phone.code}
                />

                <CustomInput
                  type="tel"
                  label="Phone Number"
                  name="phone.tel"
                  handleChange={handleChange}
                  value={values.phone.tel}
                />
              </div>

              <CustomInput
                type="text"
                label="Note to courier - e.g. do not ring the doorbell!"
                name="note"
                handleChange={handleChange}
                value={values["note"]}
              />

              <button className="btn mt-5">Save and Continue</button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default LocationDetails;
