"use client";
import React from "react";
import { Box, Container, Typography, useTheme } from "@mui/material";
import { useTranslations } from "next-intl";

function Footer() {
  const t = useTranslations("footer");
  const theme = useTheme();
  const currentYear = new Date().getFullYear();
  return (
    <Box
      sx={{
        background: theme.palette.background.default,
        paddingTop: "1rem",
        paddingBottom: "1rem",
      }}
    >
      <Container
        sx={{
          display: "flex",
          justifyContent: "space-between",
          flexDirection: { xs: "column", md: "row" },
          alignItems: "center",
          gap: ".5rem",
        }}
      >
        <Typography
          component={"p"}
          color={theme.palette.text.primary}
          textAlign={"center"}
        >
          © {currentYear} {t("copyright")}
        </Typography>
        <Box sx={{ display: "flex", flexDirection: "column", gap: ".5rem" }}>
          <Typography
            component={"p"}
            color={theme.palette.text.primary}
            textAlign={"center"}
          >
            {t("links.terms")}
          </Typography>
          <Typography
            component={"p"}
            color={theme.palette.text.primary}
            textAlign={"center"}
          >
            {t("links.privacy")}
          </Typography>
        </Box>
        <Typography
          component={"p"}
          color={theme.palette.text.primary}
          textAlign={"center"}
        >
          {t.rich("links.credits", {
            b: (chunks) => (
              <a
                style={{
                  color: theme.palette.primary.main,
                  fontWeight: "bold",
                  textDecoration: "none",
                }}
                href={"https://andreipaven.com/"}
                target={"_blank"}
              >
                {chunks}
              </a>
            ),
          })}
        </Typography>
      </Container>
    </Box>
  );
}

export default Footer;
