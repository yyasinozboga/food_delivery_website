import React, { useState } from "react";
import Modal from "../modal";
import CustomInput from "../customInput";
import { Form, Formik } from "formik";
import { useLogin } from "../../service/auth";
import BackArrowSvg from "../../assets/icons/BackArrowSvg";

type Props = {
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

const LoginModal: React.FC<Props> = ({ setIsOpen }) => {
  const [index, setIndex] = useState<number>(0);
  const { mutate } = useLogin();

  return (
    <Modal setIsOpen={setIsOpen} designs="max-w-sm!">
      <div className="p-2 relative">
        {index === 0 ? (
          <>
            <h1 className="text-2xl font-medium">Welcome!</h1>

            <p>Sign up or log in to continue</p>

            <div className="mt-10 flex flex-col gap-3">
              <button className="btn" onClick={() => setIndex(1)}>
                Login
              </button>

              <button className="btn bg-transparent text-primary border border-primary">
                Sign up
              </button>
            </div>
          </>
        ) : (
          <>
            <button
              className="absolute top-0 start-0 modal-close-btn"
              onClick={() => setIndex(0)}
            >
              <BackArrowSvg width={25} height={25} />
            </button>

            <div className="mt-15">
              <h1 className="text-lg font-medium">
                What is your login information?
              </h1>

              <p>We will check if you have a registered account.</p>

              <Formik
                initialValues={{
                  email: "",
                  password: "",
                }}
                onSubmit={(values) => {
                  mutate(values);
                  setIsOpen(false);
                }}
              >
                {({ handleChange }) => (
                  <Form>
                    <div className="flex flex-col gap-3 mt-5">
                      <CustomInput
                        label="Email"
                        handleChange={handleChange}
                        name="email"
                        type="text"
                      />

                      <CustomInput
                        label="Password"
                        handleChange={handleChange}
                        name="password"
                        type="password"
                      />

                      <button type="submit" className="btn mt-5">
                        Login
                      </button>
                    </div>
                  </Form>
                )}
              </Formik>
            </div>
          </>
        )}
      </div>
    </Modal>
  );
};

export default LoginModal;
