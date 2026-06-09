"use client";

import React, { useState } from "react";
import {
  Box,
  Button,
  ClickAwayListener,
  Container,
  Divider,
  Stack,
  Tooltip,
  Typography,
  useTheme,
} from "@mui/material";
import { useTranslations } from "next-intl";
import Link from "next/link";
import Logo from "@/components/Logo/Logo";

function Footer() {
  const t = useTranslations("footer");
  const headerT = useTranslations("header");
  const theme = useTheme();
  const currentYear = new Date().getFullYear();
  const [open, setOpen] = useState(false);
  return (
    <Box
      component="footer"
      sx={{
        background:
          "linear-gradient(180deg, rgba(13, 17, 22, 0.72), rgba(8, 10, 13, 1))",
        borderTop: `1px solid ${theme.palette.divider}`,
        color: theme.palette.text.primary,
        py: { xs: 4, md: 6 },
      }}
    >
      <Container
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: { xs: 3, md: 4 },
        }}
      >
        <Stack
          direction={{ xs: "column", md: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "flex-start", md: "center" }}
          gap={3}
        >
          <Stack gap={1.5} maxWidth="30rem">
            <Box
              component={Link}
              href="/"
              aria-label="Company name"
              sx={{
                display: "inline-flex",
                width: "5.5rem",
                height: "3.3rem",
                textDecoration: "none",
              }}
            >
              <Logo width="100%" height="100%" />
            </Box>
            <Typography color={theme.palette.text.secondary}>
              {t("copyright")}
            </Typography>
          </Stack>

          <Button
            component={Link}
            href="/jobs"
            sx={{
              alignSelf: { xs: "stretch", sm: "flex-start" },
              background: "linear-gradient(135deg, #36F0C2 0%, #43B5FF 100%)",
              color: theme.palette.secondary.contrastText,
              px: 3,
              boxShadow: "0 14px 36px rgba(54, 240, 194, 0.2)",
            }}
          >
            {headerT("applyNow")}
          </Button>
        </Stack>

        <Divider sx={{ borderColor: theme.palette.divider }} />

        <Stack
          direction={{ xs: "column", md: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "flex-start", md: "center" }}
          gap={2}
        >
          <Stack
            direction={{ xs: "column", sm: "row" }}
            gap={{ xs: 1, sm: 2.5 }}
            color={theme.palette.text.secondary}
          >
            <ClickAwayListener onClickAway={() => setOpen(false)}>
              <div>
                <Tooltip
                  open={open}
                  disableFocusListener
                  disableHoverListener
                  disableTouchListener
                  title="Acesta este un site demonstrativ de portofoliu. Datele trimise prin formulare sunt utilizate doar pentru funcționalitatea aplicației (ex: contact sau trimitere cv) și nu sunt vândute sau distribuite către terți."
                >
                  <Typography
                    component="p"
                    sx={{ cursor: "pointer" }}
                    onClick={() => setOpen(!open)}
                  >
                    {t("links.terms")}
                  </Typography>
                </Tooltip>
              </div>
            </ClickAwayListener>
            {/*<Typography component={"p"}>{t("links.privacy")}</Typography>*/}
          </Stack>

          <Typography component={"p"} color={theme.palette.text.secondary}>
            © {currentYear} ·{" "}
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
                  rel="noreferrer"
                >
                  {chunks}
                </a>
              ),
            })}
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}

export default Footer;
