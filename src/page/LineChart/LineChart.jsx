import React from "react";
import { Box, Paper, Typography, useTheme } from "@mui/material";
import Line from "./Line";
import Header from "../../components/Header";

const LineChart = () => {
  return (
    <Box sx={{ animation: "fadeInUp 0.35s ease both" }}>
      <Header title="Revenue Line Chart" subTitle="Monthly actual vs target — Jan to Dec 2024" />
      <Paper sx={{ p: 0, overflow: "hidden" }}>
        <Box sx={{ px: 2.5, pt: 2, pb: 0.5 }}>
          <Typography sx={{ fontFamily: "Outfit", fontWeight: 700, fontSize: "1rem" }}>
            Monthly Revenue Trend
          </Typography>
          <Typography sx={{ fontSize: "0.7rem", color: "text.secondary" }}>
            Blue = Actual Revenue · Amber = Monthly Target
          </Typography>
        </Box>
        <Line />
      </Paper>
    </Box>
  );
};

export default LineChart;
