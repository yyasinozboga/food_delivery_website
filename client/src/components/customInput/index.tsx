import { TextField } from "@mui/material";
import React from "react";

type Props = {
  label: string;
  type: string;
  name: string;
  handleChange: {
    (e: React.ChangeEvent<any>): void;
    <T = string | React.ChangeEvent<any>>(
      field: T
    ): T extends React.ChangeEvent<any>
      ? void
      : (e: string | React.ChangeEvent<any>) => void;
  };
  value?: string;
};

const CustomInput: React.FC<Props> = ({
  label,
  type,
  name,
  handleChange,
  value,
}) => {
  return (
    <TextField
      type={type}
      id="outlined-basic"
      variant="outlined"
      label={label}
      name={name}
      value={value}
      onChange={handleChange}
      sx={{
        width: "100%",
        "& .MuiOutlinedInput-root": {
          borderRadius: "12px",

          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: "#ccc !important",
          },
        },

        "& .MuiOutlinedInput-notchedOutline": {
          borderColor: "#ccc",
          borderWidth: "1px !important",
        },

        "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline":
          {
            borderColor: "black !important",
            borderWidth: "1px !important",
          },

        "& .MuiInputLabel-root.Mui-focused": {
          color: "black",
        },
      }}
    />
  );
};

export default CustomInput;
