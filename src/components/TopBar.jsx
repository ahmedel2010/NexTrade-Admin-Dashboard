import React, { useState } from "react";
import {
  Box, IconButton, InputBase, Stack, Toolbar,
  Typography, Badge, Popover, List, ListItem,
  ListItemText, Divider, styled, useTheme, alpha,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";
import MuiAppBar from "@mui/material/AppBar";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import NotificationsOutlinedIcon from "@mui/icons-material/NotificationsOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import { useNavigate } from "react-router-dom";

const DRAWER_WIDTH = 240;

const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open }) => ({
  zIndex: theme.zIndex.drawer + 1,
  transition: theme.transitions.create(["width", "margin"], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  ...(open && {
    marginLeft: DRAWER_WIDTH,
    width: `calc(100% - ${DRAWER_WIDTH}px)`,
    transition: theme.transitions.create(["width", "margin"], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
  }),
}));

const SearchBox = styled("div")(({ theme }) => ({
  position: "relative",
  borderRadius: 8,
  backgroundColor: theme.palette.mode === "dark"
    ? "rgba(255,255,255,0.05)"
    : "rgba(0,0,0,0.04)",
  border: `1px solid ${theme.palette.mode === "dark" ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.08)"}`,
  "&:hover": {
    backgroundColor: theme.palette.mode === "dark"
      ? "rgba(255,255,255,0.08)"
      : "rgba(0,0,0,0.06)",
  },
  display: "flex",
  alignItems: "center",
  width: 240,
}));

const notifications = [
  { id: 1, title: "New order received", body: "ORD-20241128-8841 — Ahmed Hassan", time: "2m ago", unread: true },
  { id: 2, title: "Low stock alert", body: "Standing Desk Electric: only 8 units left", time: "18m ago", unread: true },
  { id: 3, title: "Monthly report ready", body: "November 2024 report is available", time: "1h ago", unread: false },
  { id: 4, title: "New VIP customer", body: "Khaled Ibrahim reached VIP status", time: "3h ago", unread: false },
];

const TopBar = ({ open, handleDrawerOpen, setMode }) => {
  const theme = useTheme();
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null);
  const unreadCount = notifications.filter((n) => n.unread).length;

  const toggleMode = () => {
    const next = theme.palette.mode === "dark" ? "light" : "dark";
    localStorage.setItem("currentMode", next);
    setMode(next);
  };

  return (
    <AppBar position="fixed" open={open}>
      <Toolbar sx={{ minHeight: "56px !important", px: { xs: 1, sm: 2 } }}>
        {/* Menu icon (shown when sidebar is closed) */}
        {!open && (
          <IconButton
            onClick={handleDrawerOpen}
            size="small"
            sx={{ mr: 1.5, color: "text.primary" }}
          >
            <MenuIcon sx={{ fontSize: 20 }} />
          </IconButton>
        )}

        {/* Page title / breadcrumb */}
        <Typography
          sx={{
            fontFamily: "Outfit",
            fontWeight: 700,
            fontSize: "1rem",
            color: "text.primary",
            letterSpacing: "-0.01em",
            mr: 3,
            display: { xs: "none", sm: "block" },
          }}
        >
          Nex<span style={{ color: theme.palette.primary.main }}>Trade</span>
        </Typography>

        {/* Search */}
        <SearchBox>
          <SearchIcon sx={{ fontSize: 16, color: "text.secondary", mx: 1 }} />
          <InputBase
            placeholder="Search orders, products..."
            sx={{
              flex: 1,
              pr: 1,
              "& .MuiInputBase-input": {
                fontSize: "0.8rem",
                fontFamily: "Inter",
                "&::placeholder": { color: "text.secondary", opacity: 1 },
              },
            }}
          />
        </SearchBox>

        <Box flexGrow={1} />

        {/* Actions */}
        <Stack direction="row" spacing={0.5} alignItems="center">
          {/* Dark / Light toggle */}
          <IconButton size="small" onClick={toggleMode} sx={{ color: "text.secondary" }}>
            {theme.palette.mode === "light"
              ? <DarkModeOutlinedIcon sx={{ fontSize: 19 }} />
              : <LightModeOutlinedIcon sx={{ fontSize: 19 }} />}
          </IconButton>

          {/* Notifications */}
          <IconButton
            size="small"
            sx={{ color: "text.secondary" }}
            onClick={(e) => setAnchorEl(e.currentTarget)}
          >
            <Badge badgeContent={unreadCount} color="error" sx={{ "& .MuiBadge-badge": { fontSize: "0.6rem", minWidth: 16, height: 16 } }}>
              <NotificationsOutlinedIcon sx={{ fontSize: 19 }} />
            </Badge>
          </IconButton>

          {/* Settings */}
          <IconButton
            size="small"
            sx={{ color: "text.secondary" }}
            onClick={() => navigate("/settings")}
          >
            <SettingsOutlinedIcon sx={{ fontSize: 19 }} />
          </IconButton>

          {/* Avatar */}
          <Box
            onClick={() => navigate("/settings")}
            sx={{
              width: 30,
              height: 30,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #1A56DB, #7C3AED)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              ml: 0.5,
              cursor: "pointer",
              flexShrink: 0,
            }}
          >
            <Typography sx={{ color: "#fff", fontWeight: 700, fontSize: "0.65rem" }}>AE</Typography>
          </Box>
        </Stack>

        {/* Notifications Popover */}
        <Popover
          open={Boolean(anchorEl)}
          anchorEl={anchorEl}
          onClose={() => setAnchorEl(null)}
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
          transformOrigin={{ vertical: "top", horizontal: "right" }}
          PaperProps={{
            sx: {
              width: 320,
              mt: 0.5,
              border: "1px solid",
              borderColor: "divider",
            },
          }}
        >
          <Box sx={{ px: 2, py: 1.5, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Typography sx={{ fontWeight: 700, fontSize: "0.85rem" }}>Notifications</Typography>
            <Typography sx={{ fontSize: "0.7rem", color: "primary.main", cursor: "pointer", fontWeight: 600 }}>
              Mark all read
            </Typography>
          </Box>
          <Divider />
          <List disablePadding>
            {notifications.map((n) => (
              <ListItem
                key={n.id}
                sx={{
                  px: 2,
                  py: 1.2,
                  bgcolor: n.unread
                    ? theme.palette.mode === "dark" ? "rgba(59,130,246,0.06)" : "rgba(26,86,219,0.04)"
                    : "transparent",
                  borderBottom: "1px solid",
                  borderColor: "divider",
                  alignItems: "flex-start",
                  gap: 1,
                  cursor: "pointer",
                  "&:hover": { bgcolor: "action.hover" },
                }}
              >
                {n.unread && (
                  <Box
                    sx={{ width: 7, height: 7, borderRadius: "50%", bgcolor: "primary.main", mt: 0.8, flexShrink: 0 }}
                  />
                )}
                <Box sx={{ minWidth: 0 }}>
                  <Typography sx={{ fontWeight: 600, fontSize: "0.78rem", lineHeight: 1.3 }}>{n.title}</Typography>
                  <Typography sx={{ fontSize: "0.72rem", color: "text.secondary", mt: 0.2 }}>{n.body}</Typography>
                  <Typography sx={{ fontSize: "0.65rem", color: "text.secondary", mt: 0.5 }}>{n.time}</Typography>
                </Box>
              </ListItem>
            ))}
          </List>
        </Popover>
      </Toolbar>
    </AppBar>
  );
};

export default TopBar;
