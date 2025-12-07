import { Field, Form, Formik } from "formik";
import React from "react";
import { useProfile } from "../../../service/auth";

const PartnerSettings = () => {
  const { isPending, error, user } = useProfile();

  return isPending ? (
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
            partner_name: user.data.name,
            partner_surname: user.data.surname,
            business_email: user.data.email,
          }}
          onSubmit={(values) => console.log(values)}
        >
          {({ handleChange }) => (
            <Form>
              <div className="flex flex-col gap-10">
                <div className="flex flex-col gap-5">
                  <div className="flex flex-col gap-2">
                    <label className="text-auth" htmlFor="partner_name">
                      Partner Name
                    </label>
                    <Field
                      id="partner_name"
                      name="partner_name"
                      className="input h-[50px] rounded-lg pr-[10px]"
                      onChange={handleChange}
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-auth" htmlFor="partner_surname">
                      Partner Surname
                    </label>
                    <Field
                      id="partner_surname"
                      name="partner_surname"
                      className="input h-[50px] rounded-lg pr-[10px]"
                      onChange={handleChange}
                    />
                  </div>

                  <button>Save</button>
                </div>

                <div className="bg-auth-gray h-[1px] w-full" />

                <div className="flex flex-col gap-5">
                  <h1 className="font-bold text-lg">Business Email</h1>
                  <Field
                    id="business_email"
                    name="business_email"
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
  );
};

export default PartnerSettings;
