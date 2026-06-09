"use client";

import React, { useState } from "react";
import {
  Box,
  Card,
  Container,
  IconButton,
  Stack,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { useTranslations } from "next-intl";
import CustomTextField from "@/components/Inputs/CustomTextField";
import CustomButton from "@/components/Buttons/CustomButton";
import { FaLocationDot } from "react-icons/fa6";
import { FaPhoneAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaTiktok } from "react-icons/fa";
import Lottie from "lottie-react";
import loadingLottieEmail from "../../../public/Lotties/Insider-loading.json";
import { toast, Toaster } from "sonner";
import Link from "next/link";
import { IoLogoWhatsapp } from "react-icons/io";
function ContactForm() {
  const t = useTranslations("contact");
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const [fetchLoading, setFetchLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const contactInfoOptions = [
    {
      icon: <FaPhoneAlt color={theme.palette.text.primary} />,
      label: "07**********",
    },
    {
      icon: <MdEmail color={theme.palette.text.primary} />,
      label: "contact@domain.com",
    },
    {
      icon: <FaLocationDot color={theme.palette.text.primary} />,
      label: "location",
    },
  ];
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validations = () => {
    if (!formData.name.trim() || !formData.message.trim()) {
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return emailRegex.test(formData.email);
  };

  const handleSubmitEmail = async () => {
    if (validations() && !fetchLoading) {
      setFetchLoading(true);
      try {
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
        const data = await res.json();
        if (data?.error) {
          toast.error(t("emailError"));
        } else {
          toast.success(t("emailSent"));
          setFormData({ name: "", email: "", message: "" });
        }
      } catch (err) {
        console.log("An error occurred " + err);
        toast.error(t("emailError"));
      } finally {
        setFetchLoading(false);
      }
    } else {
      toast.warning(t("invalidData"));
    }
  };

  return (
    <Box
      sx={{
        background:
          "radial-gradient(circle at 18% 18%, rgba(54, 240, 194, 0.12), transparent 24rem), #080A0D",
        py: { xs: 6, md: 10 },
      }}
      id={"contactSection"}
    >
      <Toaster
        toastOptions={{
          style: {
            background: theme.palette.primary.main,
            color: theme.palette.primary.contrastText,
            border: "none",
          },
        }}
      />
      <Container>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
            gap: { xs: 3, md: 4 },
            alignItems: "stretch",
            maxWidth: "68rem",
            mx: "auto",
          }}
        >
          <Card
            component="form"
            onSubmit={async (event) => {
              event.preventDefault();
              await handleSubmitEmail();
            }}
            sx={{
              p: { xs: 2.5, md: 4 },
              borderRadius: "1.5rem",
              background:
                "linear-gradient(145deg, rgba(252, 255, 252, 0.1), rgba(252, 255, 252, 0.035))",
              boxShadow: theme.shadows[4],
              height: "100%",
            }}
            data-aos={isMobile ? "fade-up" : "fade-right"}
          >
            <Stack gap={2.25}>
              <Box>
                <Typography variant={"h2"} color={theme.palette.text.primary}>
                  {t("contactForm.title")}
                </Typography>
              </Box>

              <Box>
                <Typography
                  component="label"
                  htmlFor="contact-name"
                  color={theme.palette.text.primary}
                  fontWeight={800}
                >
                  {t("contactForm.labels.fullName")}
                </Typography>
                <CustomTextField
                  id="contact-name"
                  name={"name"}
                  height={"3rem"}
                  fullWidth
                  type={"text"}
                  onChange={handleChange}
                  value={formData.name}
                  autoComplete="name"
                  required
                  sx={{ mt: 0.75 }}
                />
              </Box>
              <Box>
                <Typography
                  component="label"
                  htmlFor="contact-email"
                  color={theme.palette.text.primary}
                  fontWeight={800}
                >
                  {t("contactForm.labels.email")}
                </Typography>
                <CustomTextField
                  id="contact-email"
                  name={"email"}
                  height={"3rem"}
                  fullWidth
                  type={"email"}
                  onChange={handleChange}
                  value={formData.email}
                  autoComplete="email"
                  required
                  sx={{ mt: 0.75 }}
                />
              </Box>
              <Box>
                <Typography
                  component="label"
                  htmlFor="contact-message"
                  color={theme.palette.text.primary}
                  fontWeight={800}
                >
                  {t("contactForm.labels.message")}
                </Typography>
                <CustomTextField
                  id="contact-message"
                  multiline
                  rows={4}
                  fullWidth
                  name={"message"}
                  onChange={handleChange}
                  value={formData.message}
                  required
                  sx={{ mt: 0.75 }}
                />
              </Box>
              <CustomButton
                type="submit"
                title={!fetchLoading && t("contactForm.button")}
                backgroundColor={theme.palette.primary.main}
                color={theme.palette.secondary.contrastText}
                padding={"0.75rem 2rem"}
                borderRadius={"999px"}
                hoverBackgroundColor={theme.palette.action.hover}
                fullWidth
                maxHeight={"3rem"}
                disabled={fetchLoading}
                iconCenter={
                  fetchLoading ? (
                    <Lottie
                      animationData={loadingLottieEmail}
                      loop
                      style={{ width: "6rem", height: "6rem" }}
                    />
                  ) : (
                    ""
                  )
                }
              />
            </Stack>
          </Card>

          <Card
            sx={{
              p: { xs: 2.5, md: 4 },
              borderRadius: "1.5rem",
              background:
                "linear-gradient(160deg, rgba(54, 240, 194, 0.14), rgba(67, 181, 255, 0.08) 45%, rgba(252, 255, 252, 0.04))",
              boxShadow: theme.shadows[3],
              display: "flex",
              height: "100%",
            }}
            data-aos={isMobile ? "fade-up" : "fade-left"}
          >
            <Stack gap={3} justifyContent="space-between" width="100%">
              <Box>
                <Typography color={theme.palette.text.primary} variant={"h3"}>
                  {t("contactForm.contactInfoTitle")}
                </Typography>
              </Box>

              <Stack gap={1.5}>
                <Stack
                  component="a"
                  href="tel:+40712345678"
                  direction="row"
                  gap={1.5}
                  alignItems="center"
                  sx={{
                    p: 1.5,
                    borderRadius: "1rem",
                    backgroundColor: "rgba(8, 10, 13, 0.48)",
                    border: `1px solid ${theme.palette.divider}`,
                    textDecoration: "none",
                    cursor: "pointer",
                  }}
                >
                  <FaPhoneAlt color={theme.palette.text.primary} />
                  <Typography color={theme.palette.text.primary}>
                    +40 712 345 678
                  </Typography>
                </Stack>

                <Stack
                  component="a"
                  href="mailto:contact@domain.com"
                  direction="row"
                  gap={1.5}
                  alignItems="center"
                  sx={{
                    p: 1.5,
                    borderRadius: "1rem",
                    backgroundColor: "rgba(8, 10, 13, 0.48)",
                    border: `1px solid ${theme.palette.divider}`,
                    textDecoration: "none",
                    cursor: "pointer",
                  }}
                >
                  <MdEmail color={theme.palette.text.primary} />
                  <Typography color={theme.palette.text.primary}>
                    contact@domain.com
                  </Typography>
                </Stack>

                <Stack
                  component="a"
                  href="https://maps.google.com/?q=Alba+Iulia"
                  target="_blank"
                  rel="noopener noreferrer"
                  direction="row"
                  gap={1.5}
                  alignItems="center"
                  sx={{
                    p: 1.5,
                    borderRadius: "1rem",
                    backgroundColor: "rgba(8, 10, 13, 0.48)",
                    border: `1px solid ${theme.palette.divider}`,
                    textDecoration: "none",
                    cursor: "pointer",
                  }}
                >
                  <FaLocationDot color={theme.palette.text.primary} />
                  <Typography color={theme.palette.text.primary}>
                    Alba Iulia, România
                  </Typography>
                </Stack>
              </Stack>

              <Stack direction="row" gap={1}>
                <IconButton
                  component={Link}
                  href={"https://www.tiktok.com/"}
                  aria-label="TikTok Company name"
                  sx={{
                    color: theme.palette.text.primary,
                    backgroundColor: "rgba(252, 255, 252, 0.08)",
                    border: `1px solid ${theme.palette.divider}`,
                    transition:
                      "transform 180ms ease, background-color 180ms ease",
                    "&:hover": {
                      transform: "translateY(-2px)",
                      backgroundColor: "rgba(54, 240, 194, 0.16)",
                    },
                  }}
                  target={"_blank"}
                >
                  <FaTiktok size="1.25rem" />
                </IconButton>
                <IconButton
                  component={Link}
                  href={"https://wa.me/40770908789"}
                  target={"_blank"}
                  rel="noreferrer"
                  aria-label={"WhatsApp Company name"}
                  sx={{
                    color: theme.palette.text.primary,
                    backgroundColor: "rgba(252, 255, 252, 0.08)",
                    border: `1px solid ${theme.palette.divider}`,
                    transition:
                      "transform 180ms ease, background-color 180ms ease",
                    "&:hover": {
                      transform: "translateY(-2px)",
                      backgroundColor: "rgba(54, 240, 194, 0.16)",
                    },
                  }}
                >
                  <IoLogoWhatsapp size={"1.35rem"} />
                </IconButton>
              </Stack>
            </Stack>
          </Card>
        </Box>
      </Container>
    </Box>
  );
}

export default ContactForm;
