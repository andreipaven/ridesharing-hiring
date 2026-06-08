"use client";

import { createTheme } from "@mui/material/styles";

const fontFamily = [
  "Montserrat",
  "Inter",
  "-apple-system",
  "BlinkMacSystemFont",
  '"Segoe UI"',
  "sans-serif",
].join(",");

const breakpoints = {
  values: {
    xs: 0,
    sm: 480,
    md: 768,
    lg: 1024,
    xl: 1440,
  },
};

const shape = {
  borderRadius: 12,
};

const shadows = [
  "none",
  "0 1px 2px rgba(6, 15, 24, 0.18)",
  "0 8px 24px rgba(6, 15, 24, 0.22)",
  "0 14px 42px rgba(6, 15, 24, 0.28)",
  "0 18px 56px rgba(6, 15, 24, 0.34)",
  "0 22px 72px rgba(6, 15, 24, 0.38)",
  "0 26px 84px rgba(6, 15, 24, 0.42)",
  "0 30px 96px rgba(6, 15, 24, 0.46)",
  "0 34px 108px rgba(6, 15, 24, 0.5)",
  "0 38px 120px rgba(6, 15, 24, 0.54)",
  "0 42px 132px rgba(6, 15, 24, 0.58)",
  "0 46px 144px rgba(6, 15, 24, 0.62)",
  "0 50px 156px rgba(6, 15, 24, 0.66)",
  "0 54px 168px rgba(6, 15, 24, 0.7)",
  "0 58px 180px rgba(6, 15, 24, 0.74)",
  "0 62px 192px rgba(6, 15, 24, 0.78)",
  "0 66px 204px rgba(6, 15, 24, 0.82)",
  "0 70px 216px rgba(6, 15, 24, 0.86)",
  "0 74px 228px rgba(6, 15, 24, 0.9)",
  "0 78px 240px rgba(6, 15, 24, 0.94)",
  "0 82px 252px rgba(6, 15, 24, 0.96)",
  "0 86px 264px rgba(6, 15, 24, 0.97)",
  "0 90px 276px rgba(6, 15, 24, 0.98)",
  "0 94px 288px rgba(6, 15, 24, 0.99)",
  "0 98px 300px rgba(6, 15, 24, 1)",
];

const components = {
  MuiCssBaseline: {
    styleOverrides: {
      body: {
        backgroundColor: "#080A0D",
      },
    },
  },
  MuiContainer: {
    defaultProps: {
      maxWidth: "lg",
    },
    styleOverrides: {
      root: {
        paddingLeft: "1rem",
        paddingRight: "1rem",
      },
    },
  },
  MuiButton: {
    defaultProps: {
      disableElevation: true,
    },
    styleOverrides: {
      root: {
        borderRadius: 999,
        minHeight: 42,
        fontWeight: 800,
        letterSpacing: 0,
        transition:
          "transform 180ms ease, background-color 180ms ease, color 180ms ease, border-color 180ms ease, box-shadow 180ms ease",
        "&:hover": {
          transform: "translateY(-1px)",
        },
        "&:focus-visible": {
          outline: "3px solid rgba(50, 224, 196, 0.55)",
          outlineOffset: 3,
        },
      },
    },
  },
  MuiCard: {
    styleOverrides: {
      root: {
        border: "1px solid rgba(252, 255, 252, 0.1)",
        backgroundImage: "none",
        transition:
          "transform 220ms ease, border-color 220ms ease, box-shadow 220ms ease",
        "&:not(form):hover": {
          transform: "translateY(-2px)",
          borderColor: "rgba(54, 240, 194, 0.28)",
        },
      },
    },
  },
  MuiTextField: {
    defaultProps: {
      variant: "outlined",
    },
  },
  MuiOutlinedInput: {
    styleOverrides: {
      root: {
        transition:
          "border-color 180ms ease, box-shadow 180ms ease, background-color 180ms ease",
      },
    },
  },
};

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
  typography: {
    fontFamily,
  },
  breakpoints,
  shape,
  shadows,
  components,
});

export const darkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#36F0C2",
      contrastText: "#FCFFFC",
      dark: "#10B98E",
      light: "#92FFE2",
    },
    secondary: {
      main: "#43B5FF",
      contrastText: "#061018",
    },
    success: {
      main: "#52F27A",
    },
    warning: {
      main: "#F4C95D",
    },
    text: {
      primary: "#FCFFFC",
      secondary: "#A9B6B4",
      disabled: "#687371",
      light: "#061018",
    },
    background: {
      default: "#080A0D",
      paper: "#11161C",
      dark: "#FCFFFC",
      elevated: "#171E25",
      subtle: "#0D1116",
    },
    action: {
      active: "#36F0C2",
      hover: "#20CFA3",
      selected: "rgba(54, 240, 194, 0.16)",
      disabled: "#4D5856",
    },
    divider: "rgba(252, 255, 252, 0.12)",
  },
  typography: {
    fontFamily,
    h1: {
      fontSize: "clamp(2.75rem, 7vw, 5.8rem)",
      lineHeight: 0.96,
      fontWeight: 900,
      letterSpacing: 0,
    },
    h2: {
      fontSize: "clamp(2.25rem, 5vw, 4.2rem)",
      lineHeight: 1,
      fontWeight: 900,
      letterSpacing: 0,
    },
    h3: {
      fontSize: "clamp(2rem, 4vw, 3.35rem)",
      lineHeight: 1.05,
      fontWeight: 900,
      letterSpacing: 0,
    },
    h4: {
      fontSize: "clamp(1.5rem, 2.8vw, 2.25rem)",
      lineHeight: 1.12,
      fontWeight: 850,
      letterSpacing: 0,
    },
    h5: {
      fontSize: "clamp(1.15rem, 2vw, 1.55rem)",
      lineHeight: 1.2,
      fontWeight: 800,
      letterSpacing: 0,
    },
    h6: {
      fontSize: "1rem",
      lineHeight: 1.3,
      fontWeight: 800,
      letterSpacing: 0,
    },
    body1: {
      fontSize: "1rem",
      lineHeight: 1.75,
      letterSpacing: 0,
    },
    body2: {
      fontSize: "0.925rem",
      lineHeight: 1.65,
      letterSpacing: 0,
    },
    button: {
      fontWeight: 800,
      letterSpacing: 0,
      textTransform: "none",
    },
  },
  breakpoints,
  shape,
  shadows,
  components,
});
