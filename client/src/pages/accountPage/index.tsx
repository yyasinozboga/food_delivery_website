import { Field, Form, Formik } from "formik";
import React, { useState } from "react";
import { useProfile, useRemoveUser, useUpdateUser } from "../../service/auth";

const AccountPage = () => {
  const { isPending, error, user } = useProfile();
  const { mutate } = useUpdateUser();
  const { mutate: remove } = useRemoveUser();
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [values, setValues] = useState<null | {
    name: string;
    surname: string;
  }>(null);
  const [isActive, setIsActive] = useState<boolean>(false);

  return (
    <div
      className={`relative h-screen pt-20 ${
        isOpen &&
        "after:content-[''] after:absolute after:inset-0 after:bg-black/40"
      }`}
    >
      {isPending ? (
        <h1>Loading</h1>
      ) : error ? (
        <h1>{error?.message}</h1>
      ) : (
        user &&
        user.data && (
          <div className="flex flex-col gap-5 w-1/3 mx-auto">
            <h1 className="font-bold text-lg">My Account</h1>

            <Formik
              initialValues={{
                name: user.data.name,
                surname: user.data.surname,
                email: user.data.email,
              }}
              onSubmit={(values) => {
                setIsOpen(true);

                const { email, ...rest } = values;

                setValues(rest);
              }}
            >
              {({ handleChange }) => (
                <Form onChange={() => setIsActive(true)}>
                  <div className="flex flex-col gap-10">
                    <div className="flex flex-col gap-5">
                      <div className="flex flex-col gap-2">
                        <label className="text-auth" htmlFor="name">
                          Name
                        </label>
                        <Field
                          id="name"
                          name="name"
                          className="input h-[50px] rounded-lg pr-[10px]"
                          onChange={handleChange}
                        />
                      </div>

                      <div className="flex flex-col gap-2">
                        <label className="text-auth" htmlFor="surname">
                          Surname
                        </label>
                        <Field
                          id="surname"
                          name="surname"
                          className="input h-[50px] rounded-lg pr-[10px]"
                          onChange={handleChange}
                        />
                      </div>

                      <button
                        type={isActive ? "submit" : "button"}
                        className={`${
                          isActive ? "bg-primary" : "bg-dark-gray-second"
                        } rounded-lg text-white shadow-2xl ${
                          isActive && "shadow-primary"
                        } w-[100px] py-1.5 font-medium ${
                          isActive
                            ? "hover:cursor-pointer"
                            : "cursor-not-allowed"
                        }`}
                      >
                        Save
                      </button>
                    </div>

                    <div className="bg-auth-gray h-[1px] w-full" />

                    <div className="flex flex-col gap-5">
                      <h1 className="font-bold text-lg">Email</h1>
                      <Field
                        id="email"
                        name="email"
                        type="email"
                        disabled
                        className="input h-[50px] rounded-lg pr-[10px] opacity-60 cursor-not-allowed"
                      />
                    </div>

                    <div className="bg-auth-gray h-[1px] w-full" />

                    <div className="flex flex-col gap-5">
                      <h1 className="font-bold text-lg">Account Management</h1>

                      <button
                        type="button"
                        onClick={() => setIsOpen(true)}
                        className="py-2 border border-red-500 rounded-lg px-5 me-auto text-sm font-bold text-red-500"
                      >
                        Remove Account
                      </button>
                    </div>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        )
      )}

      {isOpen && values && (
        <div className="bg-white rounded-xl px-4 py-5 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
          <h1 className="font-bold text-lg">
            Are you sure you want to confirm the changes?
          </h1>

          <div className="flex gap-5 justify-center mt-10">
            <button
              onClick={() => setIsOpen(false)}
              className="bg-red-500 w-[150px] py-2 rounded-lg hover:cursor-pointer text-white"
            >
              Cancel
            </button>
            <button
              onClick={() => {
                mutate(values!);
                setIsOpen(false);
                setIsActive(false);
              }}
              className="bg-primary w-[150px] py-2 rounded-lg hover:cursor-pointer text-white"
            >
              Save
            </button>
          </div>
        </div>
      )}

      {isOpen && !values && (
        <div className="bg-white rounded-xl px-4 py-5 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
          <h1 className="font-bold text-lg">
            Are you sure you want remove your account?
          </h1>

          <div className="flex gap-5 justify-center mt-10">
            <button
              onClick={() => setIsOpen(false)}
              className="bg-blue-500 w-[150px] py-2 rounded-lg hover:cursor-pointer text-white"
            >
              Cancel
            </button>
            <button
              onClick={() => {
                remove();
                setIsOpen(false);
                setIsActive(false);
              }}
              className="bg-red-500 w-[150px] py-2 rounded-lg hover:cursor-pointer text-white"
            >
              Remove
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccountPage;
