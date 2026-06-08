"use client";

import React from "react";
import {
  Box,
  Button,
  Chip,
  Container,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";
import { useTranslations } from "next-intl";
import Link from "next/link";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import SpeedIcon from "@mui/icons-material/Speed";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";

function HeroSection() {
  const t = useTranslations("home.heroSection");
  const aboutT = useTranslations("about");
  const theme = useTheme();
  const highlights = [
    { icon: <SpeedIcon />, label: aboutT("cards.c1.title") },
    { icon: <SupportAgentIcon />, label: aboutT("cards.c2.title") },
    { icon: <CheckCircleIcon />, label: aboutT("whyUs.title") },
  ];

  return (
    <Box
      sx={{
        position: "relative",
        background:
          "radial-gradient(circle at 78% 18%, rgba(67, 181, 255, 0.22), transparent 28rem), radial-gradient(circle at 12% 8%, rgba(54, 240, 194, 0.18), transparent 22rem), linear-gradient(180deg, #080A0D 0%, #0D1116 100%)",
        pt: { xs: "7rem", md: "9rem" },
        pb: { xs: 7, md: 10 },
        overflow: "hidden",
      }}
      id={"homeSection"}
    >
      <Container
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
          alignItems: "center",
          gap: { xs: 5, md: 5 },
          maxWidth: "68rem",
          mx: "auto",
        }}
        data-aos={"fade-right"}
      >
        <Stack gap={3} sx={{ maxWidth: "32rem" }}>
          <Chip
            label="Dionix Ride"
            sx={{
              alignSelf: "flex-start",
              color: theme.palette.primary.light,
              border: `1px solid ${theme.palette.divider}`,
              backgroundColor: "rgba(252, 255, 252, 0.06)",
              fontWeight: 800,
            }}
          />
          <Stack gap={2}>
            <Typography variant="h1" color={theme.palette.text.primary}>
              {t.rich("title", {
                b: (chunks) => (
                  <Box
                    component="span"
                    sx={{
                      background:
                        "linear-gradient(135deg, #36F0C2 0%, #43B5FF 100%)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    {chunks}
                  </Box>
                ),
              })}
            </Typography>
            <Typography
              color={theme.palette.text.secondary}
              sx={{
                maxWidth: "40rem",
                fontSize: { xs: "1.05rem", md: "1.25rem" },
                lineHeight: 1.75,
              }}
            >
              {t("subtitle")}
            </Typography>
          </Stack>

          <Stack
            direction={{ xs: "column", sm: "row" }}
            gap={1.5}
            alignItems={{ xs: "stretch", sm: "center" }}
          >
            <Button
              component={Link}
              href={"/jobs"}
              endIcon={<ArrowForwardIcon />}
              sx={{
                background:
                  "linear-gradient(135deg, #36F0C2 0%, #43B5FF 100%)",
                color: theme.palette.secondary.contrastText,
                px: 3,
                minHeight: 52,
                boxShadow: "0 18px 46px rgba(54, 240, 194, 0.24)",
              }}
            >
              {t("applyNow")}
            </Button>
            <Stack direction="row" gap={1} flexWrap="wrap">
              {highlights.slice(0, 2).map((item) => (
                <Chip
                  key={item.label}
                  icon={item.icon}
                  label={item.label}
                  sx={{
                    color: theme.palette.text.secondary,
                    backgroundColor: "rgba(252, 255, 252, 0.06)",
                    border: `1px solid ${theme.palette.divider}`,
                    "& .MuiChip-icon": {
                      color: theme.palette.primary.main,
                    },
                  }}
                />
              ))}
            </Stack>
          </Stack>
        </Stack>

        <Box
          sx={{
            position: "relative",
            minHeight: { xs: 320, md: 460 },
            width: "100%",
            borderRadius: "2rem",
            border: `1px solid ${theme.palette.divider}`,
            background:
              "linear-gradient(145deg, rgba(252, 255, 252, 0.12), rgba(252, 255, 252, 0.03))",
            boxShadow: "0 34px 110px rgba(0, 0, 0, 0.38)",
            overflow: "hidden",
            p: { xs: 2.5, md: 3 },
          }}
          data-aos="fade-left"
        >
          <Box
            sx={{
              position: "absolute",
              inset: "auto -12% -20% 18%",
              height: "58%",
              background:
                "linear-gradient(135deg, rgba(54, 240, 194, 0.42), rgba(67, 181, 255, 0.34))",
              filter: "blur(38px)",
              opacity: 0.8,
            }}
          />
          <Stack
            sx={{
              position: "relative",
              height: "100%",
              minHeight: { xs: 270, md: 400 },
            }}
            justifyContent="space-between"
            gap={2}
          >
            <Stack direction="row" justifyContent="space-between" gap={2}>
              <Box
                sx={{
                  p: 2,
                  borderRadius: "1.25rem",
                  backgroundColor: "rgba(8, 10, 13, 0.72)",
                  border: `1px solid ${theme.palette.divider}`,
                }}
              >
                <Typography variant="h4">24/7</Typography>
                <Typography color={theme.palette.text.secondary}>
                  {aboutT("cards.c2.title")}
                </Typography>
              </Box>
              <Box
                sx={{
                  width: 88,
                  height: 88,
                  borderRadius: "50%",
                  background:
                    "linear-gradient(135deg, #36F0C2 0%, #43B5FF 100%)",
                  boxShadow: "0 18px 50px rgba(54, 240, 194, 0.28)",
                }}
              />
            </Stack>

            <Stack gap={1.5}>
              {highlights.map((item) => (
                <Stack
                  key={item.label}
                  direction="row"
                  alignItems="center"
                  gap={1.5}
                  sx={{
                    p: 1.4,
                    borderRadius: "1rem",
                    backgroundColor: "rgba(8, 10, 13, 0.68)",
                    border: `1px solid ${theme.palette.divider}`,
                    color: theme.palette.text.primary,
                  }}
                >
                  <Box
                    sx={{
                      display: "inline-flex",
                      color: theme.palette.primary.main,
                    }}
                  >
                    {item.icon}
                  </Box>
                  <Typography fontWeight={800}>{item.label}</Typography>
                </Stack>
              ))}
            </Stack>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}

export default HeroSection;
