import "./globals.css";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v13-appRouter";
import { CssBaseline, ThemeProvider } from "@mui/material";

import { darkTheme } from "@/theme";
import { NextIntlClientProvider } from "next-intl";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import AosAnimate from "@/components/Aos/AosAnimate";
import React from "react";

export const metadata = {
  title: "Company name",
  description: "Company name angajeaza soferi uber si bolt",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ro">
      <body>
        <NextIntlClientProvider>
          <AppRouterCacheProvider options={{ enableCssLayer: true }}>
            <ThemeProvider theme={darkTheme}>
              <CssBaseline />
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
