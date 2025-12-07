import React from "react";
import { Formik, Field, Form } from "formik";
import MailSvg from "../../assets/icons/MailSvg";
import LockSvg from "../../assets/icons/LockSvg";
import Logo from "../../assets/images/LOGO 1.png";
import { useLogin } from "../../service/auth";
import { useNavigate } from "react-router";

interface Values {
  email: string;
  password: string;
}

const AuthPage = () => {
  const { mutate } = useLogin();
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-10 w-[400px] justify-center h-screen mx-auto">
      <div className="flex flex-col items-center gap-2">
        <img src={Logo} alt="Logo" className="w-40" />
        <h1 className="text-auth font-semibold">Login into your account</h1>
      </div>

      <Formik
        initialValues={{
          password: "",
          email: "",
        }}
        onSubmit={(values: Values) => {
          mutate(values);
        }}
      >
        <Form>
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <label className="text-auth" htmlFor="email">
                Email Address
              </label>
              <div className="input-container">
                <Field
                  id="email"
                  name="email"
                  placeholder="youremail@gmail.com"
                  type="email"
                  className="input"
                />

                <div className="input-icon">
                  <MailSvg />
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-auth" htmlFor="password">
                Password
              </label>
              <div className="input-container">
                <Field
                  id="password"
                  name="password"
                  placeholder="password"
                  className="input"
                />

                <div className="input-icon">
                  <LockSvg />
                </div>
              </div>
            </div>

            <p className="text-end underline text-auth-blue text-sm">
              Forgot Password
            </p>

            <button
              type="submit"
              className="bg-primary rounded-lg text-white font-bold py-3 hover:cursor-pointer shadow-2xl shadow-primary"
            >
              Login now
            </button>
          </div>
        </Form>
      </Formik>

      <div className="flex items-center gap-5">
        <div className="bg-auth-gray h-[1px] w-full" />
        <p className="text-auth-gray text-sm">OR</p>
        <div className="bg-auth-gray h-[1px] w-full" />
      </div>

      <button
        onClick={() => navigate("/auth/register")}
        className="border border-primary py-3 rounded-lg hover:cursor-pointer font-bold bg-transparent text-primary"
      >
        Signup now
      </button>
    </div>
  );
};

export default AuthPage;
