import React from "react";
import {
  Box, Paper, Stack, Typography, useTheme, LinearProgress,
} from "@mui/material";
import { ResponsiveBar } from "@nivo/bar";
import { ResponsivePie } from "@nivo/pie";
import { useData } from "../../context/DataContext";

const BottomRow = () => {
  const theme = useTheme();
  const { orders, customers, products } = useData();
  const isDark = theme.palette.mode === "dark";
  const textColor = theme.palette.text.primary;
  const subColor = theme.palette.text.secondary;
  const gridColor = isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)";

  const topCustomers = [...customers]
    .sort((a, b) => b.totalSpent - a.totalSpent)
    .slice(0, 5);

  const maxSpent = topCustomers[0]?.totalSpent || 1;

  // Aggregate Sales by Category dynamically
  const categorySalesMap = products.reduce((acc, p) => {
    if (p.sold > 0) {
      acc[p.category] = (acc[p.category] || 0) + p.sold;
    }
    return acc;
  }, {});

  const dynamicSalesByCategory = Object.keys(categorySalesMap).map((cat) => ({
    category: cat,
    sales: categorySalesMap[cat],
  })).sort((a, b) => b.sales - a.sales).slice(0, 7); // Show top 7 categories

  // Aggregate Order Status Data dynamically
  const statusCounts = orders.reduce((acc, order) => {
    acc[order.status] = (acc[order.status] || 0) + 1;
    return acc;
  }, {});

  const orderStatusData = [
    { id: "Delivered", label: "Delivered", value: statusCounts["Delivered"] || 0 },
    { id: "Shipped", label: "Shipped", value: statusCounts["Shipped"] || 0 },
    { id: "Processing", label: "Processing", value: statusCounts["Processing"] || 0 },
    { id: "Cancelled", label: "Cancelled", value: statusCounts["Cancelled"] || 0 },
  ];

  const totalPieOrders = orders.length;
  const pieColors = ["#10B981", "#1A56DB", "#F59E0B", "#EF4444"];

  return (
    <Stack direction="row" flexWrap="wrap" gap={2} mb={2}>
      {/* Sales by Category Bar Chart */}
      <Paper sx={{ flexGrow: 1, minWidth: 320, p: 0, overflow: "hidden" }}>
        <Box sx={{ px: 2.5, pt: 2, pb: 0.5 }}>
          <Typography sx={{ fontFamily: "Outfit", fontWeight: 700, fontSize: "0.9rem" }}>
            Sales by Category
          </Typography>
          <Typography sx={{ fontSize: "0.7rem", color: "text.secondary" }}>
            Units sold per category
          </Typography>
        </Box>
        <Box sx={{ height: 240 }}>
          {dynamicSalesByCategory.length > 0 ? (
            <ResponsiveBar
              data={dynamicSalesByCategory}
              keys={["sales"]}
              indexBy="category"
              margin={{ top: 10, right: 20, bottom: 40, left: 50 }}
              padding={0.35}
              valueScale={{ type: "linear" }}
              colors={["#1A56DB"]}
              borderRadius={4}
            axisBottom={{
              tickSize: 0,
              tickPadding: 8,
              tickRotation: -15,
            }}
            axisLeft={{
              tickSize: 0,
              tickPadding: 8,
            }}
            enableLabel={false}
            enableGridX={false}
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
      </Paper>

      {/* Order Status Pie */}
      <Paper sx={{ minWidth: 240, width: 260, flexShrink: 0, p: 0, overflow: "hidden" }}>
        <Box sx={{ px: 2.5, pt: 2, pb: 0 }}>
          <Typography sx={{ fontFamily: "Outfit", fontWeight: 700, fontSize: "0.9rem" }}>
            Order Status
          </Typography>
          <Typography sx={{ fontSize: "0.7rem", color: "text.secondary" }}>
            {totalPieOrders.toLocaleString()} total orders
          </Typography>
        </Box>
        <Box sx={{ height: 190 }}>
          <ResponsivePie
            data={orderStatusData}
            colors={pieColors}
            margin={{ top: 10, right: 10, bottom: 10, left: 10 }}
            innerRadius={0.6}
            padAngle={2}
            cornerRadius={3}
            enableArcLabels={false}
            enableArcLinkLabels={false}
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
            }}
          />
        </Box>
        <Box sx={{ px: 2, pb: 2 }}>
          {orderStatusData.map((item, i) => (
            <Stack key={item.id} direction="row" justifyContent="space-between" alignItems="center" mb={0.7}>
              <Stack direction="row" alignItems="center" gap={0.8}>
                <Box sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: pieColors[i] }} />
                <Typography sx={{ fontSize: "0.72rem", color: "text.secondary" }}>
                  {item.label} <span style={{ fontWeight: 600, color: textColor }}>({item.value})</span>
                </Typography>
              </Stack>
              <Typography sx={{ fontSize: "0.72rem", fontWeight: 700 }}>
                {totalPieOrders > 0 ? ((item.value / totalPieOrders) * 100).toFixed(1) : 0}%
              </Typography>
            </Stack>
          ))}
        </Box>
      </Paper>

      {/* Top Customers */}
      <Paper sx={{ flexGrow: 1, minWidth: 260, p: 0, overflow: "hidden" }}>
        <Box sx={{ px: 2.5, pt: 2, pb: 1.5, borderBottom: "1px solid", borderColor: "divider" }}>
          <Typography sx={{ fontFamily: "Outfit", fontWeight: 700, fontSize: "0.9rem" }}>
            Top Customers
          </Typography>
          <Typography sx={{ fontSize: "0.7rem", color: "text.secondary" }}>
            By total spending
          </Typography>
        </Box>
        <Box sx={{ px: 2, py: 1.5 }}>
          {topCustomers.map((c, i) => (
            <Box key={c.id} mb={1.5}>
              <Stack direction="row" justifyContent="space-between" mb={0.5}>
                <Stack direction="row" alignItems="center" gap={1}>
                  <Box
                    sx={{
                      width: 26,
                      height: 26,
                      borderRadius: "50%",
                      background: `hsl(${i * 55 + 210}, 65%, 55%)`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Typography sx={{ color: "#fff", fontWeight: 700, fontSize: "0.62rem" }}>
                      {c.name.split(" ").map((n) => n[0]).join("")}
                    </Typography>
                  </Box>
                  <Box>
                    <Typography sx={{ fontWeight: 600, fontSize: "0.78rem", lineHeight: 1.1 }}>{c.name}</Typography>
                    <Typography sx={{ fontSize: "0.65rem", color: "text.secondary" }}>{c.orders} orders</Typography>
                  </Box>
                </Stack>
                <Typography sx={{ fontWeight: 700, fontSize: "0.78rem", alignSelf: "center" }}>
                  ${c.totalSpent.toLocaleString()}
                </Typography>
              </Stack>
              <LinearProgress
                variant="determinate"
                value={(c.totalSpent / maxSpent) * 100}
                sx={{
                  height: 4,
                  borderRadius: 2,
                  bgcolor: isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)",
                  "& .MuiLinearProgress-bar": {
                    borderRadius: 2,
                    background: `hsl(${i * 55 + 210}, 65%, 55%)`,
                  },
                }}
              />
            </Box>
          ))}
        </Box>
      </Paper>
    </Stack>
  );
};

export default BottomRow;
