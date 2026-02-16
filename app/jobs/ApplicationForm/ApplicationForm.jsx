"use client";

import React, { useState } from "react";
import { Box, Checkbox, Container, Typography, useTheme } from "@mui/material";
import { useTranslations } from "next-intl";
import CustomTextField from "@/components/Inputs/CustomTextField";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import UploadCvButton from "@/app/jobs/ApplicationForm/UploadCvButton";
import CustomButton from "@/components/Buttons/CustomButton";
import GroupsIcon from "@mui/icons-material/Groups";
import { toast, Toaster } from "sonner";
function ApplicationForm() {
  const t = useTranslations("jobs");
  const theme = useTheme();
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
        <Typography mb={"1rem"} variant={"h4"}>
          {t("form.title")}
        </Typography>
        <Box
          sx={{
            display: "flex",
            gap: "2rem",
            flexDirection: { xs: "column", md: "row" },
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
            <Box>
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
            <Box>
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
            <Box>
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

            <UploadCvButton onFileSelect={handleFileSelect} />
            <Box sx={{ display: "flex", alignItems: "center" }}>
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
            <CustomButton
              title={t("form.submit")}
              height="2.5rem"
              fullWidth
              borderRadius=".5rem"
              backgroundColor={theme.palette.primary.main}
              color={theme.palette.primary.contrastText}
              padding={".5rem 2rem"}
              hoverBackgroundColor={theme.palette.action.hover}
              onClick={handleSubmitApplication}
            />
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
            <Box
              sx={{
                backgroundColor: theme.palette.primary.main,
                borderRadius: "100rem",
                display: "flex",
                width: "10rem",
                height: "10rem",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <GroupsIcon
                sx={{ fontSize: "6rem" }}
                color={theme.palette.primary.contrastText}
              />
            </Box>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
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
