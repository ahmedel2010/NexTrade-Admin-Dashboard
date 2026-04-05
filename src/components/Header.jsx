import React from "react";
import { Box, Typography, useTheme } from "@mui/material";

const Header = ({ title, subTitle }) => {
  const theme = useTheme();
  return (
    <Box mb={2.5}>
      <Typography
        variant="h4"
        sx={{
          fontFamily: "Outfit",
          fontWeight: 700,
          color: "text.primary",
          letterSpacing: "-0.02em",
          lineHeight: 1.2,
        }}
      >
        {title}
      </Typography>
      {subTitle && (
        <Typography
          variant="body2"
          sx={{ color: "text.secondary", mt: 0.4, fontFamily: "Inter" }}
        >
          {subTitle}
        </Typography>
      )}
    </Box>
  );
};

export default Header;
