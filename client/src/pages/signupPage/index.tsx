import { Field, Form, Formik } from "formik";
import React from "react";
import Logo from "../../assets/images/LOGO 1.png";
import { useRegister } from "../../service/auth";
import { useNavigate } from "react-router";

const SignupPage = () => {
  const { mutate } = useRegister();
  const navigate = useNavigate();

  interface Values {
    username: string;
    name: string;
    surname: string;
    email: string;
    password: string;
    passwordConfirm: string;
  }

  const initialValues: Values = {
    username: "",
    name: "",
    surname: "",
    email: "",
    password: "",
    passwordConfirm: "",
  };

  return (
    <div className="flex flex-col gap-10 w-[800px] justify-center h-screen mx-auto">
      <div className="flex flex-col items-center gap-2">
        <img src={Logo} alt="Logo" className="w-40" />
        <h1 className="text-auth font-semibold">Create your account</h1>
      </div>

      <Formik
        initialValues={initialValues}
        onSubmit={(values: Values) => mutate(values)}
      >
        <Form>
          <div className="flex flex-col gap-10">
            <div className="grid grid-cols-2 gap-10">
              <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-2">
                  <label className="text-auth" htmlFor="username">
                    Username
                  </label>
                  <Field
                    id="username"
                    name="username"
                    placeholder="username"
                    className="input h-[50px] rounded-lg pr-5"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-auth" htmlFor="name">
                    Name
                  </label>
                  <Field
                    id="name"
                    name="name"
                    placeholder="name"
                    className="input h-[50px] rounded-lg pr-5"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-auth" htmlFor="surname">
                    Surname
                  </label>
                  <Field
                    id="surname"
                    name="surname"
                    placeholder="surname"
                    className="input h-[50px] rounded-lg pr-5"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-2">
                  <label className="text-auth" htmlFor="email">
                    Email Address
                  </label>
                  <Field
                    id="email"
                    name="email"
                    placeholder="youremail@gmail.com"
                    type="email"
                    className="input h-[50px] rounded-lg pr-5"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-auth" htmlFor="password">
                    Password
                  </label>
                  <Field
                    id="password"
                    name="password"
                    placeholder="password"
                    className="input h-[50px] rounded-lg pr-5"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-auth" htmlFor="passwordConfirm">
                    Password Confirm
                  </label>
                  <Field
                    id="passwordConfirm"
                    name="passwordConfirm"
                    placeholder="password"
                    className="input h-[50px] rounded-lg pr-5"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="bg-primary rounded-lg text-white font-bold py-3 hover:cursor-pointer shadow-2xl shadow-primary w-[400px] mx-auto"
            >
              Singup now
            </button>
          </div>
        </Form>
      </Formik>

      <div className="flex flex-col gap-5 w-[400px] mx-auto">
        <div className="flex items-center gap-5">
          <div className="bg-auth-gray h-[1px] w-full" />
          <p className="text-auth-gray text-sm">OR</p>
          <div className="bg-auth-gray h-[1px] w-full" />
        </div>

        <button
          onClick={() => navigate("/auth/login")}
          className="border border-primary py-3 rounded-lg hover:cursor-pointer font-bold bg-transparent text-primary"
        >
          Login now
        </button>
      </div>
    </div>
  );
};

export default SignupPage;
