import React from "react";

type Props = {
  children: React.ReactNode;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  designs?: string;
};

const Modal: React.FC<Props> = ({ children, setIsOpen, designs }) => {
  return (
    <>
      <div
        className="backdrop"
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />

      <div className="modal-container">
        <div className={`modal ${designs && designs}`}>{children}</div>
      </div>
    </>
  );
};

export default Modal;
