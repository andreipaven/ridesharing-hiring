"use client";

import React, { useState } from "react";
import {
  AppBar,
  Box,
  Button,
  Container,
  Divider,
  Drawer,
  Stack,
  Toolbar,
  useTheme,
} from "@mui/material";
import { useTranslations } from "next-intl";
import Logo from "@/components/Logo/Logo";
import Link from "next/link";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { usePathname, useRouter } from "next/navigation";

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

      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const scrollToSection = (id) => {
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
        <Button
          onClick={() => {
            scrollToSection("homeSection");
            toggleDrawer(false)();
          }}
          sx={{
            color: theme.palette.text.secondary,
            px: 1.5,
            "&:hover": {
              color: theme.palette.text.primary,
              backgroundColor: "rgba(252, 255, 252, 0.06)",
            },
          }}
        >
          {t("home")}
        </Button>
        <Button
          onClick={() => {
            scrollToSection("aboutSection");
            toggleDrawer(false)();
          }}
          sx={{
            color: theme.palette.text.secondary,
            px: 1.5,
            "&:hover": {
              color: theme.palette.text.primary,
              backgroundColor: "rgba(252, 255, 252, 0.06)",
            },
          }}
        >
          {t("about")}
        </Button>
        <Button
          onClick={() => {
            scrollToSection("contactSection");
            toggleDrawer(false)();
          }}
          sx={{
            color: theme.palette.text.secondary,
            px: 1.5,
            "&:hover": {
              color: theme.palette.text.primary,
              backgroundColor: "rgba(252, 255, 252, 0.06)",
            },
          }}
        >
          {t("contact")}
        </Button>
        <Button
          sx={{
            background: "linear-gradient(135deg, #36F0C2 0%, #43B5FF 100%)",
            color: theme.palette.secondary.contrastText,
            textDecoration: "none",
            px: 2.4,
            ml: { xs: 0, md: 0.5 },
            boxShadow: "0 12px 30px rgba(54, 240, 194, 0.22)",
            "&:hover": {
              boxShadow: "0 16px 42px rgba(67, 181, 255, 0.26)",
            },
          }}
          component={Link}
          href={"/jobs"}
          onClick={toggleDrawer(false)}
          aria-label={t("applyNow")}
        >
          {t("applyNow")}
        </Button>
      </>
    );
  };

  return (
    <AppBar
      position="fixed"
      sx={{
        background: "rgba(8, 10, 13, 0.72)",
        borderBottom: `1px solid ${theme.palette.divider}`,
        backdropFilter: "blur(18px)",
        WebkitBackdropFilter: "blur(18px)",
      }}
      data-aos="fade-down"
      elevation={0}
    >
      <Container
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          minHeight: "4.75rem",
        }}
      >
        <Box
          component={Link}
          href="/"
          aria-label="Company name"
          sx={{
            display: "inline-flex",
            alignItems: "center",
            width: { xs: "4.25rem", md: "5rem" },
            height: { xs: "3rem", md: "3.35rem" },
            textDecoration: "none",
          }}
        >
          <Logo width={"100%"} height={"100%"} />
        </Box>
        <Toolbar
          component="nav"
          aria-label="Navigare principala"
          sx={{
            display: { xs: "none", md: "flex" },
            gap: 0.5,
            minHeight: "auto",
            p: "0 !important",
          }}
        >
          {optionsNav()}
        </Toolbar>
        <Box sx={{ display: { xs: "flex", md: "none" } }}>
          <Button
            onClick={toggleDrawer(!openDrawer)}
            aria-label={"Deschide meniul"}
            aria-haspopup="dialog"
            aria-expanded={openDrawer}
            aria-controls="mobile-navigation"
            sx={{
              width: 44,
              height: 44,
              minWidth: 44,
              color: theme.palette.text.primary,
              backgroundColor: "rgba(252, 255, 252, 0.06)",
              border: `1px solid ${theme.palette.divider}`,
            }}
          >
            <MenuIcon fontSize={"large"} />
          </Button>
          <Drawer
            id="mobile-navigation"
            open={openDrawer}
            anchor={"right"}
            onClose={toggleDrawer(false)}
            ModalProps={{
              keepMounted: true,
            }}
            PaperProps={{
              sx: {
                background:
                  "linear-gradient(180deg, rgba(17, 22, 28, 0.98), rgba(8, 10, 13, 0.98))",
                borderLeft: `1px solid ${theme.palette.divider}`,
                width: "min(86vw, 22rem)",
                color: theme.palette.text.primary,
                p: 2,
              },
              textDecoration: "none",
            }}
          >
            <Stack gap={2} height="100%">
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
              >
                <Logo width={"4.25rem"} height={"3rem"} />
                <Button
                  onClick={toggleDrawer(false)}
                  aria-label="Inchide meniul"
                  sx={{
                    width: 42,
                    height: 42,
                    minWidth: 42,
                    color: theme.palette.text.primary,
                    backgroundColor: "rgba(252, 255, 252, 0.06)",
                  }}
                >
                  <CloseIcon />
                </Button>
              </Stack>
              <Divider sx={{ borderColor: theme.palette.divider }} />
              <Stack
                component="nav"
                aria-label="Navigare mobila"
                gap={1}
                sx={{
                  "& .MuiButton-root": {
                    justifyContent: "flex-start",
                    minHeight: 48,
                    width: "100%",
                  },
                }}
              >
                {optionsNav()}
              </Stack>
            </Stack>
          </Drawer>
        </Box>
      </Container>
    </AppBar>
  );
}

export default Header;
