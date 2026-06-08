import { Button, Typography } from "@mui/material";

function CustomButton({
  padding = "0",
  margin = "0",
  value,
  onClick,
  children,
  title,
  sx,
  iconCenter,
  disabled,
  fontWeight = "bold",
  fontSize = "16px",
  hoverColor,
  backgroundColor,
  borderRadius,
  color,
  hoverBackgroundColor,
  maxHeight,
  ...rest
}) {
  return (
    <Button
      sx={{
        textTransform: "none",
        padding,
        margin,
        backgroundColor,
        borderRadius,
        color,
        minWidth: 0,
        maxHeight,
        ...sx,
        ":hover": {
          color: hoverColor,
          backgroundColor: hoverBackgroundColor,
        },
      }}
      aria-label={value}
      onClick={onClick}
      {...rest}
      disabled={disabled}
    >
      {children}
      {title && (
        <Typography component={"span"} fontSize={fontSize} fontWeight={fontWeight}>
          {title}
        </Typography>
      )}
      {iconCenter && iconCenter}
    </Button>
  );
}

export default CustomButton;
