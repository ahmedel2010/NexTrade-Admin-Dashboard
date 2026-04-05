import React from "react";
import { Box, Stack, Typography, useTheme } from "@mui/material";
import { ResponsivePie } from "@nivo/pie";
import { useData } from "../../context/DataContext";

const pieColors = ["#10B981", "#1A56DB", "#F59E0B", "#EF4444"];

const Pie = ({ isDashboard = false }) => {
  const theme = useTheme();
  const { orders } = useData();
  const isDark = theme.palette.mode === "dark";
  const textColor = theme.palette.text.primary;
  const subColor = theme.palette.text.secondary;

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

  const total = orders.length || 1;

  return (
    <Box sx={{ height: isDashboard ? 200 : 420, position: "relative" }}>
      <ResponsivePie
        data={dynamicOrderStatusData}
        colors={pieColors}
        margin={isDashboard
          ? { top: 10, right: 10, bottom: 10, left: 10 }
          : { top: 30, right: 120, bottom: 30, left: 120 }
        }
        innerRadius={0.6}
        padAngle={2}
        cornerRadius={3}
        activeOuterRadiusOffset={6}
        enableArcLabels={!isDashboard}
        arcLabel={(d) => `${((d.value / total) * 100).toFixed(1)}%`}
        arcLabelsTextColor="#fff"
        arcLabelsSkipAngle={15}
        enableArcLinkLabels={!isDashboard}
        arcLinkLabelsSkipAngle={10}
        arcLinkLabelsTextColor={subColor}
        arcLinkLabelsThickness={2}
        arcLinkLabelsColor={{ from: "color" }}
        legends={!isDashboard ? [
          {
            anchor: "right",
            direction: "column",
            translateX: 110,
            itemWidth: 100,
            itemHeight: 22,
            itemTextColor: subColor,
            symbolSize: 10,
            symbolShape: "circle",
          },
        ] : []}
        theme={{
          tooltip: {
            container: {
              background: isDark ? "#1E293B" : "#fff",
              color: textColor,
              fontSize: "11px",
              fontFamily: "Inter",
              border: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)"}`,
              borderRadius: 8,
            },
          },
          legends: { text: { fill: subColor, fontFamily: "Inter" } },
        }}
      />
    </Box>
  );
};

export default Pie;
