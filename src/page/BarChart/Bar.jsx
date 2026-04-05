import React from "react";
import { Box, useTheme } from "@mui/material";
import { ResponsiveBar } from "@nivo/bar";
import { useData } from "../../context/DataContext";

const Bar = ({ isDashboard = false }) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const textColor = theme.palette.text.primary;
  const subColor = theme.palette.text.secondary;
  const gridColor = isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)";
  const { products } = useData();

  const categorySalesMap = products.reduce((acc, p) => {
    if (p.sold > 0) {
      if (!acc[p.category]) acc[p.category] = { sales: 0, revenue: 0 };
      acc[p.category].sales += p.sold;
      acc[p.category].revenue += p.sold * p.price;
    }
    return acc;
  }, {});

  const dynamicSalesByCategory = Object.keys(categorySalesMap).map((cat) => ({
    category: cat,
    sales: categorySalesMap[cat].sales,
    revenue: categorySalesMap[cat].revenue,
  })).sort((a, b) => b.sales - a.sales).slice(0, 7);

  const barColors = ["#1A56DB", "#10B981", "#F59E0B", "#7C3AED", "#EF4444", "#0891B2"];

  return (
    <Box sx={{ height: isDashboard ? 220 : 450 }}>
      {dynamicSalesByCategory.length > 0 ? (
        <ResponsiveBar
          data={dynamicSalesByCategory}
        keys={["sales", "revenue"]}
        indexBy="category"
        margin={isDashboard
          ? { top: 10, right: 10, bottom: 40, left: 50 }
          : { top: 20, right: 130, bottom: 60, left: 60 }
        }
        padding={0.35}
        groupMode={isDashboard ? "stacked" : "grouped"}
        valueScale={{ type: "linear" }}
        colors={({ id }) => (id === "sales" ? "#1A56DB" : "#10B981")}
        borderRadius={4}
        axisBottom={{
          tickSize: 0,
          tickPadding: 8,
          tickRotation: isDashboard ? -15 : 0,
        }}
        axisLeft={{
          tickSize: 0,
          tickPadding: 8,
          format: (v) => (v >= 1000 ? `${(v / 1000).toFixed(0)}k` : v),
        }}
        enableLabel={false}
        enableGridX={false}
        legends={!isDashboard ? [
          {
            dataFrom: "keys",
            anchor: "bottom-right",
            direction: "column",
            translateX: 120,
            itemWidth: 110,
            itemHeight: 20,
            itemTextColor: subColor,
            symbolSize: 10,
            symbolShape: "square",
          },
        ] : []}
        theme={{
          grid: { line: { stroke: gridColor, strokeWidth: 1 } },
          axis: {
            ticks: { text: { fontSize: 10, fill: subColor, fontFamily: "Inter" } },
            domain: { line: { stroke: gridColor } },
          },
          legends: { text: { fill: subColor, fontFamily: "Inter", fontSize: 11 } },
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
        }}
      />
      ) : (
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
          <Typography sx={{ color: 'text.secondary', fontSize: '0.8rem' }}>No sales data available</Typography>
        </Box>
      )}
    </Box>
  );
};

export default Bar;
