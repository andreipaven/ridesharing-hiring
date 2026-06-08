"use client";

import React from "react";
import {
  Box,
  Card,
  Container,
  Divider,
  Stack,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { useTranslations } from "next-intl";
import AssignmentTurnedInIcon from "@mui/icons-material/AssignmentTurnedIn";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";

function AboutSection() {
  const t = useTranslations("about");
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const cards = [
    {
      id: "c1",
      icon: <AssignmentTurnedInIcon />,
    },
    {
      id: "c2",
      icon: <SupportAgentIcon />,
    },
  ];
  return (
    <Box
      sx={{
        background: "linear-gradient(180deg, #0D1116 0%, #080A0D 100%)",
        py: { xs: 6, md: 10 },
      }}
      id={"aboutSection"}
    >
      <Container
        sx={{
          display: "grid",
          gap: { xs: 4, md: 6 },
          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
          alignItems: { xs: "start", md: "stretch" },
        }}
      >
        <Stack
          gap={{ xs: 2, md: 2.25 }}
          sx={{
            maxWidth: { md: "39rem" },
            mx: { md: "auto" },
            width: "100%",
            height: "100%",
            flex: 1,
          }}
        >
          {cards.map((card) => (
            <Card
              key={card.id}
              sx={{
                background:
                  "linear-gradient(145deg, rgba(252, 255, 252, 0.1), rgba(252, 255, 252, 0.035))",
                p: { xs: 2.5, md: 3 },
                borderRadius: "1.35rem",
                display: "flex",
                alignItems: "flex-start",
                flexDirection: "column",
                gap: 1.5,
                flex: { xs: "initial", md: "1 1 0" },
                justifyContent: "center",
                boxShadow: theme.shadows[3],
              }}
              data-aos={isMobile ? "fade-up" : "fade-right"}
            >
              <Box
                sx={{
                  width: 58,
                  height: 58,
                  borderRadius: "1rem",
                  display: "grid",
                  placeItems: "center",
                  color: theme.palette.secondary.contrastText,
                  background:
                    "linear-gradient(135deg, #36F0C2 0%, #43B5FF 100%)",
                }}
              >
                {React.cloneElement(card.icon, { sx: { fontSize: "2rem" } })}
              </Box>
              <Typography
                color={theme.palette.text.primary}
                variant={"h5"}
                fontWeight={900}
              >
                {t(`cards.${card.id}.title`)}
              </Typography>
              <Typography color={theme.palette.text.secondary} component={"p"}>
                {t(`cards.${card.id}.description`)}
              </Typography>
            </Card>
          ))}
        </Stack>

        <Box overflow={"hidden"}>
          <Stack
            gap={3.5}
            height="100%"
            data-aos={isMobile ? "fade-up" : "fade-left"}
            sx={{
              maxWidth: { md: "39rem" },
              mx: { md: "auto" },
              width: "100%",
              height: "100%",
              flex: 1,
            }}
          >
            <Box>
              <Typography
                variant={"h2"}
                color={theme.palette.text.primary}
                sx={{ maxWidth: "42rem" }}
              >
                {t("aboutUs.title")}
              </Typography>
              <Divider
                sx={{
                  width: "5rem",
                  my: 2,
                  borderWidth: "2px",
                  borderRadius: "1rem",
                  borderColor: theme.palette.primary.main,
                }}
              />
              <Typography
                component={"p"}
                color={theme.palette.text.secondary}
                sx={{ fontSize: { xs: "1rem", md: "1.12rem" } }}
              >
                {t("aboutUs.description")}
              </Typography>
            </Box>

            <Card
              sx={{
                p: { xs: 2.5, md: 3 },
                borderRadius: "1.5rem",
                backgroundColor: "rgba(252, 255, 252, 0.06)",
              }}
            >
              <Stack direction="row" gap={2} alignItems="flex-start">
                <Box
                  sx={{
                    display: "grid",
                    placeItems: "center",
                    width: 48,
                    height: 48,
                    flex: "0 0 auto",
                    borderRadius: "50%",
                    color: theme.palette.primary.main,
                    backgroundColor: "rgba(54, 240, 194, 0.12)",
                  }}
                >
                  <TrendingUpIcon />
                </Box>
                <Box>
                  <Typography variant={"h5"}>{t("whyUs.title")}</Typography>
                  <Typography
                    component={"p"}
                    color={theme.palette.text.secondary}
                    sx={{ mt: 1 }}
                  >
                    {t("whyUs.description")}
                  </Typography>
                </Box>
              </Stack>
            </Card>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}

export default AboutSection;
