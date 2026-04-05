import React, { useMemo } from "react";
import { Box, Paper, Stack, Typography, useTheme } from "@mui/material";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import PeopleOutlinedIcon from "@mui/icons-material/PeopleOutlined";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import { useData } from "../../context/DataContext";

const formatCurrency = (val) =>
  val >= 1_000_000
    ? `$${(val / 1_000_000).toFixed(2)}M`
    : `$${val.toLocaleString("en-US")}`;

const KpiCard = ({ label, value, change, positive, sub, icon, iconBg, iconColor }) => {
  const theme = useTheme();
  return (
    <Paper
      className="kpi-card"
      sx={{
        p: 2.5,
        flexGrow: 1,
        minWidth: 200,
        display: "flex",
        flexDirection: "column",
        gap: 1,
      }}
    >
      <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
        <Box>
          <Typography sx={{ fontSize: "0.72rem", fontWeight: 600, color: "text.secondary", textTransform: "uppercase", letterSpacing: "0.05em", mb: 0.4 }}>
            {label}
          </Typography>
          <Typography sx={{ fontFamily: "Outfit", fontWeight: 700, fontSize: "1.65rem", color: "text.primary", lineHeight: 1.1 }}>
            {value}
          </Typography>
        </Box>
        <Box
          sx={{
            width: 42,
            height: 42,
            borderRadius: "10px",
            bgcolor: iconBg,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: iconColor,
            flexShrink: 0,
          }}
        >
          {icon}
        </Box>
      </Stack>

      <Stack direction="row" alignItems="center" gap={0.5}>
        {positive
          ? <TrendingUpIcon sx={{ fontSize: 14, color: "#10B981" }} />
          : <TrendingDownIcon sx={{ fontSize: 14, color: "#EF4444" }} />}
        <Typography sx={{ fontSize: "0.75rem", fontWeight: 700, color: positive ? "#10B981" : "#EF4444" }}>
          {change}
        </Typography>
        <Typography sx={{ fontSize: "0.72rem", color: "text.secondary" }}>
          {sub}
        </Typography>
      </Stack>
    </Paper>
  );
};

const KpiRow = () => {
  const { orders, customers } = useData();

  const kpis = useMemo(() => {
    const totalOrders = orders.length;
    const activeCustomers = customers.length;
    
    // Calculate total revenue from all orders
    const totalRevenue = orders.reduce((sum, order) => sum + (Number(order.amount) || 0), 0);
    const avgOrderValue = totalOrders > 0 ? (totalRevenue / totalOrders) : 0;

    return [
      {
        id: "revenue",
        label: "Total Revenue",
        value: formatCurrency(totalRevenue),
        change: `+12.4%`, // Static for now
        positive: true,
        sub: "vs last month",
        icon: <AttachMoneyIcon sx={{ fontSize: 22 }} />,
        iconBg: "rgba(26,86,219,0.12)",
        iconColor: "#1A56DB",
      },
      {
        id: "orders",
        label: "Total Orders",
        value: totalOrders.toLocaleString(),
        change: `+8.2%`,
        positive: true,
        sub: "vs last month",
        icon: <ShoppingBagOutlinedIcon sx={{ fontSize: 22 }} />,
        iconBg: "rgba(16,185,129,0.12)",
        iconColor: "#10B981",
      },
      {
        id: "customers",
        label: "Active Customers",
        value: activeCustomers.toLocaleString(),
        change: `+5.1%`,
        positive: true,
        sub: "vs last month",
        icon: <PeopleOutlinedIcon sx={{ fontSize: 22 }} />,
        iconBg: "rgba(124,58,237,0.12)",
        iconColor: "#7C3AED",
      },
      {
        id: "aov",
        label: "Avg. Order Value",
        value: `$${avgOrderValue.toFixed(2)}`,
        change: `+2.3%`,
        positive: true,
        sub: "vs last month",
        icon: <LocalShippingOutlinedIcon sx={{ fontSize: 22 }} />,
        iconBg: "rgba(245,158,11,0.12)",
        iconColor: "#F59E0B",
      },
    ];
  }, [orders, customers]);

  return (
    <Stack direction="row" flexWrap="wrap" gap={2} mb={2.5}>
      {kpis.map((k) => (
        <KpiCard key={k.id} {...k} />
      ))}
    </Stack>
  );
};

export default KpiRow;
