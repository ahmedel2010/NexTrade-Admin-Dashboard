import React from "react";
import { styled, useTheme } from "@mui/material/styles";
import MuiDrawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Tooltip from "@mui/material/Tooltip";
import Chip from "@mui/material/Chip";

import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import PeopleOutlinedIcon from "@mui/icons-material/PeopleOutlined";
import ContactsOutlinedIcon from "@mui/icons-material/ContactsOutlined";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import HelpOutlineOutlinedIcon from "@mui/icons-material/HelpOutlineOutlined";
import BarChartOutlinedIcon from "@mui/icons-material/BarChartOutlined";
import PieChartOutlineOutlinedIcon from "@mui/icons-material/PieChartOutlineOutlined";
import TimelineOutlinedIcon from "@mui/icons-material/TimelineOutlined";
import MapOutlinedIcon from "@mui/icons-material/MapOutlined";
import InsightsOutlinedIcon from "@mui/icons-material/InsightsOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import { useLocation, useNavigate } from "react-router-dom";

const DRAWER_WIDTH = 240;

const openedMixin = (theme) => ({
  width: DRAWER_WIDTH,
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
  }),
  overflowX: "hidden",
});

const closedMixin = (theme) => ({
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  overflowX: "hidden",
  width: `calc(${theme.spacing(7)} + 1px)`,
  [theme.breakpoints.up("sm")]: {
    width: `calc(${theme.spacing(8)} + 1px)`,
  },
});

const Drawer = styled(MuiDrawer, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open }) => ({
  width: DRAWER_WIDTH,
  flexShrink: 0,
  whiteSpace: "nowrap",
  boxSizing: "border-box",
  ...(open && { ...openedMixin(theme), "& .MuiDrawer-paper": openedMixin(theme) }),
  ...(!open && { ...closedMixin(theme), "& .MuiDrawer-paper": closedMixin(theme) }),
}));

const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: theme.spacing(0, 1, 0, 2),
  ...theme.mixins.toolbar,
}));

const navGroups = [
  {
    label: "Overview",
    items: [
      { text: "Dashboard", icon: <HomeOutlinedIcon sx={{ fontSize: 20 }} />, path: "/" },
      { text: "Analytics", icon: <InsightsOutlinedIcon sx={{ fontSize: 20 }} />, path: "/analytics" },
    ],
  },
  {
    label: "Management",
    items: [
      { text: "Products", icon: <Inventory2OutlinedIcon sx={{ fontSize: 20 }} />, path: "/products", badge: "20" },
      { text: "Orders", icon: <ReceiptLongOutlinedIcon sx={{ fontSize: 20 }} />, path: "/orders" },
      { text: "Customers", icon: <ContactsOutlinedIcon sx={{ fontSize: 20 }} />, path: "/customers" },
      { text: "Team", icon: <PeopleOutlinedIcon sx={{ fontSize: 20 }} />, path: "/team" },
    ],
  },
  {
    label: "Charts",
    items: [
      { text: "Revenue Line", icon: <TimelineOutlinedIcon sx={{ fontSize: 20 }} />, path: "/line" },
      { text: "Sales Bar", icon: <BarChartOutlinedIcon sx={{ fontSize: 20 }} />, path: "/bar" },
      { text: "Order Status", icon: <PieChartOutlineOutlinedIcon sx={{ fontSize: 20 }} />, path: "/pie" },
      { text: "Geography", icon: <MapOutlinedIcon sx={{ fontSize: 20 }} />, path: "/geography" },
    ],
  },
  {
    label: "More",
    items: [
      { text: "Calendar", icon: <CalendarTodayOutlinedIcon sx={{ fontSize: 20 }} />, path: "/calendar" },
      { text: "Help & FAQ", icon: <HelpOutlineOutlinedIcon sx={{ fontSize: 20 }} />, path: "/faq" },
      { text: "Settings", icon: <SettingsOutlinedIcon sx={{ fontSize: 20 }} />, path: "/settings" },
    ],
  },
];

