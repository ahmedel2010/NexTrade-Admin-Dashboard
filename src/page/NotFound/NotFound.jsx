import React from "react";
import { Box, Typography, Button, useTheme } from "@mui/material";
import { useNavigate } from "react-router-dom";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";

const NotFound = () => {
  const theme = useTheme();
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "75vh",
        textAlign: "center",
        animation: "fadeInUp 0.35s ease both",
      }}
    >
      <ErrorOutlineIcon sx={{ fontSize: 80, color: "text.disabled", mb: 2 }} />
      <Typography
        variant="h1"
        sx={{
          fontFamily: "Outfit",
          fontWeight: 800,
          fontSize: "5rem",
          lineHeight: 1,
          color: "primary.main",
          mb: 1,
        }}
      >
        404
      </Typography>
      <Typography
        variant="h4"
        sx={{
          fontFamily: "Outfit",
          fontWeight: 700,
          mb: 1.5,
        }}
      >
        Page Not Found
      </Typography>
      <Typography
        sx={{
          fontSize: "0.9rem",
          color: "text.secondary",
          maxWidth: 400,
          mb: 4,
          lineHeight: 1.6,
        }}
      >
        Oops! The page you are looking for might have been removed, had its name
        changed, or is temporarily unavailable.
      </Typography>
      
      <Button
        variant="contained"
        color="primary"
        size="large"
        startIcon={<HomeOutlinedIcon />}
        onClick={() => navigate("/")}
        sx={{ px: 4, py: 1.2, fontWeight: 700 }}
      >
        Back to Dashboard
      </Button>
    </Box>
  );
};

export default NotFound;