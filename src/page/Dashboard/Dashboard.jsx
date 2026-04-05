import React from "react";
import { Box, Stack, Typography, Button, useTheme, Divider } from "@mui/material";
import DownloadOutlinedIcon from "@mui/icons-material/DownloadOutlined";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import Header from "../../components/Header";
import KpiRow from "./KpiRow";
import RevenueSection from "./RevenueSection";
import BottomRow from "./BottomRow";

const Dashboard = () => {
  const theme = useTheme();
  return (
    <Box sx={{ animation: "fadeInUp 0.35s ease both" }}>
      {/* Header */}
      <Stack direction="row" justifyContent="space-between" alignItems="flex-start" mb={2.5}>
        <Header
          title="Dashboard"
          subTitle="NexTrade E-Commerce — November 2024 overview"
        />
        <Button
          variant="contained"
          color="primary"
          startIcon={<DownloadOutlinedIcon sx={{ fontSize: 16 }} />}
          sx={{ mt: 0.5, flexShrink: 0 }}
        >
          Export Report
        </Button>
      </Stack>

      {/* KPI Cards */}
      <KpiRow />

      {/* Revenue Chart + Recent Orders */}
      <RevenueSection />

      {/* Bottom: Top Products + Order Status Pie + Top Customers */}
      <BottomRow />
    </Box>
  );
};

export default Dashboard;
