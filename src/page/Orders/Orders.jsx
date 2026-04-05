import React, { useState } from "react";
import {
  Box, Paper, Stack, Typography, useTheme, TextField,
  InputAdornment, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, MenuItem,
  Button, Dialog, DialogTitle, DialogContent, DialogActions,
  FormControl, InputLabel, Select, IconButton
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import AddOutlinedIcon from "@mui/icons-material/AddOutlined";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import Header from "../../components/Header";
import { useData } from "../../context/DataContext";

const statusColors = {
  Delivered: { bg: "rgba(16,185,129,0.1)", color: "#10B981", border: "rgba(16,185,129,0.25)" },
  Shipped:   { bg: "rgba(26,86,219,0.1)",  color: "#1A56DB",  border: "rgba(26,86,219,0.25)" },
  Processing:{ bg: "rgba(245,158,11,0.1)", color: "#F59E0B", border: "rgba(245,158,11,0.25)" },
  Cancelled: { bg: "rgba(239,68,68,0.1)",  color: "#EF4444",  border: "rgba(239,68,68,0.25)" },
};

const StatusBadge = ({ status }) => {
  const s = statusColors[status] || statusColors.Processing;
  return (
    <Box sx={{ display: "inline-block", px: 1, py: 0.3, borderRadius: "5px", fontSize: "0.68rem", fontWeight: 700, fontFamily: "Inter", bgcolor: s.bg, color: s.color, border: `1px solid ${s.border}` }}>
      {status}
    </Box>
  );
};

const statuses = ["All", "Delivered", "Shipped", "Processing", "Cancelled"];

const Orders = () => {
  const theme = useTheme();
  const { orders: ordersList, addOrder, deleteOrder } = useData();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [openDialog, setOpenDialog] = useState(false);
  const [newOrder, setNewOrder] = useState({
    customer: "",
    product: "",
    amount: "",
    status: "Processing"
  });

  const filtered = ordersList.filter((o) => {
    const matchStatus = statusFilter === "All" || o.status === statusFilter;
    const matchSearch =
      o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.customer.toLowerCase().includes(search.toLowerCase()) ||
      o.product.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  const counts = statuses.slice(1).reduce((acc, s) => {
    acc[s] = ordersList.filter((o) => o.status === s).length;
    return acc;
  }, {});
  counts.All = ordersList.length;

  const handleAddOrderSubmit = () => {
    addOrder(newOrder);
    setOpenDialog(false);
    setNewOrder({ customer: "", product: "", amount: "", status: "Processing" });
  };

  return (
    <Box sx={{ animation: "fadeInUp 0.35s ease both" }}>
      <Stack direction="row" justifyContent="space-between" alignItems="flex-start" mb={2.5}>
        <Header title="Orders" subTitle={`${ordersList.length} total orders — NexTrade platform`} />
        
        <Button
          variant="contained"
          color="primary"
          startIcon={<AddOutlinedIcon />}
          onClick={() => setOpenDialog(true)}
          sx={{ mt: 0.5, flexShrink: 0 }}
        >
          Create Order
        </Button>
      </Stack>

      {/* Status filter chips */}
      <Stack direction="row" gap={1} mb={2.5} flexWrap="wrap">
        {statuses.map((s) => {
          const sc = s !== "All" ? statusColors[s] : null;
          const isActive = statusFilter === s;
          return (
            <Box
              key={s}
              onClick={() => setStatusFilter(s)}
              sx={{
                px: 1.5,
                py: 0.6,
                borderRadius: "7px",
                fontSize: "0.75rem",
                fontWeight: 700,
                fontFamily: "Inter",
                cursor: "pointer",
                border: "1px solid",
                borderColor: isActive ? (sc ? sc.color : "primary.main") : "divider",
                bgcolor: isActive ? (sc ? sc.bg : "rgba(26,86,219,0.08)") : "transparent",
                color: isActive ? (sc ? sc.color : "primary.main") : "text.secondary",
                transition: "all 0.15s",
                "&:hover": { borderColor: sc ? sc.color : "primary.main" },
              }}
            >
              {s} ({counts[s]})
            </Box>
          );
        })}
      </Stack>

      {/* Search */}
      <TextField
        size="small"
        fullWidth
        placeholder="Search by order ID, customer, or product..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon sx={{ fontSize: 16, color: "text.secondary" }} />
            </InputAdornment>
          ),
          sx: { fontSize: "0.82rem", fontFamily: "Inter" },
        }}
        sx={{ mb: 2, maxWidth: 400 }}
      />

      {/* Table */}
      <Paper sx={{ overflow: "hidden", p: 0 }}>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Order ID</TableCell>
                <TableCell>Customer</TableCell>
                <TableCell>Product</TableCell>
                <TableCell align="center">Items</TableCell>
                <TableCell>Date</TableCell>
                <TableCell align="right">Amount</TableCell>
                <TableCell align="center">Status</TableCell>
                <TableCell align="center">Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filtered.map((order) => (
                <TableRow
                  key={order.id}
                  hover
                  sx={{ "&:hover": { bgcolor: "action.hover" }, cursor: "default" }}
                >
                  <TableCell>
                    <Typography sx={{ fontSize: "0.75rem", fontWeight: 700, color: "primary.main", fontFamily: "Inter" }}>
                      {order.id}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography sx={{ fontWeight: 600, fontSize: "0.8rem" }}>{order.customer}</Typography>
                    <Typography sx={{ fontSize: "0.67rem", color: "text.secondary" }}>{order.email}</Typography>
                  </TableCell>
                  <TableCell>
                    <Typography sx={{ fontSize: "0.78rem" }} noWrap>{order.product}</Typography>
                  </TableCell>
                  <TableCell align="center">
                    <Typography sx={{ fontSize: "0.78rem" }}>{order.items}</Typography>
                  </TableCell>
                  <TableCell>
                    <Typography sx={{ fontSize: "0.75rem", color: "text.secondary" }}>{order.date}</Typography>
                  </TableCell>
                  <TableCell align="right">
                    <Typography sx={{ fontWeight: 700, fontSize: "0.82rem" }}>
                      ${(Number(order.amount) || 0).toFixed(2)}
                    </Typography>
                  </TableCell>
                  <TableCell align="center">
                    <StatusBadge status={order.status} />
                  </TableCell>
                  <TableCell align="center">
                    <IconButton size="small" color="error" onClick={() => deleteOrder(order.id)}>
                      <DeleteOutlineIcon sx={{ fontSize: 18 }} />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Dialog for adding order */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontFamily: "Outfit", fontWeight: 700 }}>Create New Order</DialogTitle>
        <DialogContent dividers>
          <Stack gap={2} mt={1}>
            <TextField
              label="Customer Name"
              size="small"
              fullWidth
              value={newOrder.customer}
              onChange={(e) => setNewOrder({ ...newOrder, customer: e.target.value })}
            />
            <TextField
              label="Product Name"
              size="small"
              fullWidth
              value={newOrder.product}
              onChange={(e) => setNewOrder({ ...newOrder, product: e.target.value })}
            />
            <TextField
              label="Amount ($)"
              type="number"
              size="small"
              fullWidth
              value={newOrder.amount}
              onChange={(e) => setNewOrder({ ...newOrder, amount: e.target.value })}
            />
            <FormControl size="small" fullWidth>
              <InputLabel>Status</InputLabel>
              <Select
                value={newOrder.status}
                label="Status"
                onChange={(e) => setNewOrder({ ...newOrder, status: e.target.value })}
              >
                {statuses.slice(1).map((s) => (
                  <MenuItem key={s} value={s}>{s}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setOpenDialog(false)} color="inherit" sx={{ fontWeight: 600 }}>Cancel</Button>
          <Button onClick={handleAddOrderSubmit} variant="contained" color="primary" disabled={!newOrder.customer || !newOrder.product || !newOrder.amount}>
            Save Order
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Orders;
