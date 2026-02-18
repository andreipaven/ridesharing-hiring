"use client";

import React, { useState } from "react";
import {
  AppBar,
  Box,
  Container,
  Drawer,
  Toolbar,
  useTheme,
} from "@mui/material";
import CustomButton from "@/components/Buttons/CustomButton";
import { useTranslations } from "next-intl";
import Logo from "@/components/Logo/Logo";
import Link from "next/link";
import MenuIcon from "@mui/icons-material/Menu";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";

function Header() {
  const t = useTranslations("header");
  const theme = useTheme();
  const pathname = usePathname();
  const router = useRouter();

  const scrollMove = (id) => {
    const section = document.getElementById(id);
    if (section) {
      const yOffset = -64; // -4rem
      const y =
        section.getBoundingClientRect().top + window.pageYOffset + yOffset;
      console.log(pathname);

      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const scrollToSection = (id) => {
    console.log(pathname);
    if (pathname === "/jobs") {
      router.push("/");
      setTimeout(() => {
        scrollMove(id);
      }, 300);
    } else {
      scrollMove(id);
    }
  };

  const [openDrawer, setOpenDrawer] = useState(false);

  const toggleDrawer = (newOpen) => () => {
    setOpenDrawer(newOpen);
  };

  const optionsNav = () => {
    return (
      <>
        <CustomButton
          onClick={() => {
            scrollToSection("homeSection");
            toggleDrawer(false)();
          }}
          title={t("home")}
          color={theme.palette.text.primary}
          hoverColor={theme.palette.action.hover}
        />
        <CustomButton
          title={t("about")}
          onClick={() => {
            scrollToSection("aboutSection");
            toggleDrawer(false)();
          }}
          color={theme.palette.text.primary}
          hoverColor={theme.palette.action.hover}
        />
        <CustomButton
          title={t("contact")}
          onClick={() => {
            scrollToSection("contactSection");
            toggleDrawer(false)();
          }}
          color={theme.palette.text.primary}
          hoverColor={theme.palette.action.hover}
        />
        <Box
          sx={{
            background: theme.palette.primary.main,
            color: theme.palette.primary.contrastText,
            textDecoration: "none",
            padding: ".5rem 2rem",
            borderRadius: ".5rem",
            ":hover": {
              background: theme.palette.action.hover,
            },
            fontWeight: "bold",
          }}
          component={Link}
          href={"jobs"}
          onClick={toggleDrawer(false)}
        >
          {t("applyNow")}
        </Box>
      </>
    );
  };

  return (
    <AppBar
      position="fixed"
      sx={{
        height: "4rem",
        background: theme.palette.background.default,
      }}
      data-aos="fade-down"
      elevation={0}
    >
      <Container
        sx={{
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <Logo width={"4rem"} height={"4rem"} />
        <Toolbar sx={{ display: { xs: "none", md: "flex" }, gap: "1rem" }}>
          {optionsNav()}
        </Toolbar>
        <Box sx={{ display: { xs: "flex", md: "none" } }}>
          <CustomButton onClick={toggleDrawer(!openDrawer)} value={"Open menu"}>
            <MenuIcon
              sx={{ color: theme.palette.primary.dark }}
              fontSize={"large"}
            />
          </CustomButton>
          <Drawer
            open={openDrawer}
            anchor={"left"}
            onClose={toggleDrawer(false)}
            PaperProps={{
              sx: {
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                background: theme.palette.background.paper,
                padding: "1rem",
                gap: "1rem",
                width: "70%",
              },
            }}
          >
            <Logo
              width={"4rem"}
              height={"4rem"}
              style={{ position: "fixed", top: "1rem" }}
            />
            {optionsNav()}
          </Drawer>
        </Box>
      </Container>
    </AppBar>
  );
}

export default Header;
