import { MenuItem, Select } from "@mui/material";
import React from "react";
import countries from "world-countries";

type Props = {
  name: string;
  handleChange: {
    (e: React.ChangeEvent<any>): void;
    <T = string | React.ChangeEvent<any>>(
      field: T
    ): T extends React.ChangeEvent<any>
      ? void
      : (e: string | React.ChangeEvent<any>) => void;
  };
  value: string;
};

const CustomSelect: React.FC<Props> = ({ name, handleChange, value }) => {
  const getCountryCode = () => {
    const newContries = countries.map(({ flag, idd: { root, suffixes } }) => {
      const code = root + suffixes[0];

      return {
        label: `${flag} ${code}`,
        value: code,
      };
    });

    return newContries;
  };

  return (
    <Select
      value={value}
      onChange={(e) => {
        handleChange(e);
      }}
      name={name}
      sx={{
        width: "120px",
        borderRadius: "12px",
        fontSize: "0.875rem",
        "& .MuiOutlinedInput-notchedOutline": {
          borderColor: "grey.400",
        },
        "&:hover .MuiOutlinedInput-notchedOutline": {
          borderColor: "grey.600",
        },
        "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
          borderColor: "black",
          borderWidth: "1px",
        },
        "& .MuiOutlinedInput-root": {
          "&.Mui-focused fieldset": {
            outline: "none",
          },
        },
      }}
    >
      {getCountryCode().map(({ label, value }, i) => (
        <MenuItem key={i} value={value}>
          {label}
        </MenuItem>
      ))}
    </Select>
  );
};

export default CustomSelect;
