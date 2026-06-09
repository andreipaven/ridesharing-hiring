"use client";

import React, { useState } from "react";
import {
  Box,
  Card,
  Checkbox,
  Container,
  FormControlLabel,
  Stack,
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
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";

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
    if (!formData.terms) {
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
        background:
          "linear-gradient(180deg, #080A0D 0%, #0D1116 55%, #080A0D 100%)",
        py: { xs: 5, md: 8 },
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
      <Container sx={{ maxWidth: "68rem" }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1.08fr .92fr" },
            gap: "2rem",
            alignItems: "stretch",
          }}
        >
          <Card
            component="form"
            onSubmit={(event) => {
              event.preventDefault();
              handleSubmitApplication();
            }}
            sx={{
              p: { xs: 2.5, md: 4 },
              borderRadius: "1.5rem",
              background:
                "linear-gradient(145deg, rgba(252, 255, 252, 0.1), rgba(252, 255, 252, 0.035))",
              boxShadow: theme.shadows[4],
            }}
            data-aos={isMobile ? "fade-up" : "fade-right"}
          >
            <Stack gap={2.25}>
              <Box>
                <Typography variant={"h3"}>{t("form.title")}</Typography>
              </Box>

              <Box>
                <Typography
                  component="label"
                  htmlFor="application-name"
                  fontWeight={800}
                >
                  {t("form.fullName")}
                </Typography>
                <CustomTextField
                  id="application-name"
                  height={"3rem"}
                  fullWidth
                  name={"name"}
                  value={formData.name}
                  onChange={handleChange}
                  autoComplete="name"
                  required
                  sx={{ mt: 0.75 }}
                />
              </Box>
              <Box>
                <Typography
                  component="label"
                  htmlFor="application-email"
                  fontWeight={800}
                >
                  {t("form.email")}
                </Typography>
                <CustomTextField
                  id="application-email"
                  height={"3rem"}
                  fullWidth
                  name={"email"}
                  value={formData.email}
                  onChange={handleChange}
                  type="email"
                  autoComplete="email"
                  required
                  sx={{ mt: 0.75 }}
                />
              </Box>
              <Box>
                <Typography
                  component="label"
                  htmlFor="application-phone"
                  fontWeight={800}
                >
                  {t("form.phone")}
                </Typography>
                <CustomTextField
                  id="application-phone"
                  height={"3rem"}
                  fullWidth
                  name={"phone"}
                  value={formData.phone}
                  onChange={handleChange}
                  type={"tel"}
                  autoComplete="tel"
                  inputMode="numeric"
                  required
                  sx={{ mt: 0.75 }}
                />
              </Box>

              <UploadCvButton
                fileName={formData.cv?.name || ""}
                onFileSelect={handleFileSelect}
              />

              <FormControlLabel
                sx={{ alignItems: "flex-start", m: 0 }}
                control={
                  <Checkbox
                    checked={formData.terms}
                    required
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        terms: e.target.checked,
                      }))
                    }
                    sx={{ p: 0.5, mr: 0.75 }}
                  />
                }
                label={
                  <Typography sx={{ pt: 0.35 }}>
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
                }
              />

              <CustomButton
                type="submit"
                title={!fetchLoading && t("form.submit")}
                fullWidth
                borderRadius="999px"
                backgroundColor={theme.palette.primary.main}
                color={theme.palette.secondary.contrastText}
                padding={".75rem 2rem"}
                hoverBackgroundColor={theme.palette.action.hover}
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
                "linear-gradient(160deg, rgba(54, 240, 194, 0.15), rgba(67, 181, 255, 0.08) 52%, rgba(252, 255, 252, 0.04))",
              boxShadow: theme.shadows[3],
              display: "flex",
            }}
            data-aos={isMobile ? "fade-up" : "fade-left"}
          >
            <Stack gap={3} justifyContent="space-between" width="100%">
              <Box
                sx={{
                  width: "7rem",
                  height: "5rem",
                  display: "inline-flex",
                  textDecoration: "none",
                }}
              >
                <Logo width="100%" height="100%" />
              </Box>

              <Box>
                <Typography variant="h2">{t("cta.joinTeam")}</Typography>
                <Typography
                  color={theme.palette.text.secondary}
                  sx={{ mt: 1.5 }}
                >
                  {t("cta.beBestDriver")}
                </Typography>
              </Box>

              <Stack gap={1.25}>
                {[
                  t("benefits.items.schedule"),
                  t("benefits.items.earnings"),
                ].map((benefit) => (
                  <Stack
                    key={benefit}
                    direction="row"
                    gap={1.25}
                    alignItems="center"
                    sx={{
                      p: 1.5,
                      borderRadius: "1rem",
                      backgroundColor: "rgba(8, 10, 13, 0.48)",
                      border: `1px solid ${theme.palette.divider}`,
                    }}
                  >
                    <CheckCircleOutlineIcon
                      sx={{ color: theme.palette.primary.main }}
                    />
                    <Typography fontWeight={800}>{benefit}</Typography>
                  </Stack>
                ))}
              </Stack>

              <Box
                sx={{
                  alignSelf: "flex-start",
                  width: 96,
                  height: 96,
                  borderRadius: "50%",
                  display: "grid",
                  placeItems: "center",
                  background:
                    "linear-gradient(135deg, #36F0C2 0%, #43B5FF 100%)",
                  boxShadow: "0 18px 50px rgba(54, 240, 194, 0.24)",
                }}
              >
                <EmojiEventsIcon
                  sx={{
                    fontSize: "3.75rem",
                    color: theme.palette.secondary.contrastText,
                  }}
                />
              </Box>
            </Stack>
          </Card>
        </Box>
      </Container>
    </Box>
  );
}

export default ApplicationForm;
