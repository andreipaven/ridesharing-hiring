"use client";

import React from "react";
import { Box, Container, Typography, useTheme } from "@mui/material";
import { useTranslations } from "next-intl";
import Link from "next/link";

function HeroSection() {
  const t = useTranslations("home.heroSection");
  const theme = useTheme();
  return (
    <Box
      sx={{
        background: theme.palette.background.default,
        paddingTop: "6rem",
        paddingBottom: "2rem",
      }}
      id={"homeSection"}
    >
      <Container
        sx={{ display: "flex", flexDirection: "column", gap: "1rem" }}
        data-aos={"fade-right"}
      >
        <Box>
          <Typography variant="h3" color={theme.palette.text.primary}>
            {t.rich("title", {
              b: (chunks) => (
                <span style={{ color: theme.palette.primary.main }}>
                  {chunks}
                </span>
              ),
            })}
          </Typography>
          <Typography color={theme.palette.text.primary}>
            {t("subtitle")}
          </Typography>
        </Box>
        <Box
          sx={{
            background: theme.palette.primary.main,
            color: theme.palette.primary.contrastText,
            textDecoration: "none",
            padding: ".5rem 2rem",
            borderRadius: ".5rem",
            width: "fit-content",
            ":hover": {
              background: theme.palette.action.hover,
            },
            fontWeight: "bold",
          }}
          component={Link}
          href={"jobs"}
        >
          {t("applyNow")}
        </Box>
      </Container>
    </Box>
  );
}

export default HeroSection;
