import React, { useState } from "react";
import {
  Box, Paper, Stack, Typography, useTheme, TextField,
  InputAdornment, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Chip, IconButton
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import StarIcon from "@mui/icons-material/Star";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import Header from "../../components/Header";
import { useData } from "../../context/DataContext";

const statusColors = {
  VIP:     { bg: "rgba(245,158,11,0.1)", color: "#F59E0B", border: "rgba(245,158,11,0.3)" },
  Regular: { bg: "rgba(26,86,219,0.08)", color: "#1A56DB", border: "rgba(26,86,219,0.2)" },
  New:     { bg: "rgba(16,185,129,0.1)", color: "#10B981", border: "rgba(16,185,129,0.25)" },
};

const StatusBadge = ({ status }) => {
  const s = statusColors[status] || statusColors.Regular;
  return (
    <Box sx={{ display: "inline-flex", alignItems: "center", gap: 0.4, px: 1, py: 0.3, borderRadius: "5px", fontSize: "0.68rem", fontWeight: 700, fontFamily: "Inter", bgcolor: s.bg, color: s.color, border: `1px solid ${s.border}` }}>
      {status === "VIP" && <StarIcon sx={{ fontSize: 10 }} />}
      {status}
    </Box>
  );
};

const Customers = () => {
  const theme = useTheme();
  const { customers, deleteCustomer } = useData();
  const [search, setSearch] = useState("");

  const filtered = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase()) ||
      c.city.toLowerCase().includes(search.toLowerCase())
  );

  const vipCount = customers.filter((c) => c.status === "VIP").length;
  const totalRevenue = customers.reduce((s, c) => s + c.totalSpent, 0);
  const avgOrders = (customers.reduce((s, c) => s + c.orders, 0) / customers.length).toFixed(1);

  return (
    <Box sx={{ animation: "fadeInUp 0.35s ease both" }}>
      <Header title="Customers" subTitle="Customer directory — NexTrade platform" />

      {/* Summary stats */}
      <Stack direction="row" gap={2} mb={2.5} flexWrap="wrap">
        {[
          { label: "Total Customers", value: customers.length, color: "#1A56DB" },
          { label: "VIP Customers", value: vipCount, color: "#F59E0B" },
          { label: "Avg. Orders / Customer", value: avgOrders, color: "#10B981" },
          { label: "Total Spent (All)", value: `$${totalRevenue.toLocaleString()}`, color: "#7C3AED" },
        ].map((s) => (
          <Paper key={s.label} className="kpi-card" sx={{ p: 2, flexGrow: 1, minWidth: 160 }}>
            <Typography sx={{ fontSize: "0.68rem", color: "text.secondary", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.04em" }}>
              {s.label}
            </Typography>
            <Typography sx={{ fontFamily: "Outfit", fontWeight: 700, fontSize: "1.5rem", color: s.color, mt: 0.3, lineHeight: 1 }}>
              {s.value}
            </Typography>
          </Paper>
        ))}
      </Stack>

      {/* Search */}
      <TextField
        size="small"
        placeholder="Search by name, email, or city..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon sx={{ fontSize: 16, color: "text.secondary" }} />
            </InputAdornment>
          ),
          sx: { fontSize: "0.82rem" },
        }}
        sx={{ mb: 2, maxWidth: 380 }}
      />

      {/* Table */}
      <Paper sx={{ overflow: "hidden", p: 0 }}>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>#</TableCell>
                <TableCell>Customer</TableCell>
                <TableCell>City</TableCell>
                <TableCell>Phone</TableCell>
                <TableCell>Joined</TableCell>
                <TableCell align="center">Orders</TableCell>
                <TableCell align="right">Total Spent</TableCell>
                <TableCell align="center">Status</TableCell>
                <TableCell align="center">Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filtered.map((c, i) => (
                <TableRow key={c.id} hover sx={{ cursor: "default" }}>
                  <TableCell>
                    <Typography sx={{ fontSize: "0.72rem", color: "text.secondary" }}>{i + 1}</Typography>
                  </TableCell>
                  <TableCell>
                    <Stack direction="row" alignItems="center" gap={1}>
                      <Box
                        sx={{
                          width: 28,
                          height: 28,
                          borderRadius: "50%",
                          background: `hsl(${i * 37 + 210}, 60%, 55%)`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        <Typography sx={{ color: "#fff", fontWeight: 700, fontSize: "0.6rem" }}>
                          {c.name.split(" ").map((n) => n[0]).join("")}
                        </Typography>
                      </Box>
                      <Box>
                        <Typography sx={{ fontWeight: 600, fontSize: "0.8rem" }}>{c.name}</Typography>
                        <Typography sx={{ fontSize: "0.67rem", color: "text.secondary" }}>{c.email}</Typography>
                      </Box>
                    </Stack>
                  </TableCell>
                  <TableCell>
                    <Typography sx={{ fontSize: "0.78rem" }}>{c.city}</Typography>
                  </TableCell>
                  <TableCell>
                    <Typography sx={{ fontSize: "0.75rem", color: "text.secondary" }}>{c.phone}</Typography>
                  </TableCell>
                  <TableCell>
                    <Typography sx={{ fontSize: "0.75rem", color: "text.secondary" }}>{c.joinDate}</Typography>
                  </TableCell>
                  <TableCell align="center">
                    <Typography sx={{ fontWeight: 700, fontSize: "0.8rem" }}>{c.orders}</Typography>
                  </TableCell>
                  <TableCell align="right">
                    <Typography sx={{ fontWeight: 700, fontSize: "0.82rem" }}>
                      ${c.totalSpent.toLocaleString()}
                    </Typography>
                  </TableCell>
                  <TableCell align="center">
                    <StatusBadge status={c.status} />
                  </TableCell>
                  <TableCell align="center">
                    <IconButton size="small" color="error" onClick={() => deleteCustomer(c.id)}>
                      <DeleteOutlineIcon sx={{ fontSize: 18 }} />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  );
};

export default Customers;
