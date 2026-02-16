"use client";

import { createTheme } from "@mui/material/styles";

export const lightTheme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#00B9FF",
      contrastText: "#FFFFFF",
      dark: "#000000",
      light: "#ffffff",
    },
    secondary: {
      main: "#32E0C4",
      contrastText: "#FFFFFF",
    },
    text: {
      primary: "#212121",
      secondary: "#555555",
      disabled: "#999999",
    },
    background: {
      default: "#FFFFFF",
      paper: "#F5F5F5",
    },
    action: {
      active: "#00B9FF",
      hover: "#0092ca",
      selected: "#B2F0FF",
      disabled: "#cfd8dc",
    },
    divider: "#8a8a8a",
  },

  breakpoints: {
    values: {
      xs: 0,
      sm: 480,
      md: 768,
      lg: 1024,
      xl: 1440,
    },
  },
  shadows: [
    "none",
    "rgba(100, 100, 111, 0.2) 0px 7px 29px 0px",
    "rgba(100, 100, 111, 0.4) 0px 7px 29px 0px",
    "0px 2px 5px 0px #000000",
    "0px 2px 5px 0px #000000",
    "0px 2px 5px 0px #000000",
    "0px 2px 5px 0px #000000",
    "0px 2px 5px 0px #000000",
    "0px 2px 5px 0px #000000",
    "0px 2px 5px 0px #000000",
    "0px 2px 5px 0px #000000",
    "0px 2px 5px 0px #000000",
    "0px 2px 5px 0px #000000",
    "0px 2px 5px 0px #000000",
    "0px 2px 5px 0px #000000",
    "0px 2px 5px 0px #000000",
    "0px 2px 5px 0px #000000",
    "0px 2px 5px 0px #000000",
    "0px 2px 5px 0px #000000",
    "0px 2px 5px 0px #000000",
    "0px 2px 5px 0px #000000",
    "0px 2px 5px 0px #000000",
    "0px 2px 5px 0px #000000",
    "0px 2px 5px 0px #000000",
    "0px 2px 5px 0px #000000",
  ],
});

export const darkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#009D27",
      contrastText: "#FCFFFC",
      dark: "#FCFFFC",
      light: "#1B1B1B",
    },
    secondary: {
      main: "#32E0C4",
      contrastText: "#000000",
    },
    text: {
      primary: "#FCFFFC",
      secondary: "#CCCCCC",
      disabled: "#777777",
      light: "#1b1b1b",
    },
    background: {
      default: "#1B1B1B",
      paper: "#1E1E1E",
      dark: "#FCFFFC",
    },
    action: {
      active: "#008229",
      hover: "#008229",
      selected: "#008229",
      disabled: "#555555",
    },
    divider: "#1b1b1b",
  },

  breakpoints: {
    values: {
      xs: 0,
      sm: 480,
      md: 768,
      lg: 1024,
      xl: 1440,
    },
  },
  shadows: [
    "none",
    "rgba(0, 0, 0, 0.7) 0px 7px 29px 0px;",
    "rgba(0, 0, 0, 0.3) 0px 7px 29px 0px;",
    "rgba(255, 255, 255, 0.3) 0px 2px 10px 0px;",
    "0px 2px 5px 0px #000000",
    "0px 2px 5px 0px #000000",
    "0px 2px 5px 0px #000000",
    "0px 2px 5px 0px #000000",
    "0px 2px 5px 0px #000000",
    "0px 2px 5px 0px #000000",
    "0px 2px 5px 0px #000000",
    "0px 2px 5px 0px #000000",
    "0px 2px 5px 0px #000000",
    "0px 2px 5px 0px #000000",
    "0px 2px 5px 0px #000000",
    "0px 2px 5px 0px #000000",
    "0px 2px 5px 0px #000000",
    "0px 2px 5px 0px #000000",
    "0px 2px 5px 0px #000000",
    "0px 2px 5px 0px #000000",
    "0px 2px 5px 0px #000000",
    "0px 2px 5px 0px #000000",
    "0px 2px 5px 0px #000000",
    "0px 2px 5px 0px #000000",
    "0px 2px 5px 0px #000000",
  ],
});
