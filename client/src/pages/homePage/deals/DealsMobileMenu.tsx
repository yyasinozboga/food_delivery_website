import React from "react";

type Props = {
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setSelected: React.Dispatch<React.SetStateAction<string>>;
  isOpen: boolean;
  selected: string;
};

type BtnProps = {
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setSelected: React.Dispatch<React.SetStateAction<string>>;
  text: string;
};

const DealsMobileMenu: React.FC<Props> = ({
  setIsOpen,
  setSelected,
  isOpen,
  selected,
}) => {
  return (
    <div className="grid grid-cols-1 divide-y-1 divide-dark border-t-1 border-dark">
      <Btn text="Vegan" setIsOpen={setIsOpen} setSelected={setSelected} />
      <Btn text="Sushi" setIsOpen={setIsOpen} setSelected={setSelected} />
      <Btn
        text="Pizza & Fast Food"
        setIsOpen={setIsOpen}
        setSelected={setSelected}
      />
      <Btn text="Others" setIsOpen={setIsOpen} setSelected={setSelected} />
    </div>
  );
};

export default DealsMobileMenu;

const Btn: React.FC<BtnProps> = ({ setIsOpen, setSelected, text }) => (
  <button
    onClick={(e: React.MouseEvent) => {
      setIsOpen(false);
      setSelected(e.currentTarget.textContent);
    }}
    className="text-[10px] py-2"
  >
    {text}
  </button>
);
