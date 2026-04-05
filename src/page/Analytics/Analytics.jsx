import React from "react";
import {
  Box, Paper, Stack, Typography, useTheme,
} from "@mui/material";
import { ResponsiveLine } from "@nivo/line";
import { ResponsiveBar } from "@nivo/bar";
import { ResponsivePie } from "@nivo/pie";
import Header from "../../components/Header";
import { useData } from "../../context/DataContext";

const Analytics = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const textColor = theme.palette.text.primary;
  const subColor = theme.palette.text.secondary;
  const gridColor = isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)";

  const { orders, products } = useData();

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

  const categorySalesMap = products.reduce((acc, p) => {
    if (p.sold > 0) {
      if (!acc[p.category]) acc[p.category] = { revenue: 0 };
      acc[p.category].revenue += p.sold * p.price;
    }
    return acc;
  }, {});

  const dynamicSalesByCategory = Object.keys(categorySalesMap).map(cat => ({
    category: cat,
    revenue: categorySalesMap[cat].revenue,
  })).sort((a, b) => b.revenue - a.revenue).slice(0, 7);

  const statusCounts = orders.reduce((acc, order) => {
    acc[order.status] = (acc[order.status] || 0) + 1;
    return acc;
  }, {});

  const dynamicOrderStatusData = [
    { id: "Delivered", label: "Delivered", value: statusCounts["Delivered"] || 0 },
    { id: "Shipped", label: "Shipped", value: statusCounts["Shipped"] || 0 },
    { id: "Processing", label: "Processing", value: statusCounts["Processing"] || 0 },
    { id: "Cancelled", label: "Cancelled", value: statusCounts["Cancelled"] || 0 },
  ];

  const nivoTheme = {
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
  };

  const pieColors = ["#10B981", "#1A56DB", "#F59E0B", "#EF4444"];

  // Conversion rate (dummy realistic)
  const conversionData = [
    { id: "Converted", label: "Converted", value: 68.3, color: "#10B981" },
    { id: "Abandoned", label: "Abandoned Cart", value: 22.1, color: "#F59E0B" },
    { id: "Bounced", label: "Bounced", value: 9.6, color: "#EF4444" },
  ];

  return (
    <Box sx={{ animation: "fadeInUp 0.35s ease both" }}>
      <Header title="Analytics" subTitle="Detailed business metrics — NexTrade 2024" />

      {/* Row 1: Monthly Revenue (full width) */}
      <Paper sx={{ p: 0, mb: 2, overflow: "hidden" }}>
        <Box sx={{ px: 2.5, pt: 2, pb: 1 }}>
          <Typography sx={{ fontFamily: "Outfit", fontWeight: 700, fontSize: "1rem" }}>
            Monthly Revenue Trend
          </Typography>
          <Typography sx={{ fontSize: "0.7rem", color: "text.secondary" }}>
            Actual vs Target — Jan to Dec 2024
          </Typography>
        </Box>
        <Box sx={{ height: 280 }}>
          <ResponsiveLine
            data={dynamicRevenueData}
            margin={{ top: 10, right: 30, bottom: 45, left: 65 }}
            xScale={{ type: "point" }}
            yScale={{ type: "linear", min: 0, max: roundedMax }}
            curve="monotoneX"
            colors={["#1A56DB"]}
            lineWidth={2.5}
            pointSize={6}
            pointColor={{ from: "color" }}
            pointBorderWidth={2}
            pointBorderColor={{ from: "color" }}
            enableArea
            areaOpacity={0.07}
            enableGridX={false}
            theme={nivoTheme}
            axisBottom={{ tickSize: 0, tickPadding: 10 }}
            axisLeft={{
              tickSize: 0,
              tickPadding: 10,
              format: (v) => `$${(v / 1000).toFixed(0)}k`,
            }}
            legends={[{
              anchor: "bottom-right",
              direction: "row",
              translateY: 40,
              itemWidth: 80,
              itemHeight: 12,
              itemTextColor: subColor,
              symbolSize: 10,
              symbolShape: "circle",
            }]}
            useMesh
          />
        </Box>
      </Paper>

      {/* Row 2: Bar + Pie + Conversion */}
      <Stack direction="row" gap={2} flexWrap="wrap">
        {/* Revenue by Category */}
        <Paper sx={{ flexGrow: 1, minWidth: 300, p: 0, overflow: "hidden" }}>
          <Box sx={{ px: 2.5, pt: 2, pb: 0.5 }}>
            <Typography sx={{ fontFamily: "Outfit", fontWeight: 700, fontSize: "0.9rem" }}>
              Revenue by Category
            </Typography>
            <Typography sx={{ fontSize: "0.7rem", color: "text.secondary" }}>
              Total sales revenue per category
            </Typography>
          </Box>
          <Box sx={{ height: 250 }}>
            <ResponsiveBar
              data={dynamicSalesByCategory}
              keys={["revenue"]}
              indexBy="category"
              margin={{ top: 10, right: 15, bottom: 50, left: 70 }}
              padding={0.35}
              colors={["#10B981"]}
              borderRadius={4}
              axisBottom={{ tickSize: 0, tickPadding: 8, tickRotation: -15 }}
              axisLeft={{
                tickSize: 0,
                tickPadding: 8,
                format: (v) => `$${(v / 1000).toFixed(0)}k`,
              }}
              enableLabel={false}
              enableGridX={false}
              theme={nivoTheme}
            />
          </Box>
        </Paper>

        {/* Order Status Pie */}
        <Paper sx={{ minWidth: 240, width: 260, flexShrink: 0, p: 0, overflow: "hidden" }}>
          <Box sx={{ px: 2.5, pt: 2, pb: 0 }}>
            <Typography sx={{ fontFamily: "Outfit", fontWeight: 700, fontSize: "0.9rem" }}>
              Order Distribution
            </Typography>
            <Typography sx={{ fontSize: "0.7rem", color: "text.secondary" }}>
              By fulfillment status
            </Typography>
          </Box>
          <Box sx={{ height: 180 }}>
            <ResponsivePie
              data={dynamicOrderStatusData}
              colors={pieColors}
              margin={{ top: 10, right: 10, bottom: 10, left: 10 }}
              innerRadius={0.6}
              padAngle={2}
              cornerRadius={3}
              enableArcLabels={false}
              enableArcLinkLabels={false}
              theme={nivoTheme}
            />
          </Box>
          <Box sx={{ px: 2, pb: 2 }}>
            {dynamicOrderStatusData.map((item, i) => (
              <Stack key={item.id} direction="row" justifyContent="space-between" alignItems="center" mb={0.6}>
                <Stack direction="row" alignItems="center" gap={0.8}>
                  <Box sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: pieColors[i] }} />
                  <Typography sx={{ fontSize: "0.72rem", color: "text.secondary" }}>{item.label}</Typography>
                </Stack>
                <Typography sx={{ fontSize: "0.72rem", fontWeight: 700 }}>
                  {item.value.toLocaleString()}
                </Typography>
              </Stack>
            ))}
          </Box>
        </Paper>

        {/* Conversion Funnel */}
        <Paper sx={{ minWidth: 240, width: 260, flexShrink: 0, p: 0, overflow: "hidden" }}>
          <Box sx={{ px: 2.5, pt: 2, pb: 0 }}>
            <Typography sx={{ fontFamily: "Outfit", fontWeight: 700, fontSize: "0.9rem" }}>
              Conversion Rate
            </Typography>
            <Typography sx={{ fontSize: "0.7rem", color: "text.secondary" }}>
              Session outcomes — Nov 2024
            </Typography>
          </Box>
          <Box sx={{ height: 180 }}>
            <ResponsivePie
              data={conversionData}
              colors={["#10B981", "#F59E0B", "#EF4444"]}
              margin={{ top: 10, right: 10, bottom: 10, left: 10 }}
              innerRadius={0.55}
              padAngle={2}
              cornerRadius={3}
              enableArcLabels={false}
              enableArcLinkLabels={false}
              theme={nivoTheme}
            />
          </Box>
          <Box sx={{ px: 2, pb: 2 }}>
            {conversionData.map((item, i) => (
              <Stack key={item.id} direction="row" justifyContent="space-between" alignItems="center" mb={0.6}>
                <Stack direction="row" alignItems="center" gap={0.8}>
                  <Box sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: ["#10B981", "#F59E0B", "#EF4444"][i] }} />
                  <Typography sx={{ fontSize: "0.72rem", color: "text.secondary" }}>{item.label}</Typography>
                </Stack>
                <Typography sx={{ fontSize: "0.72rem", fontWeight: 700 }}>{item.value}%</Typography>
              </Stack>
            ))}
          </Box>
        </Paper>
      </Stack>
    </Box>
  );
};

export default Analytics;
