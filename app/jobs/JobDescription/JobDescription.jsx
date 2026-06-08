"use client";

import React from "react";
import {
  Box,
  Card,
  Chip,
  Container,
  Stack,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { useTranslations } from "next-intl";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import WorkOutlineIcon from "@mui/icons-material/WorkOutline";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";

function JobDescription() {
  const t = useTranslations("jobs");
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const requirements = [
    "ageLimit",
    "license",
    "certificate",
    "car",
    "smartphone",
  ];
  const benefits = ["schedule", "earnings"];

  return (
    <Box
      sx={{
        background:
          "radial-gradient(circle at 78% 10%, rgba(67, 181, 255, 0.2), transparent 28rem), radial-gradient(circle at 12% 12%, rgba(54, 240, 194, 0.14), transparent 24rem), #080A0D",
        pt: { xs: "7rem", md: "9rem" },
        pb: { xs: 5, md: 7 },
        color: theme.palette.text.primary,
      }}
    >
      <Container
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: { xs: 4, md: 5 },
          maxWidth: "68rem",
        }}
      >
        <Stack
          gap={2}
          alignItems="center"
          textAlign="center"
          data-aos={"zoom-in"}
        >
          <Chip
            icon={<WorkOutlineIcon />}
            label={t("role.value")}
            sx={{
              color: theme.palette.primary.light,
              backgroundColor: "rgba(54, 240, 194, 0.1)",
              border: `1px solid ${theme.palette.divider}`,
              fontWeight: 800,
              "& .MuiChip-icon": { color: theme.palette.primary.main },
            }}
          />
          <Typography variant={"h1"}>{t("title")}</Typography>
          <Typography
            color={theme.palette.text.secondary}
            sx={{
              maxWidth: "46rem",
              fontSize: { xs: "1rem", md: "1.15rem" },
            }}
          >
            {t("description.text")}
          </Typography>
        </Stack>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1.15fr .85fr" },
            gap: { xs: 2.5, md: 3 },
            alignItems: "stretch",
          }}
        >
          <Card
            sx={{
              p: { xs: 2.5, md: 3.5 },
              borderRadius: "1.5rem",
              background:
                "linear-gradient(145deg, rgba(252, 255, 252, 0.1), rgba(252, 255, 252, 0.035))",
              boxShadow: theme.shadows[3],
            }}
            data-aos={isMobile ? "fade-up" : "fade-right"}
          >
            <Stack gap={2.25}>
              <Stack direction="row" gap={1.5} alignItems="center">
                <Box
                  sx={{
                    display: "grid",
                    placeItems: "center",
                    width: 48,
                    height: 48,
                    borderRadius: "1rem",
                    color: theme.palette.secondary.contrastText,
                    background:
                      "linear-gradient(135deg, #36F0C2 0%, #43B5FF 100%)",
                  }}
                >
                  <CheckCircleOutlineIcon />
                </Box>
                <Typography variant="h4">{t("requirements.title")}</Typography>
              </Stack>
              <Stack component="ul" gap={1.25} sx={{ p: 0, m: 0 }}>
                {requirements.map((item) => (
                  <Stack
                    component="li"
                    key={item}
                    direction="row"
                    gap={1.25}
                    alignItems="center"
                    sx={{
                      listStyle: "none",
                      p: 1.25,
                      borderRadius: "1rem",
                      backgroundColor: "rgba(8, 10, 13, 0.48)",
                      border: `1px solid ${theme.palette.divider}`,
                    }}
                  >
                    <CheckCircleOutlineIcon
                      sx={{ color: theme.palette.primary.main, fontSize: 20 }}
                    />
                    <Typography>{t(`requirements.items.${item}`)}</Typography>
                  </Stack>
                ))}
              </Stack>
            </Stack>
          </Card>

          <Card
            sx={{
              p: { xs: 2.5, md: 3.5 },
              borderRadius: "1.5rem",
              background:
                "linear-gradient(160deg, rgba(54, 240, 194, 0.15), rgba(67, 181, 255, 0.08) 55%, rgba(252, 255, 252, 0.04))",
              boxShadow: theme.shadows[3],
            }}
            data-aos={isMobile ? "fade-up" : "fade-left"}
          >
            <Stack gap={2.25} height="100%">
              <Stack direction="row" gap={1.5} alignItems="center">
                <Box
                  sx={{
                    display: "grid",
                    placeItems: "center",
                    width: 48,
                    height: 48,
                    borderRadius: "1rem",
                    color: theme.palette.primary.main,
                    backgroundColor: "rgba(54, 240, 194, 0.12)",
                  }}
                >
                  <AutoAwesomeIcon />
                </Box>
                <Typography variant="h4">{t("benefits.title")}</Typography>
              </Stack>
              <Stack gap={1.25}>
                {benefits.map((item) => (
                  <Box
                    key={item}
                    sx={{
                      p: 2,
                      borderRadius: "1rem",
                      backgroundColor: "rgba(8, 10, 13, 0.48)",
                      border: `1px solid ${theme.palette.divider}`,
                    }}
                  >
                    <Typography variant="h5">
                      {t(`benefits.items.${item}`)}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </Stack>
          </Card>
        </Box>
      </Container>
    </Box>
  );
}

export default JobDescription;