const SideBar = ({ open, handleDrawerClose }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const theme = useTheme();
  const isActive = (path) => location.pathname === path;

  return (
    <Drawer variant="permanent" open={open}>
      {/* Brand Header */}
      <DrawerHeader>
        {open && (
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Box
              sx={{
                width: 28,
                height: 28,
                borderRadius: "7px",
                background: "linear-gradient(135deg, #1A56DB, #3B82F6)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Typography sx={{ color: "#fff", fontFamily: "Outfit", fontWeight: 800, fontSize: "0.8rem", lineHeight: 1 }}>
                N
              </Typography>
            </Box>
            <Typography
              sx={{
                fontFamily: "Outfit",
                fontWeight: 700,
                fontSize: "1.05rem",
                color: "text.primary",
                letterSpacing: "-0.02em",
              }}
            >
              Nex<span style={{ color: theme.palette.primary.main }}>Trade</span>
            </Typography>
          </Box>
        )}
        <IconButton onClick={handleDrawerClose} size="small">
          <ChevronLeftIcon sx={{ fontSize: 18 }} />
        </IconButton>
      </DrawerHeader>

      <Divider />

      {/* Navigation Groups */}
      <Box sx={{ overflowY: "auto", overflowX: "hidden", flexGrow: 1, pt: 1 }}>
        {navGroups.map((group) => (
          <Box key={group.label}>
            {open && (
              <Typography
                sx={{
                  px: 2.5,
                  pt: 1.5,
                  pb: 0.5,
                  fontSize: "0.65rem",
                  fontWeight: 700,
                  letterSpacing: "0.07em",
                  textTransform: "uppercase",
                  color: "text.secondary",
                  fontFamily: "Inter",
                }}
              >
                {group.label}
              </Typography>
            )}
            <List disablePadding>
              {group.items.map((item) => (
                <ListItem key={item.path} disablePadding sx={{ display: "block", position: "relative" }}>
                  <Tooltip title={open ? "" : item.text} placement="right" arrow>
                    <ListItemButton
                      selected={isActive(item.path)}
                      onClick={() => navigate(item.path)}
                      sx={{
                        minHeight: 40,
                        justifyContent: open ? "initial" : "center",
                        px: 1.5,
                        "&.Mui-selected .MuiListItemIcon-root": {
                          color: "primary.main",
                        },
                      }}
                    >
                      {isActive(item.path) && (
                        <Box
                          sx={{
                            position: "absolute",
                            left: 0,
                            top: "50%",
                            transform: "translateY(-50%)",
                            width: "3px",
                            height: "60%",
                            bgcolor: "primary.main",
                            borderRadius: "0 3px 3px 0",
                          }}
                        />
                      )}
                      <ListItemIcon
                        sx={{
                          minWidth: 0,
                          mr: open ? 1.5 : "auto",
                          justifyContent: "center",
                          color: isActive(item.path) ? "primary.main" : "text.secondary",
                          transition: "color 0.15s",
                        }}
                      >
                        {item.icon}
                      </ListItemIcon>
                      <ListItemText
                        primary={item.text}
                        sx={{
                          opacity: open ? 1 : 0,
                          "& .MuiTypography-root": {
                            fontSize: "0.82rem",
                            fontWeight: isActive(item.path) ? 600 : 500,
                            fontFamily: "Inter",
                          },
                        }}
                      />
                      {open && item.badge && (
                        <Chip
                          label={item.badge}
                          size="small"
                          sx={{
                            height: 18,
                            fontSize: "0.62rem",
                            bgcolor: "primary.main",
                            color: "#fff",
                            fontWeight: 700,
                          }}
                        />
                      )}
                    </ListItemButton>
                  </Tooltip>
                </ListItem>
              ))}
            </List>
          </Box>
        ))}
      </Box>

      {/* Footer */}
      {open && (
        <Box
          sx={{
            p: 2,
            borderTop: "1px solid",
            borderColor: "divider",
            display: "flex",
            alignItems: "center",
            gap: 1.5,
          }}
        >
          <Box
            sx={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #1A56DB, #7C3AED)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <Typography sx={{ color: "#fff", fontWeight: 700, fontSize: "0.75rem" }}>AE</Typography>
          </Box>
          <Box sx={{ minWidth: 0 }}>
            <Typography sx={{ fontWeight: 600, fontSize: "0.8rem", lineHeight: 1.2 }}>Ahmed Elsayed</Typography>
            <Typography sx={{ fontSize: "0.68rem", color: "text.secondary" }}>CEO & Admin</Typography>
          </Box>
        </Box>
      )}
    </Drawer>
  );
};

export default SideBar;
