"use client";

import React, { useRef, useState } from "react";

import { useTheme } from "@mui/material";
import { useTranslations } from "next-intl";
import CustomTextField from "@/components/Inputs/CustomTextField";
import CustomButton from "@/components/Buttons/CustomButton";

function UploadCvButton({ onFileSelect }) {
  const theme = useTheme();
  const t = useTranslations("jobs");
  const fileInputRef = useRef(null);
  const [fileName, setFileName] = useState("");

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
      ];
      if (!allowedTypes.includes(file.type)) {
        alert(t("form.extensionCvError"));
        return;
      }

      setFileName(file.name);
      if (onFileSelect) onFileSelect(file);
    }
  };

  return (
    <div>
      <input
        type="file"
        ref={fileInputRef}
        style={{ display: "none" }}
        onChange={handleChange}
        accept=".pdf, .doc, .docx"
      />

      <CustomButton
        height="2.5rem"
        fullWidth
        borderRadius=".5rem"
        backgroundColor={theme.palette.primary.main}
        color={theme.palette.primary.contrastText}
        title={fileName || t("form.uploadCV")}
        padding={".5rem 2rem"}
        onClick={handleClick}
        hoverBackgroundColor={theme.palette.action.hover}
      />
    </div>
  );
}

export default UploadCvButton;
