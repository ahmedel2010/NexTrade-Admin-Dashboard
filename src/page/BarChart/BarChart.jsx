import React from "react";
import { Box, Paper, Typography } from "@mui/material";
import Bar from "./Bar";
import Header from "../../components/Header";

const BarChart = () => {
  return (
    <Box sx={{ animation: "fadeInUp 0.35s ease both" }}>
      <Header title="Sales Bar Chart" subTitle="Units sold vs revenue by product category — 2024" />
      <Paper sx={{ p: 0, overflow: "hidden" }}>
        <Box sx={{ px: 2.5, pt: 2, pb: 0.5 }}>
          <Typography sx={{ fontFamily: "Outfit", fontWeight: 700, fontSize: "1rem" }}>
            Sales & Revenue by Category
          </Typography>
          <Typography sx={{ fontSize: "0.7rem", color: "text.secondary" }}>
            Blue = Units Sold · Green = Revenue ($)
          </Typography>
        </Box>
        <Bar />
      </Paper>
    </Box>
  );
};

export default BarChart;
