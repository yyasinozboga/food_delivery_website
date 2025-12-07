import React, { useRef, useState } from "react";
import {
  useGetRestaurant,
  useUpdateImage,
  useUpdateRestaurant,
} from "../../../service/restaurant";
import { Field, Form, Formik } from "formik";
import LocationModal from "../../../components/locationModal";

const About = () => {
  const { isPending, error, restaurant } = useGetRestaurant();
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const { mutate } = useUpdateRestaurant();
  const { mutate: updateImage } = useUpdateImage();

  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateImage(e.target.files?.[0] as File);
  };

  const initialValues = {
    restaurant_info: {
      kep_address: restaurant?.data.about?.restaurant_info?.kep_address || "",
      mersis_no: restaurant?.data.about?.restaurant_info?.mersis_no || "",
    },
    seller_trade_name: restaurant?.data.about?.seller_trade_name || "",
    payment_methods: restaurant?.data.about?.payment_methods || "",
    delivery_fee: restaurant?.data.about?.delivery_fee,
    min_order_price: restaurant?.data.about?.min_order_price || "",
  };

  return (
    <div className="w-lg mx-auto">
      {isOpen && (
        <LocationModal
          setIsOpen={setIsOpen}
          currentLocation={restaurant?.data.about?.location}
          role="partner"
        />
      )}

      {isPending ? (
        <h1>Loading...</h1>
      ) : error ? (
        <h1>{error.message}</h1>
      ) : (
        restaurant &&
        restaurant.data && (
          <div className="form-group">
            {restaurant.data.image && (
              <img
                src={restaurant.data.image}
                alt="Restaurant image"
                className="w-[200px] mx-auto"
                role="button"
                onClick={() => inputRef.current?.click()}
              />
            )}

            <input ref={inputRef} type="file" onChange={handleChange} hidden />

            <Formik
              enableReinitialize={true}
              initialValues={initialValues}
              onSubmit={(values) => mutate({ about: { ...values } })}
            >
              {({ handleChange }) => (
                <Form>
                  <div className="flex flex-col gap-10">
                    <div className="flex flex-col gap-5">
                      <div className="flex flex-col gap-3">
                        {restaurant.data?.about?.location && (
                          <>
                            <h2 className="text-auth">
                              {restaurant.data.about?.location?.address ||
                                "Restaurant Location"}
                            </h2>

                            <img
                              src={restaurant.data.about?.location?.image}
                              alt="Location image"
                              className="w-full h-[200px]"
                            />
                          </>
                        )}

                        <button
                          onClick={() => setIsOpen(true)}
                          className="btn mt-3"
                        >
                          {restaurant.data?.about?.location
                            ? "Change"
                            : "Select"}{" "}
                          location
                        </button>
                      </div>

                      <div className="form-group">
                        <label
                          className="text-auth"
                          htmlFor="restaurant_info.kep_address"
                        >
                          Restaurant Information
                        </label>
                        <div className="bg-auth-input form-group p-4 rounded-lg">
                          <div className="flex gap-2 items-center">
                            <p className="text-sm text-auth">KEP Adress: </p>
                            <Field
                              type="text"
                              name="restaurant_info.kep_address"
                              id="restaurant_info.kep_address"
                              className="input flex-1 pl-0"
                            />
                          </div>

                          <div className="flex gap-2">
                            <p className="text-sm text-auth">MERSIS No: </p>
                            <Field
                              type="text"
                              name="restaurant_info.mersis_no"
                              id="restaurant_info.mersis_no"
                              className="input flex-1 pl-0"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="form-group">
                        <label
                          className="text-auth"
                          htmlFor="seller_trade_name"
                        >
                          Seller Trade Name
                        </label>
                        <Field
                          id="seller_trade_name"
                          name="seller_trade_name"
                          className="input h-[50px] rounded-lg pr-[10px]"
                          onChange={handleChange}
                        />
                      </div>

                      <div className="form-group">
                        <label className="text-auth" htmlFor="payment_methods">
                          Payment Methods
                        </label>
                        <Field
                          id="payment_methods"
                          name="payment_methods"
                          className="input h-[50px] rounded-lg pr-[10px]"
                          onChange={handleChange}
                        />
                      </div>

                      <div className="form-group">
                        <label className="text-auth" htmlFor="delivery_fee">
                          Delivery Fee
                        </label>
                        <Field
                          id="delivery_fee"
                          name="delivery_fee"
                          className="input h-[50px] rounded-lg pr-[10px]"
                          onChange={handleChange}
                        />
                      </div>

                      <div className="form-group">
                        <label className="text-auth" htmlFor="min_order_price">
                          Minimum Order Price
                        </label>
                        <Field
                          id="min_order_price"
                          name="min_order_price"
                          className="input h-[50px] rounded-lg pr-[10px]"
                          onChange={handleChange}
                        />
                      </div>

                      <button type="submit" className="btn">
                        Save
                      </button>
                    </div>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        )
      )}
    </div>
  );
};

export default About;
