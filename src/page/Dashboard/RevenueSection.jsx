import React from "react";
import {
  Box, Paper, Stack, Typography, useTheme, Chip, Divider,
} from "@mui/material";
import { ResponsiveLine } from "@nivo/line";
import { useData } from "../../context/DataContext";

const statusStyle = {
  Delivered: { bg: "rgba(16,185,129,0.1)", color: "#10B981", border: "rgba(16,185,129,0.25)" },
  Shipped:   { bg: "rgba(26,86,219,0.1)",  color: "#1A56DB",  border: "rgba(26,86,219,0.25)" },
  Processing:{ bg: "rgba(245,158,11,0.1)", color: "#F59E0B", border: "rgba(245,158,11,0.25)" },
  Cancelled: { bg: "rgba(239,68,68,0.1)",  color: "#EF4444",  border: "rgba(239,68,68,0.25)" },
};

const StatusBadge = ({ status }) => {
  const s = statusStyle[status] || statusStyle.Processing;
  return (
    <Box
      sx={{
        display: "inline-block",
        px: 1,
        py: 0.3,
        borderRadius: "5px",
        fontSize: "0.68rem",
        fontWeight: 700,
        fontFamily: "Inter",
        bgcolor: s.bg,
        color: s.color,
        border: `1px solid ${s.border}`,
      }}
    >
      {status}
    </Box>
  );
};

const RevenueSection = () => {
  const theme = useTheme();
  const { orders } = useData();
  const isDark = theme.palette.mode === "dark";
  const textColor = theme.palette.text.primary;
  const subColor = theme.palette.text.secondary;
  const gridColor = isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)";

  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const revenueMap = {};
  months.forEach(m => revenueMap[m] = 0);
  orders.forEach(o => {
    if (o.status !== "Cancelled") {
      const mIdx = new Date(o.date).getMonth();
      if (!isNaN(mIdx)) revenueMap[months[mIdx]] += Number(o.amount) || 0;
    }
  });

  const dynamicRevenueData = [{
    id: "Revenue",
    data: months.map(m => ({ x: m, y: revenueMap[m] }))
  }];
  const maxLineVal = Math.max(...months.map(m => revenueMap[m]), 100000);
  const roundedMax = Math.ceil(maxLineVal / 10000) * 10000 + 10000;

  const totalRevenue = dynamicRevenueData[0].data.reduce((s, d) => s + d.y, 0);
  const recentOrdersList = orders.slice(0, 8);

  return (
    <Stack direction="row" flexWrap="wrap" gap={2} mb={2.5}>
      {/* Revenue Line Chart */}
      <Paper sx={{ flexGrow: 1, minWidth: 380, p: 0, overflow: "hidden" }}>
        <Box sx={{ px: 2.5, pt: 2, pb: 1 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Box>
              <Typography sx={{ fontSize: "0.72rem", fontWeight: 600, color: "text.secondary", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                Revenue Generated
              </Typography>
              <Typography sx={{ fontFamily: "Outfit", fontWeight: 700, fontSize: "1.5rem", color: "text.primary", lineHeight: 1.2, mt: 0.3 }}>
                ${totalRevenue.toLocaleString("en-US")}
              </Typography>
              <Stack direction="row" gap={1.5} mt={1}>
                <Stack direction="row" alignItems="center" gap={0.5}>
                  <Box sx={{ width: 10, height: 3, borderRadius: 2, bgcolor: "#1A56DB" }} />
                  <Typography sx={{ fontSize: "0.68rem", color: "text.secondary" }}>Actual</Typography>
                </Stack>
                <Stack direction="row" alignItems="center" gap={0.5}>
                  <Box sx={{ width: 10, height: 3, borderRadius: 2, bgcolor: "#F59E0B" }} />
                  <Typography sx={{ fontSize: "0.68rem", color: "text.secondary" }}>Target</Typography>
                </Stack>
              </Stack>
            </Box>
          </Stack>
        </Box>

        <Box sx={{ height: 250 }}>
          <ResponsiveLine
            data={dynamicRevenueData}
            margin={{ top: 10, right: 20, bottom: 40, left: 60 }}
            xScale={{ type: "point" }}
            yScale={{ type: "linear", min: 0, max: roundedMax, stacked: false }}
            curve="monotoneX"
            colors={["#1A56DB"]}
            lineWidth={2}
            pointSize={5}
            pointColor={{ from: "color" }}
            pointBorderWidth={2}
            pointBorderColor={{ from: "color" }}
            enableArea
            areaOpacity={0.08}
            enableGridX={false}
            gridYValues={5}
            theme={{
              grid: { line: { stroke: gridColor, strokeWidth: 1 } },
              axis: {
                ticks: { text: { fontSize: 10, fill: subColor, fontFamily: "Inter" } },
                domain: { line: { stroke: gridColor } },
              },
              tooltip: {
                container: {
                  background: isDark ? "#1E293B" : "#fff",
                  color: textColor,
                  fontSize: "11px",
                  fontFamily: "Inter",
                  border: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)"}`,
                  borderRadius: 8,
                  boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                },
              },
            }}
            axisBottom={{
              tickSize: 0,
              tickPadding: 8,
              tickRotation: 0,
            }}
            axisLeft={{
              tickSize: 0,
              tickPadding: 8,
              format: (v) => `$${(v / 1000).toFixed(0)}k`,
            }}
            useMesh
          />
        </Box>
      </Paper>

      {/* Recent Orders */}
      <Paper sx={{ minWidth: 300, flexGrow: 0.4, p: 0, overflow: "hidden" }}>
        <Box sx={{ px: 2, pt: 2, pb: 1.5, borderBottom: "1px solid", borderColor: "divider" }}>
          <Typography sx={{ fontFamily: "Outfit", fontWeight: 700, fontSize: "0.9rem" }}>
            Recent Orders
          </Typography>
          <Typography sx={{ fontSize: "0.7rem", color: "text.secondary" }}>
            Last 8 transactions
          </Typography>
        </Box>
        <Box sx={{ overflow: "auto", maxHeight: 310 }}>
          {recentOrdersList.map((order, i) => (
            <Box
              key={order.id}
              sx={{
                px: 2,
                py: 1.2,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 1.5,
                borderBottom: i < recentOrdersList.length - 1 ? "1px solid" : "none",
                borderColor: "divider",
                "&:hover": { bgcolor: "action.hover" },
                cursor: "default",
              }}
            >
              <Box sx={{ minWidth: 0 }}>
                <Typography sx={{ fontWeight: 600, fontSize: "0.78rem", lineHeight: 1.2 }}>
                  {order.customer}
                </Typography>
                <Typography sx={{ fontSize: "0.68rem", color: "text.secondary", mt: 0.2 }} noWrap>
                  {order.id}
                </Typography>
              </Box>
              <Stack alignItems="flex-end" gap={0.4} sx={{ flexShrink: 0 }}>
                <Typography sx={{ fontWeight: 700, fontSize: "0.78rem", color: "text.primary" }}>
                  ${order.amount.toFixed(2)}
                </Typography>
                <StatusBadge status={order.status} />
              </Stack>
            </Box>
          ))}
        </Box>
      </Paper>
    </Stack>
  );
};

export default RevenueSection;
