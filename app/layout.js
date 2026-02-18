import "./globals.css";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v13-appRouter";
import { ThemeProvider } from "@mui/material";

import { darkTheme } from "@/theme";
import { NextIntlClientProvider } from "next-intl";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import AosAnimate from "@/components/Aos/AosAnimate";
import Logo from "@/components/Logo/Logo";
import React from "react";
import Image from "next/image";

export const metadata = {
  title: "Dionix Ride",
  description: "Dionix Ride angajeaza soferi uber si bolt",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <p style={{ position: "absolute", top: 0, left: 0, zIndex: -999 }}>
          test
        </p>
        <NextIntlClientProvider>
          <AppRouterCacheProvider options={{ enableCssLayer: true }}>
            <ThemeProvider theme={darkTheme}>
              <Header />
              <main>{children} </main>
              <Footer />
            </ThemeProvider>
          </AppRouterCacheProvider>
          <AosAnimate />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
