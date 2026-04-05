import React from "react";
import { Box, Paper, useTheme } from "@mui/material";
import { ResponsiveLine } from "@nivo/line";
import { useData } from "../../context/DataContext";

const Line = ({ isDashboard = false }) => {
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
      const monthIdx = new Date(o.date).getMonth();
      if (!isNaN(monthIdx)) {
        revenueMap[months[monthIdx]] += Number(o.amount) || 0;
      }
    }
  });

  const dynamicRevenueData = [
    {
      id: "Target",
      data: months.map((m, i) => ({ x: m, y: 50000 + i * 5000 }))
    },
    {
      id: "Revenue",
      data: months.map(m => ({ x: m, y: revenueMap[m] }))
    }
  ];

  const maxVal = Math.max(...months.map(m => revenueMap[m]), 100000);
  const roundedMax = Math.ceil(maxVal / 10000) * 10000 + 10000;

  return (
    <Box sx={{ height: isDashboard ? 250 : 450 }}>
      <ResponsiveLine
        data={dynamicRevenueData}
        margin={isDashboard
          ? { top: 10, right: 20, bottom: 40, left: 60 }
          : { top: 20, right: 40, bottom: 60, left: 70 }
        }
        xScale={{ type: "point" }}
        yScale={{ type: "linear", min: 0, max: roundedMax }}
        curve="monotoneX"
        colors={["#F59E0B", "#1A56DB"]}
        lineWidth={2.5}
        pointSize={isDashboard ? 5 : 7}
        pointColor={{ from: "color" }}
        pointBorderWidth={2}
        pointBorderColor={{ from: "color" }}
        enableArea
        areaOpacity={0.07}
        enableGridX={false}
        theme={{
          grid: { line: { stroke: gridColor, strokeWidth: 1 } },
          axis: {
            ticks: { text: { fontSize: isDashboard ? 10 : 11, fill: subColor, fontFamily: "Inter" } },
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
            },
          },
          legends: { text: { fill: subColor, fontFamily: "Inter", fontSize: 11 } },
        }}
        axisBottom={{ tickSize: 0, tickPadding: 8, tickRotation: 0 }}
        axisLeft={{
          tickSize: 0,
          tickPadding: 8,
          format: (v) => `$${(v / 1000).toFixed(0)}k`,
        }}
        legends={!isDashboard ? [{
          anchor: "top-right",
          direction: "row",
          translateY: -20,
          itemWidth: 90,
          itemHeight: 12,
          itemTextColor: subColor,
          symbolSize: 10,
          symbolShape: "circle",
        }] : []}
        useMesh
      />
    </Box>
  );
};

export default Line;
