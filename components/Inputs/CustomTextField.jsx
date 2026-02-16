import React from "react";
import TextField from "@mui/material/TextField";
import { useTheme } from "@mui/material/styles";
const CustomTextField = ({
  label,
  height,
  name,
  borderRadius = ".5rem",
  sx,
  type,
  size,
  onChange,

  backgroundColor,
  ...rest
}) => {
  const theme = useTheme();

  return (
    <TextField
      label={label}
      type={type}
      size={size}
      name={name}
      onChange={onChange}
      variant="outlined"
      InputLabelProps={{
        sx: {
          backgroundColor,
        },
      }}
      inputProps={{
        style: {
          MozAppearance: "textfield", // Firefox
        },
      }}
      sx={{
        "& .MuiOutlinedInput-root": {
          borderRadius: borderRadius,
          height,

          "& fieldset": {
            border: `1px solid ${theme.palette.primary.main}`,
          },
          "&:focus fieldset": {
            border: `2px solid ${theme.palette.primary.main}`,
          },
          "&:hover fieldset": {
            borderColor: theme.palette.primary.main,
          },
        },
        "& input::-webkit-outer-spin-button, & input::-webkit-inner-spin-button":
          {
            WebkitAppearance: "none",
            margin: 0,
          },
        backgroundColor,
        borderRadius: borderRadius,
        boxShadow: theme.shadows[0],
        ...sx,
      }}
      {...rest}
    />
  );
};

export default CustomTextField;
