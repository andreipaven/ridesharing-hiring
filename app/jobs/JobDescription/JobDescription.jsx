"use client";

import React from "react";
import {
  Box,
  Container,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { useTranslations } from "next-intl";

function JobDescription() {
  const t = useTranslations("jobs");
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  return (
    <Box
      sx={{
        background: theme.palette.background.default,
        paddingTop: "6rem",
        paddingBottom: "2rem",
        color: theme.palette.text.primary,
      }}
    >
      <Container
        sx={{ display: "flex", flexDirection: "column", gap: ".5rem" }}
      >
        <Typography
          variant={"h3"}
          sx={{ textAlign: "center" }}
          data-aos={"zoom-in"}
        >
          {t("title")}
        </Typography>
        <Box
          sx={{ display: "flex", gap: ".5rem" }}
          data-aos={isMobile ? "fade-up" : "fade-right"}
        >
          <Typography fontWeight={"bold"}>{t("role.label")}</Typography>
          <Typography>{t("role.value")}</Typography>
        </Box>
        <Box
          sx={{ display: "flex", flexDirection: "column" }}
          data-aos={isMobile ? "fade-up" : "fade-right"}
        >
          <Typography fontWeight={"bold"}>{t("description.label")}</Typography>
          <Typography>{t("description.text")}</Typography>
        </Box>
        <Box
          sx={{ display: "flex", flexDirection: "column" }}
          data-aos={isMobile ? "fade-up" : "fade-right"}
        >
          <Typography fontWeight={"bold"}>{t("requirements.title")}</Typography>
          <ul style={{ margin: 0 }}>
            <li>
              <Typography>{t("requirements.items.ageLimit")}</Typography>
            </li>
            <li>
              <Typography>{t("requirements.items.license")}</Typography>
            </li>
            <li>
              <Typography>{t("requirements.items.certificate")}</Typography>
            </li>
            <li>
              <Typography>{t("requirements.items.car")}</Typography>
            </li>
            <li>
              <Typography>{t("requirements.items.smartphone")}</Typography>
            </li>
          </ul>
        </Box>
        <Box
          sx={{ display: "flex", flexDirection: "column" }}
          data-aos={isMobile ? "fade-up" : "fade-right"}
        >
          <Typography fontWeight={"bold"}>{t("benefits.title")}</Typography>
          <ul style={{ margin: 0 }}>
            <li>
              <Typography>{t("benefits.items.schedule")}</Typography>
            </li>
            <li>
              <Typography>{t("benefits.items.earnings")}</Typography>
            </li>
          </ul>
        </Box>
      </Container>
    </Box>
  );
}

export default JobDescription;
