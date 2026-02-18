"use client";

import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { useTranslations } from "next-intl";
import CustomTextField from "@/components/Inputs/CustomTextField";
import CustomButton from "@/components/Buttons/CustomButton";
import { FaLocationDot } from "react-icons/fa6";
import { FaInstagram, FaPhoneAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaTiktok } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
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
      label: "dionixride@yahoo.com",
    },
    {
      icon: <FaLocationDot color={theme.palette.text.primary} />,
      label: "location",
    },
  ];
  const iconStyle = {
    transition: "transform 0.2s ease",
    cursor: "pointer",
    "&:hover": {
      transform: "scale(1.2)",
    },
  };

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
        background: theme.palette.background.default,
        paddingTop: "2rem",
        paddingBottom: "2rem",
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
        <Typography
          variant={"h4"}
          color={theme.palette.text.primary}
          data-aos={isMobile ? "fade-up" : "fade-right"}
        >
          {t("contactForm.title")}
        </Typography>
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            gap: "2rem",
          }}
        >
          <Box
            sx={{
              display: "flex",
              gap: "1rem",
              flexDirection: "column",
              flex: 1,
            }}
          >
            <Box data-aos={isMobile ? "fade-up" : "fade-right"}>
              <Typography color={theme.palette.text.primary}>
                {t("contactForm.labels.fullName")}
              </Typography>
              <CustomTextField
                name={"name"}
                height={"2.5rem"}
                fullWidth
                type={"text"}
                onChange={handleChange}
                value={formData.name}
              />
            </Box>
            <Box data-aos={isMobile ? "fade-up" : "fade-right"}>
              <Typography color={theme.palette.text.primary}>
                {t("contactForm.labels.email")}
              </Typography>
              <CustomTextField
                name={"email"}
                height={"2.5rem"}
                fullWidth
                type={"email"}
                onChange={handleChange}
                value={formData.email}
              />
            </Box>
            <Box data-aos={isMobile ? "fade-up" : "fade-right"}>
              <Typography color={theme.palette.text.primary}>
                {t("contactForm.labels.message")}
              </Typography>
              <CustomTextField
                multiline
                rows={3}
                fullWidth
                name={"message"}
                onChange={handleChange}
                value={formData.message}
              />
            </Box>
            <Box data-aos={isMobile ? "fade-up" : "fade-right"}>
              <CustomButton
                title={!fetchLoading && t("contactForm.button")}
                backgroundColor={theme.palette.primary.main}
                color={theme.palette.text.primary}
                padding={"0.5rem 2rem"}
                borderRadius={".5rem"}
                hoverBackgroundColor={theme.palette.action.hover}
                onClick={async () => {
                  await handleSubmitEmail();
                }}
                fullWidth
                maxHeight={"2.5rem"}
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
            </Box>
          </Box>
          {/*right box*/}
          <Box
            sx={{
              flex: 1,
              display: "flex",
              height: "auto",
              overflow: "hidden",
              padding: "1rem",
              margin: "-1rem",
            }}
          >
            <Box
              sx={{
                display: "flex",
                gap: "1rem",
                flexDirection: "column",
                backgroundColor: theme.palette.background.default,
                boxShadow: theme.shadows[3],
                borderRadius: "1rem",
                justifyContent: "center",
                alignItems: { xs: "center", md: "flex-start" },
                boxSizing: "border-box",
                padding: "2rem",
                flex: 1,
              }}
              data-aos={isMobile ? "fade-up" : "fade-left"}
            >
              <Typography
                color={theme.palette.text.primary}
                variant={"h4"}
                data-aos={isMobile ? "fade-up" : "fade-left"}
              >
                {t("contactForm.contactInfoTitle")}
              </Typography>
              {contactInfoOptions.map((item) => (
                <Box
                  key={item.label}
                  sx={{ display: "flex", gap: ".5rem", alignItems: "center" }}
                  data-aos={isMobile ? "fade-up" : "fade-left"}
                >
                  {item.icon}
                  <Typography color={theme.palette.text.primary}>
                    {item.label}
                  </Typography>
                </Box>
              ))}
              <Box
                sx={{ display: "flex", gap: "1rem" }}
                data-aos={isMobile ? "fade-up" : "fade-left"}
              >
                {/*<Box sx={iconStyle}>*/}
                {/*  <FaInstagram*/}
                {/*    size="1.5rem"*/}
                {/*    color={theme.palette.text.primary}*/}
                {/*  />*/}
                {/*</Box>*/}
                {/*<Box sx={iconStyle}>*/}
                {/*  <FaFacebook*/}
                {/*    size="1.5rem"*/}
                {/*    color={theme.palette.text.primary}*/}
                {/*  />*/}
                {/*</Box>*/}
                <Box
                  component={Link}
                  href={"https://www.tiktok.com/@dionixridesrl"}
                  sx={iconStyle}
                >
                  <FaTiktok size="1.5rem" color={theme.palette.text.primary} />
                </Box>
                <Box
                  component={Link}
                  href={"https://wa.me/40770908789"}
                  target={"_blank"}
                  sx={{
                    "&:hover": { scale: 1.2 },
                    transition: "scale 0.1s ease",
                  }}
                  aria-label={"Linkedin"}
                >
                  <IoLogoWhatsapp
                    size={"1.5rem"}
                    color={theme.palette.text.primary}
                  />
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

export default ContactForm;
