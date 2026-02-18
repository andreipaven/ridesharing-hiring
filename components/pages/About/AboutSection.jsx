"use client";

import React from "react";
import {
  Box,
  Card,
  Container,
  Divider,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { useTranslations } from "next-intl";
import { GiNotebook } from "react-icons/gi";
import { BsHeadset } from "react-icons/bs";

function AboutSection() {
  const t = useTranslations("about");
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const cards = [
    {
      id: "c1",
      icon: <GiNotebook size={"4rem"} color={theme.palette.primary.main} />,
    },
    {
      id: "c2",
      icon: <BsHeadset size={"4rem"} color={theme.palette.primary.main} />,
    },
  ];
  return (
    <Box
      sx={{
        background: theme.palette.background.dark,
        paddingTop: "2rem",
        paddingBottom: "2rem",
      }}
      id={"aboutSection"}
    >
      <Container
        sx={{
          display: "flex",
          gap: "2rem",
          flexDirection: { xs: "column-reverse", md: "row" },
        }}
      >
        <Box
          flex={1}
          display={"flex"}
          gap={"2rem"}
          flexDirection={"column"}
          // overflow={"hidden"}
        >
          {cards.map((card) => (
            <Card
              key={card.id}
              sx={{
                background: theme.palette.background.dark,
                padding: "1rem",
                borderRadius: "1rem",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                flexDirection: "column",
                boxShadow: theme.shadows[2],
              }}
              data-aos={isMobile ? "fade-up" : "fade-right"}
            >
              {card.icon}
              <Typography
                color={theme.palette.text.light}
                variant={"h4"}
                fontWeight={"500"}
                textAlign={"center"}
              >
                {t(`cards.${card.id}.title`)}
              </Typography>
              <Typography
                textAlign={"center"}
                color={theme.palette.text.light}
                variant={"p"}
              >
                {t(`cards.${card.id}.description`)}
              </Typography>
            </Card>
          ))}
        </Box>
        <Box
          flex={1}
          display={"flex"}
          gap={"2rem"}
          flexDirection={"column"}
          justifyContent={"center"}
          overflow={"hidden"}
        >
          <Box data-aos={isMobile ? "fade-up" : "fade-left"}>
            <Typography variant={"h4"}>{t("aboutUs.title")}</Typography>
            <Divider
              sx={{
                maxWidth: "4rem",
                margin: ".5rem 0",
                borderWidth: "2px",
                borderRadius: "1rem",
                borderColor: theme.palette.primary.main,
              }}
            />
            <Typography component={"p"}>{t("aboutUs.description")}</Typography>
          </Box>
          <Box data-aos={isMobile ? "fade-up" : "fade-left"}>
            <Typography variant={"h4"}>{t("whyUs.title")}</Typography>
            <Divider
              sx={{
                maxWidth: "4rem",
                margin: ".5rem 0",
                borderWidth: "2px",
                borderRadius: "1rem",
                borderColor: theme.palette.primary.main,
              }}
            />
            <Typography component={"p"}>{t("whyUs.description")}</Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

export default AboutSection;
