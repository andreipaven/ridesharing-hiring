"use client";

import React, { useState } from "react";
import {
  Box,
  Checkbox,
  Container,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { useTranslations } from "next-intl";
import CustomTextField from "@/components/Inputs/CustomTextField";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import UploadCvButton from "@/app/jobs/ApplicationForm/UploadCvButton";
import CustomButton from "@/components/Buttons/CustomButton";
import { toast, Toaster } from "sonner";
import Lottie from "lottie-react";
import loadingLottieEmail from "@/public/Lotties/Insider-loading.json";
import Logo from "@/components/Logo/Logo";

function ApplicationForm() {
  const t = useTranslations("jobs");
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [fetchLoading, setFetchLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    cv: null,
    terms: false,
  });

  const validations = () => {
    if (!formData.name.trim()) {
      return false;
    }

    const romanianPhoneRegex = /^(?:\+40|0)\d{9}$/;

    if (!romanianPhoneRegex.test(formData.phone)) {
      return false;
    }
    if (formData.cv === null) {
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(formData.email);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "phone" && (!/^\d*$/.test(value) || value.length > 10)
          ? prev[name]
          : value,
    }));
  };
  const handleFileSelect = (file) => {
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const fileData = event.target.result.split(",")[1];
        const fileFormated = {
          name: file.name,
          type: file.type,
          data: fileData,
        };
        setFormData((prev) => ({
          ...prev,
          cv: fileFormated,
        }));
      };
      reader.readAsDataURL(file);
    }
  };
  const handleSubmitApplication = async () => {
    if (validations() && !fetchLoading) {
      setFetchLoading(true);
      try {
        const res = await fetch("/api/jobs", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
        const data = await res.json();
        if (data?.error) {
          toast.error(t("emailError"));
        } else {
          toast.success(t("emailSent"));
          setFormData({
            name: "",
            email: "",
            phone: "",
            cv: null,
            terms: false,
          });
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
        paddingTop: "0rem",
        paddingBottom: "2rem",
        color: theme.palette.text.primary,
      }}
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
          mb={"1rem"}
          variant={"h4"}
          data-aos={isMobile ? "fade-up" : "fade-right"}
        >
          {t("form.title")}
        </Typography>
        <Box
          sx={{
            display: "flex",
            gap: "2rem",
            flexDirection: { xs: "column", md: "row" },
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
              flex: 1,
            }}
          >
            <Box data-aos={isMobile ? "fade-up" : "fade-right"}>
              <Typography>{t("form.fullName")}</Typography>
              <CustomTextField
                height={"2.5rem"}
                fullWidth
                name={"name"}
                borderRadius={".5rem"}
                value={formData.name}
                onChange={handleChange}
              />
            </Box>
            <Box data-aos={isMobile ? "fade-up" : "fade-right"}>
              <Typography>{t("form.email")}</Typography>
              <CustomTextField
                height={"2.5rem"}
                fullWidth
                name={"email"}
                borderRadius={".5rem"}
                value={formData.email}
                onChange={handleChange}
              />
            </Box>
            <Box data-aos={isMobile ? "fade-up" : "fade-right"}>
              <Typography>{t("form.phone")}</Typography>
              <CustomTextField
                height={"2.5rem"}
                fullWidth
                name={"phone"}
                borderRadius={".5rem"}
                value={formData.phone}
                onChange={handleChange}
                type={"number"}
              />
            </Box>

            <UploadCvButton
              onFileSelect={handleFileSelect}
              data-aos={isMobile ? "fade-up" : "fade-right"}
            />
            <Box
              sx={{ display: "flex", alignItems: "center" }}
              data-aos={isMobile ? "fade-up" : "fade-right"}
            >
              <Checkbox
                sx={{ ml: "-.5rem" }}
                checked={formData.terms}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, terms: e.target.checked }))
                }
              />
              <Typography>
                {t.rich("form.agreeTerms", {
                  b: (chunks) => (
                    <a
                      href={"/terms"}
                      style={{
                        color: theme.palette.primary.main,
                        textDecoration: "none",
                      }}
                    >
                      {chunks}
                    </a>
                  ),
                })}
              </Typography>
            </Box>
            <Box data-aos={isMobile ? "fade-up" : "fade-right"}>
              <CustomButton
                data-aos={isMobile ? "fade-up" : "fade-right"}
                title={!fetchLoading && t("form.submit")}
                height="2.5rem"
                fullWidth
                borderRadius=".5rem"
                backgroundColor={theme.palette.primary.main}
                color={theme.palette.primary.contrastText}
                padding={".5rem 2rem"}
                hoverBackgroundColor={theme.palette.action.hover}
                onClick={handleSubmitApplication}
                maxHeight={"2.5rem"}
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
              display: "grid",
              gap: "1rem",
              gridTemplateColumns: "1fr 1fr",
              justifyItems: "center",
              alignItems: "center",
            }}
          >
            <Box data-aos={isMobile ? "fade-up" : "fade-left"}>
              <Logo width={"8rem"} height={"8rem"} />
            </Box>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
              data-aos={isMobile ? "fade-up" : "fade-left"}
            >
              <Typography
                textAlign={"center"}
                variant={"h5"}
                fontWeight={"bold"}
              >
                {t("cta.joinTeam")}
              </Typography>
            </Box>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
              data-aos={isMobile ? "fade-up" : "fade-left"}
            >
              <Typography
                textAlign={"center"}
                variant={"h5"}
                fontWeight={"bold"}
              >
                {t("cta.beBestDriver")}
              </Typography>
            </Box>
            <Box
              sx={{
                backgroundColor: theme.palette.primary.main,
                borderRadius: "100rem",
                width: "10rem",
                height: "10rem",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
              data-aos={isMobile ? "fade-up" : "fade-left"}
            >
              <EmojiEventsIcon
                sx={{ fontSize: "6rem" }}
                color={theme.palette.primary.contrastText}
              />
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

export default ApplicationForm;
