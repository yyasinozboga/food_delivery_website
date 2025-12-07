import React, { useRef, useState } from "react";
import CroossSvg from "../../../assets/icons/CrossSvg";
import { Field, Form, Formik } from "formik";
import { Splide, SplideSlide } from "@splidejs/react-splide";
import type { Splide as SplideInstance } from "@splidejs/splide";
import DownArrowSvg from "../../../assets/icons/DownArrowSvg";
import ImageIcon from "../../../assets/images/Image icon.png";
import { useCreateFood } from "../../../service/food";

type Props = {
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

const Modal: React.FC<Props> = ({ setIsOpen }) => {
  const [splide, setSplide] = useState<SplideInstance | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const { mutate } = useCreateFood();

  const inputRef = useRef<HTMLInputElement | null>(null);

  const initialValues = {
    name: "",
    price: 0,
    category: "",
    ingredients: "",
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    const url = URL.createObjectURL(file!);

    setPreview(url);
  };

  return (
    <>
      <div
        onClick={() => setIsOpen(false)}
        className="fixed inset-0 z-10 bg-black/50"
      />

      <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
        <div className="bg-white relative z-10 rounded-lg shadow-lg max-w-xl w-full p-6 pointer-events-auto flex flex-col gap-5">
          <div className="flex justify-between items-center">
            <h1 className="text-xl font-medium">Create a new food</h1>

            <button
              onClick={() => setIsOpen(false)}
              className="p-2 border ms-auto border-dark-gray rounded-full hover:cursor-pointer"
            >
              <CroossSvg />
            </button>
          </div>

          <Formik
            initialValues={initialValues}
            onSubmit={(values) => {
              mutate({
                ...values,
                image: inputRef.current?.files?.[0] as File,
              });
              setIsOpen(false);
            }}
          >
            <Form>
              <Splide
                onMounted={(s: any) => {
                  const inst = s as SplideInstance;
                  setSplide(inst);
                }}
                options={{ arrows: false, height: 420, drag: false }}
              >
                <SplideSlide>
                  <div className="flex flex-col gap-5">
                    <div className="flex flex-col gap-2">
                      <label className="text-auth" htmlFor="name">
                        Food name
                      </label>
                      <Field
                        id="name"
                        name="name"
                        className="input h-[50px] rounded-lg pr-[10px]"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-auth" htmlFor="price">
                        Food price
                      </label>
                      <Field
                        id="price"
                        name="price"
                        type="number"
                        className="input h-[50px] rounded-lg pr-[10px]"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-auth" htmlFor="ingredients">
                        Food ingredients (Seperate with ,)
                      </label>
                      <Field
                        id="ingredients"
                        name="ingredients"
                        className="input h-[50px] rounded-lg pr-[10px]"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-auth" htmlFor="category">
                        Category
                      </label>
                      <div className="relative">
                        <Field
                          component="select"
                          id="category"
                          name="category"
                          className="input h-[50px] rounded-lg pl-2 appearance-none outline-0"
                        >
                          <option value="">Choose category</option>
                          <option value="burger">Burger</option>
                          <option value="pizza">Pizza</option>
                          <option value="dessert">Dessert</option>
                          <option value="drink">Drink</option>
                        </Field>

                        <DownArrowSvg className="pointer-events-none absolute end-3 top-1/2 -translate-y-1/2" />
                      </div>
                    </div>
                  </div>
                </SplideSlide>

                <SplideSlide>
                  <div className="mt-10">
                    <div
                      className="hover:cursor-pointer flex flex-col items-center"
                      role="button"
                      onClick={() => inputRef.current?.click()}
                    >
                      {preview ? (
                        <img
                          src={preview}
                          className="size-60 rounded-xl mb-5"
                        />
                      ) : (
                        <img src={ImageIcon} className="size-60" />
                      )}

                      <p>Choose picture from your pc</p>
                    </div>

                    <input
                      ref={inputRef}
                      type="file"
                      hidden
                      onChange={handleChange}
                    />
                  </div>
                </SplideSlide>
              </Splide>

              <button
                onClick={() => {
                  splide?.go(1);
                }}
                type={preview ? "submit" : "button"}
                className="bg-primary rounded-lg w-full text-white font-bold py-3 hover:cursor-pointer"
              >
                Create
              </button>
            </Form>
          </Formik>
        </div>
      </div>
    </>
  );
};

export default Modal;
