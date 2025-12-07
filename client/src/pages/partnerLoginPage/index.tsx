import { Field, Form, Formik } from "formik";
import React from "react";
import Logo from "../../assets/images/LOGO 1.png";
import { usePartnerLogin } from "../../service/auth";

const PartnerLoginPage = () => {
  const { mutate } = usePartnerLogin();

  const initialValues = {
    business_email: "",
    password: "",
  };

  return (
    <div className="flex flex-col gap-10 w-[400px] justify-center h-screen mx-auto">
      <div className="flex flex-col items-center gap-2">
        <img src={Logo} alt="Logo" className="w-40" />
        <h1 className="text-auth font-semibold">Create a restaurant</h1>
      </div>

      <Formik
        initialValues={initialValues}
        onSubmit={(values) => mutate(values)}
      >
        <Form>
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <label className="text-auth" htmlFor="business_email">
                Business email
              </label>
              <Field
                id="business_email"
                name="business_email"
                className="input h-[50px] pr-[10px] rounded-lg"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-auth" htmlFor="password">
                Password
              </label>
              <Field
                id="password"
                name="password"
                className="input h-[50px] pr-[10px] rounded-lg"
              />
            </div>

            <button
              type="submit"
              className="bg-primary rounded-lg text-white font-bold py-3 hover:cursor-pointer shadow-2xl shadow-primary"
            >
              Login
            </button>
          </div>
        </Form>
      </Formik>

      <div className="flex items-center gap-5">
        <div className="bg-auth-gray h-[1px] w-full" />
        <p className="text-auth-gray text-sm">OR</p>
        <div className="bg-auth-gray h-[1px] w-full" />
      </div>

      <button className="border border-primary py-3 rounded-lg hover:cursor-pointer font-bold bg-transparent text-primary">
        Signup now
      </button>
    </div>
  );
};

export default PartnerLoginPage;
