"use client";

import React, { useEffect, useRef } from "react";

import { Box, Button, Stack, Typography, useTheme } from "@mui/material";
import { useTranslations } from "next-intl";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";

function UploadCvButton({ fileName, onFileSelect, ...rest }) {
  const theme = useTheme();
  const t = useTranslations("jobs");
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (!fileName && fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }, [fileName]);

  const handleClick = () => {
    fileInputRef.current.click();
  };

  const handleChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const allowedTypes = [
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "image/jpeg",
        "image/png",
        "image/bmp",
        "image/webp",
      ];
      if (!allowedTypes.includes(file.type)) {
        alert(t("form.extensionCvError"));
        return;
      }

      if (onFileSelect) onFileSelect(file);
    }
  };

  return (
    <Box>
      <input
        type="file"
        ref={fileInputRef}
        style={{ display: "none" }}
        onChange={handleChange}
        accept=".pdf, .doc, .docx, .jpg, .jpeg, .png"
        aria-label={t("form.uploadCV")}
      />

      <Button
        type="button"
        onClick={handleClick}
        fullWidth
        startIcon={fileName ? <CheckCircleOutlineIcon /> : <UploadFileIcon />}
        sx={{
          minHeight: 72,
          justifyContent: "flex-start",
          borderRadius: "1rem",
          px: 2,
          color: theme.palette.text.primary,
          backgroundColor: "rgba(8, 10, 13, 0.42)",
          border: `1px dashed ${theme.palette.primary.main}`,
          "&:hover": {
            backgroundColor: "rgba(54, 240, 194, 0.1)",
            borderColor: theme.palette.primary.light,
          },
          "& .MuiButton-startIcon": {
            color: theme.palette.primary.main,
          },
        }}
        {...rest}
      >
        <Stack alignItems="flex-start">
          <Typography fontWeight={800}>
            {fileName || t("form.uploadCV")}
          </Typography>
          <Typography
            component="span"
            variant="body2"
            color={theme.palette.text.secondary}
          >
            PDF, DOC, DOCX, JPG sau PNG
          </Typography>
        </Stack>
      </Button>
    </Box>
  );
}

export default UploadCvButton;
