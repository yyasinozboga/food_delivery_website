import React, { useState } from "react";

type Props = {
  text: string;
  selected: string;
  setSelected: React.Dispatch<React.SetStateAction<string>>;
};

const InfoTop = () => {
  const [selected, setSelected] = useState("Frequent Questions");

  return (
    <div className="flex items-center justify-between">
      <h2 className="text-[32px] font-bold">Know more about us!</h2>

      <div className="flex items-center gap-3">
        <Btn
          text="Frequent Questions"
          selected={selected}
          setSelected={setSelected}
        />
        <Btn text="Who we are?" selected={selected} setSelected={setSelected} />
        <Btn
          text="Partner Program"
          selected={selected}
          setSelected={setSelected}
        />
        <Btn
          text="Help & Support"
          selected={selected}
          setSelected={setSelected}
        />
      </div>
    </div>
  );
};

export default InfoTop;

const Btn: React.FC<Props> = ({ text, selected, setSelected }) => (
  <button
    className={`info-btn ${selected === text && "info-btn-active"}`}
    onClick={() => setSelected(text)}
  >
    {text}
  </button>
);
