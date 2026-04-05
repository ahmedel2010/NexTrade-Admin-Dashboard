import React, { useState } from "react";
import {
  Box, Paper, Stack, Typography, useTheme, TextField, MenuItem,
  InputAdornment, Chip, Button, Dialog, DialogTitle,
  DialogContent, DialogActions, FormControl, InputLabel, Select
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import RemoveShoppingCartOutlinedIcon from "@mui/icons-material/RemoveShoppingCartOutlined";
import WarningAmberOutlinedIcon from "@mui/icons-material/WarningAmberOutlined";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import AddOutlinedIcon from "@mui/icons-material/AddOutlined";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import { IconButton } from "@mui/material";
import Header from "../../components/Header";
import { useData } from "../../context/DataContext";

const categories = ["All", "Electronics", "Clothing", "Sports", "Home", "Beauty", "Books", "Toys"];

const categoryColors = {
  Electronics: "#1A56DB",
  Clothing:    "#7C3AED",
  Sports:      "#10B981",
  Home:        "#F59E0B",
  Beauty:      "#EC4899",
  Books:       "#0891B2",
  Toys:        "#EF4444",
};

const StockBadge = ({ stock }) => {
  if (stock === 0) return (
    <Chip label="Out of Stock" size="small" sx={{ fontSize: "0.62rem", fontWeight: 700, bgcolor: "rgba(239,68,68,0.1)", color: "#EF4444", border: "1px solid rgba(239,68,68,0.25)", height: 20 }} />
  );
  if (stock < 20) return (
    <Chip label="Low Stock" size="small" sx={{ fontSize: "0.62rem", fontWeight: 700, bgcolor: "rgba(245,158,11,0.1)", color: "#F59E0B", border: "1px solid rgba(245,158,11,0.25)", height: 20 }} />
  );
  return (
    <Chip label="In Stock" size="small" sx={{ fontSize: "0.62rem", fontWeight: 700, bgcolor: "rgba(16,185,129,0.1)", color: "#10B981", border: "1px solid rgba(16,185,129,0.25)", height: 20 }} />
  );
};

const StarRating = ({ rating }) => (
  <Typography sx={{ fontSize: "0.68rem", color: "#F59E0B", fontWeight: 700 }}>
    ★ {rating.toFixed(1)}
  </Typography>
);

const Products = () => {
  const theme = useTheme();
  const { products, addProduct, deleteProduct } = useData();
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  const [openDialog, setOpenDialog] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: "",
    category: "General",
    price: "",
    stock: "",
  });

  const handleAddProductSubmit = () => {
    addProduct(newProduct);
    setOpenDialog(false);
    setNewProduct({ name: "", category: "General", price: "", stock: "" });
  };

  const filtered = products.filter((p) => {
    const matchCat = filter === "All" || p.category === filter;
    const matchSearch = p.name?.toLowerCase().includes(search.toLowerCase()) ||
      (p.sku && p.sku.toLowerCase().includes(search.toLowerCase()));
    return matchCat && matchSearch;
  });

  const lowStock = products.filter((p) => p.stock < 20 && p.stock > 0).length;
  const outOfStock = products.filter((p) => p.stock === 0).length;

  return (
    <Box sx={{ animation: "fadeInUp 0.35s ease both" }}>
      <Stack direction="row" justifyContent="space-between" alignItems="flex-start" mb={2.5}>
        <Header title="Products" subTitle={`Catalog management — ${products.length} active products`} />
        
        <Button
          variant="contained"
          color="primary"
          startIcon={<AddOutlinedIcon />}
          onClick={() => setOpenDialog(true)}
          sx={{ mt: 0.5, flexShrink: 0 }}
        >
          Add Product
        </Button>
      </Stack>

      {/* Summary stats */}
      <Stack direction="row" gap={2} mb={2.5} flexWrap="wrap">
        {[
          { label: "Total Products", value: products.length, icon: <Inventory2OutlinedIcon sx={{ fontSize: 20 }} />, iconBg: "rgba(26,86,219,0.1)", iconColor: "#1A56DB" },
          { label: "Low Stock", value: lowStock, icon: <WarningAmberOutlinedIcon sx={{ fontSize: 20 }} />, iconBg: "rgba(245,158,11,0.1)", iconColor: "#F59E0B" },
          { label: "Out of Stock", value: outOfStock, icon: <RemoveShoppingCartOutlinedIcon sx={{ fontSize: 20 }} />, iconBg: "rgba(239,68,68,0.1)", iconColor: "#EF4444" },
        ].map((s) => (
          <Paper key={s.label} className="kpi-card" sx={{ p: 2, display: "flex", alignItems: "center", gap: 2, minWidth: 180 }}>
            <Box sx={{ width: 38, height: 38, borderRadius: "9px", bgcolor: s.iconBg, display: "flex", alignItems: "center", justifyContent: "center", color: s.iconColor }}>
              {s.icon}
            </Box>
            <Box>
              <Typography sx={{ fontFamily: "Outfit", fontWeight: 700, fontSize: "1.4rem", lineHeight: 1 }}>{s.value}</Typography>
              <Typography sx={{ fontSize: "0.7rem", color: "text.secondary", mt: 0.2 }}>{s.label}</Typography>
            </Box>
          </Paper>
        ))}
      </Stack>

      {/* Filters */}
      <Stack direction="row" gap={1.5} mb={2} flexWrap="wrap" alignItems="center">
        <TextField
          size="small"
          placeholder="Search products or SKU..."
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
          sx={{ minWidth: 240 }}
        />
        <Stack direction="row" gap={0.8} flexWrap="wrap">
          {categories.map((c) => (
            <Chip
              key={c}
              label={c}
              size="small"
              onClick={() => setFilter(c)}
              sx={{
                fontWeight: 600,
                fontSize: "0.72rem",
                cursor: "pointer",
                bgcolor: filter === c ? "primary.main" : "transparent",
                color: filter === c ? "#fff" : "text.secondary",
                border: "1px solid",
                borderColor: filter === c ? "primary.main" : "divider",
                "&:hover": { bgcolor: filter === c ? "primary.dark" : "action.hover" },
              }}
            />
          ))}
        </Stack>
      </Stack>

      {/* Product Grid */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))",
          gap: 2,
        }}
      >
        {filtered.map((p) => (
          <Paper
            key={p.id}
            className="kpi-card"
            sx={{ p: 2, display: "flex", flexDirection: "column", gap: 1, position: "relative" }}
          >
            {/* Delete Button */}
            <IconButton 
              size="small" 
              color="error" 
              onClick={() => deleteProduct(p.id)}
              sx={{ position: "absolute", top: 8, right: 8, opacity: 0.7, "&:hover": { opacity: 1 } }}
            >
              <DeleteOutlineIcon sx={{ fontSize: 16 }} />
            </IconButton>

            {/* Category badge + Stock */}
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ pr: 3 }}>
              <Box
                sx={{
                  px: 1,
                  py: 0.3,
                  borderRadius: "5px",
                  fontSize: "0.62rem",
                  fontWeight: 700,
                  fontFamily: "Inter",
                  bgcolor: `${categoryColors[p.category]}18`,
                  color: categoryColors[p.category],
                  border: `1px solid ${categoryColors[p.category]}30`,
                }}
              >
                {p.category}
              </Box>
              <StockBadge stock={p.stock} />
            </Stack>

            {/* Product name */}
            <Typography sx={{ fontWeight: 700, fontSize: "0.88rem", lineHeight: 1.3, color: "text.primary" }}>
              {p.name}
            </Typography>
            <Typography sx={{ fontSize: "0.68rem", color: "text.secondary", fontFamily: "Inter" }}>
              SKU: {p.sku || 'N/A'}
            </Typography>

            {/* Price + Rating */}
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Typography sx={{ fontFamily: "Outfit", fontWeight: 700, fontSize: "1.1rem", color: "primary.main" }}>
                ${(p.price || 0).toFixed(2)}
              </Typography>
              <StarRating rating={p.rating || 5.0} />
            </Stack>

            {/* Stats */}
            <Stack direction="row" gap={1.5} mt={0.5}>
              <Box>
                <Typography sx={{ fontSize: "0.62rem", color: "text.secondary" }}>Stock</Typography>
                <Typography sx={{ fontWeight: 700, fontSize: "0.8rem" }}>{p.stock}</Typography>
              </Box>
              <Box>
                <Typography sx={{ fontSize: "0.62rem", color: "text.secondary" }}>Sold</Typography>
                <Typography sx={{ fontWeight: 700, fontSize: "0.8rem" }}>{p.sold.toLocaleString()}</Typography>
              </Box>
              <Box>
                <Typography sx={{ fontSize: "0.62rem", color: "text.secondary" }}>Revenue</Typography>
                <Typography sx={{ fontWeight: 700, fontSize: "0.8rem" }}>
                  ${(p.price * p.sold).toLocaleString("en-US", { maximumFractionDigits: 0 })}
                </Typography>
              </Box>
            </Stack>
          </Paper>
        ))}
      </Box>

      {/* Dialog for adding product */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontFamily: "Outfit", fontWeight: 700 }}>Add New Product</DialogTitle>
        <DialogContent dividers>
          <Stack gap={2} mt={1}>
            <TextField
              label="Product Name"
              size="small"
              fullWidth
              value={newProduct.name}
              onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
            />
            <FormControl size="small" fullWidth>
              <InputLabel>Category</InputLabel>
              <Select
                value={newProduct.category}
                label="Category"
                onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
              >
                {categories.slice(1).map((cat) => (
                  <MenuItem key={cat} value={cat}>{cat}</MenuItem>
                ))}
              </Select>
            </FormControl>
            <TextField
              label="Price ($)"
              type="number"
              size="small"
              fullWidth
              value={newProduct.price}
              onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
            />
            <TextField
              label="Initial Stock"
              type="number"
              size="small"
              fullWidth
              value={newProduct.stock}
              onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
            />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setOpenDialog(false)} color="inherit" sx={{ fontWeight: 600 }}>Cancel</Button>
          <Button onClick={handleAddProductSubmit} variant="contained" color="primary" disabled={!newProduct.name || !newProduct.price}>
            Save Product
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Products;
