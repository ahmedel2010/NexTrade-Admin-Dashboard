import React from "react";
import { Box, Paper, Stack, Typography } from "@mui/material";
import Pie from "./Pie";
import Header from "../../components/Header";
import { useData } from "../../context/DataContext";

const PieChart = () => {
  const { orders } = useData();
  const total = orders.length || 1;
  
  const statusCounts = orders.reduce((acc, order) => {
    acc[order.status] = (acc[order.status] || 0) + 1;
    return acc;
  }, {});

  const breakdown = [
    { label: "Delivered", value: statusCounts["Delivered"] || 0, color: "#10B981" },
    { label: "Shipped", value: statusCounts["Shipped"] || 0, color: "#1A56DB" },
    { label: "Processing", value: statusCounts["Processing"] || 0, color: "#F59E0B" },
    { label: "Cancelled", value: statusCounts["Cancelled"] || 0, color: "#EF4444" },
  ];

  return (
    <Box sx={{ animation: "fadeInUp 0.35s ease both" }}>
      <Header title="Order Status Chart" subTitle={`${orders.length.toLocaleString()} total orders — fulfillment breakdown`} />
      <Stack direction="row" gap={2} flexWrap="wrap">
        <Paper sx={{ flexGrow: 1, minWidth: 320, p: 0, overflow: "hidden" }}>
          <Box sx={{ px: 2.5, pt: 2, pb: 0.5 }}>
            <Typography sx={{ fontFamily: "Outfit", fontWeight: 700, fontSize: "1rem" }}>
              Orders by Status
            </Typography>
            <Typography sx={{ fontSize: "0.7rem", color: "text.secondary" }}>
              Percentage distribution across all fulfillment states
            </Typography>
          </Box>
          <Pie />
        </Paper>

        {/* Stats breakdown */}
        <Paper sx={{ minWidth: 200, p: 2.5, display: "flex", flexDirection: "column", gap: 1.5 }}>
          <Typography sx={{ fontFamily: "Outfit", fontWeight: 700, fontSize: "0.95rem", mb: 0.5 }}>
            Breakdown
          </Typography>
          {breakdown.map((item) => (
            <Box key={item.label}>
              <Stack direction="row" justifyContent="space-between" mb={0.5}>
                <Stack direction="row" alignItems="center" gap={1}>
                  <Box sx={{ width: 10, height: 10, borderRadius: "50%", bgcolor: item.color }} />
                  <Typography sx={{ fontSize: "0.82rem", fontWeight: 600 }}>{item.label}</Typography>
                </Stack>
                <Typography sx={{ fontSize: "0.82rem", fontWeight: 700 }}>{item.value.toLocaleString()}</Typography>
              </Stack>
              <Box sx={{ height: 5, borderRadius: 3, bgcolor: "action.hover", overflow: "hidden" }}>
                <Box sx={{ height: "100%", width: `${(item.value / total) * 100}%`, bgcolor: item.color, borderRadius: 3 }} />
              </Box>
              <Typography sx={{ fontSize: "0.65rem", color: "text.secondary", mt: 0.3 }}>
                {((item.value / total) * 100).toFixed(1)}% of total
              </Typography>
            </Box>
          ))}
        </Paper>
      </Stack>
    </Box>
  );
};

export default PieChart;
