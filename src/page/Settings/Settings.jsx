import React, { useState } from "react";
import {
  Box, Paper, Stack, Typography, TextField, Button, Avatar, Divider, Switch, useTheme, IconButton,
} from "@mui/material";
import Header from "../../components/Header";
import SaveOutlinedIcon from "@mui/icons-material/SaveOutlined";
import CameraAltOutlinedIcon from "@mui/icons-material/CameraAltOutlined";
import WarningAmberOutlinedIcon from "@mui/icons-material/WarningAmberOutlined";
import { useData } from "../../context/DataContext";

const Settings = () => {
  const theme = useTheme();
  const { resetDatabase } = useData();
  const [profile, setProfile] = useState({
    firstName: "Ahmed",
    lastName: "Elsayed",
    email: "ceo@nextrade.io",
    phone: "+20 100 001 0001",
    role: "CEO & Admin",
    company: "NexTrade Inc.",
  });

  const [notifications, setNotifications] = useState({
    emailAlerts: true,
    orderUpdates: true,
    newCustomers: false,
    marketing: false,
  });

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleToggle = (name) => {
    setNotifications({ ...notifications, [name]: !notifications[name] });
  };

  return (
    <Box sx={{ animation: "fadeInUp 0.35s ease both" }}>
      <Header title="Settings" subTitle="Manage your profile and platform preferences" />

      <Stack direction={{ xs: "column", lg: "row" }} gap={3}>
        {/* Profile Settings */}
        <Paper sx={{ flexGrow: 1, p: 3 }}>
          <Typography sx={{ fontFamily: "Outfit", fontWeight: 700, fontSize: "1.1rem", mb: 3 }}>
            Profile Information
          </Typography>

          {/* Avatar Section */}
          <Stack direction="row" alignItems="center" gap={3} mb={4}>
            <Box sx={{ position: "relative" }}>
              <Avatar
                sx={{
                  width: 80,
                  height: 80,
                  fontSize: "2rem",
                  fontWeight: 700,
                  bgcolor: "primary.main",
                }}
              >
                {profile.firstName[0]}
                {profile.lastName[0]}
              </Avatar>
              <IconButton
                size="small"
                sx={{
                  position: "absolute",
                  bottom: -4,
                  right: -4,
                  bgcolor: "background.paper",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
                  "&:hover": { bgcolor: "background.paper" },
                }}
              >
                <CameraAltOutlinedIcon sx={{ fontSize: 16, color: "text.primary" }} />
              </IconButton>
            </Box>
            <Box>
              <Typography sx={{ fontWeight: 600, fontSize: "0.9rem" }}>Profile Picture</Typography>
              <Typography sx={{ fontSize: "0.75rem", color: "text.secondary", mt: 0.5, maxWidth: 200 }}>
                Upload a high-res picture in JPG or PNG format. Max size 2MB.
              </Typography>
            </Box>
          </Stack>

          {/* Form Fields */}
          <Stack gap={2.5}>
            <Stack direction={{ xs: "column", sm: "row" }} gap={2.5}>
              <TextField
                fullWidth
                label="First Name"
                name="firstName"
                value={profile.firstName}
                onChange={handleChange}
                size="small"
                InputLabelProps={{ sx: { fontSize: "0.85rem" } }}
                InputProps={{ sx: { fontSize: "0.85rem", fontFamily: "Inter" } }}
              />
              <TextField
                fullWidth
                label="Last Name"
                name="lastName"
                value={profile.lastName}
                onChange={handleChange}
                size="small"
                InputLabelProps={{ sx: { fontSize: "0.85rem" } }}
                InputProps={{ sx: { fontSize: "0.85rem", fontFamily: "Inter" } }}
              />
            </Stack>
            <Stack direction={{ xs: "column", sm: "row" }} gap={2.5}>
              <TextField
                fullWidth
                label="Email Address"
                name="email"
                value={profile.email}
                onChange={handleChange}
                size="small"
                InputLabelProps={{ sx: { fontSize: "0.85rem" } }}
                InputProps={{ sx: { fontSize: "0.85rem", fontFamily: "Inter" } }}
              />
              <TextField
                fullWidth
                label="Phone Number"
                name="phone"
                value={profile.phone}
                onChange={handleChange}
                size="small"
                InputLabelProps={{ sx: { fontSize: "0.85rem" } }}
                InputProps={{ sx: { fontSize: "0.85rem", fontFamily: "Inter" } }}
              />
            </Stack>
            <Stack direction={{ xs: "column", sm: "row" }} gap={2.5}>
              <TextField
                fullWidth
                label="Role"
                name="role"
                value={profile.role}
                onChange={handleChange}
                size="small"
                disabled
                InputLabelProps={{ sx: { fontSize: "0.85rem" } }}
                InputProps={{ sx: { fontSize: "0.85rem", fontFamily: "Inter" } }}
              />
              <TextField
                fullWidth
                label="Company"
                name="company"
                value={profile.company}
                onChange={handleChange}
                size="small"
                InputLabelProps={{ sx: { fontSize: "0.85rem" } }}
                InputProps={{ sx: { fontSize: "0.85rem", fontFamily: "Inter" } }}
              />
            </Stack>
          </Stack>

          <Box sx={{ mt: 4, display: "flex", justifyContent: "flex-end" }}>
            <Button
              variant="contained"
              color="primary"
              startIcon={<SaveOutlinedIcon />}
              sx={{ px: 3 }}
            >
              Save Changes
            </Button>
          </Box>
        </Paper>

        {/* Notifications & Security */}
        <Stack gap={3} sx={{ minWidth: { lg: 350 }, flexShrink: 0 }}>
          <Paper sx={{ p: 3 }}>
            <Typography sx={{ fontFamily: "Outfit", fontWeight: 700, fontSize: "1.1rem", mb: 2 }}>
              Notifications
            </Typography>
            <Stack gap={1.5}>
              {[
                { key: "emailAlerts", label: "Email Alerts", desc: "Receive daily summary emails" },
                { key: "orderUpdates", label: "Order Updates", desc: "Get notified when order statuses change" },
                { key: "newCustomers", label: "New Customers", desc: "Alert me when VIP customers join" },
                { key: "marketing", label: "Marketing", desc: "Receive platform news and updates" },
              ].map((item) => (
                <Stack key={item.key} direction="row" alignItems="center" justifyContent="space-between">
                  <Box>
                    <Typography sx={{ fontWeight: 600, fontSize: "0.85rem" }}>{item.label}</Typography>
                    <Typography sx={{ fontSize: "0.7rem", color: "text.secondary" }}>{item.desc}</Typography>
                  </Box>
                  <Switch
                    checked={notifications[item.key]}
                    onChange={() => handleToggle(item.key)}
                    color="primary"
                    size="small"
                  />
                </Stack>
              ))}
            </Stack>
          </Paper>

          <Paper sx={{ p: 3 }}>
            <Typography sx={{ fontFamily: "Outfit", fontWeight: 700, fontSize: "1.1rem", mb: 2 }}>
              Security
            </Typography>
            <Typography sx={{ fontSize: "0.8rem", color: "text.secondary", mb: 2 }}>
              Ensure your account is using a long, random password to stay secure.
            </Typography>
            <Button variant="outlined" color="primary" fullWidth size="small">
              Change Password
            </Button>
            <Divider sx={{ my: 2.5 }} />
            <Typography sx={{ fontSize: "0.8rem", color: "text.secondary", mb: 2 }}>
              Two-factor authentication adds an extra layer of security.
            </Typography>
            <Button variant="contained" color="secondary" fullWidth size="small" sx={{ boxShadow: "none" }}>
              Enable 2FA
            </Button>
          </Paper>

          {/* Danger Zone */}
          <Paper sx={{ p: 3, border: "1px solid rgba(239, 68, 68, 0.3)", bgcolor: theme.palette.mode === "light" ? "rgba(239, 68, 68, 0.02)" : "rgba(239, 68, 68, 0.05)" }}>
            <Stack direction="row" alignItems="center" gap={1} mb={2}>
              <WarningAmberOutlinedIcon sx={{ color: "#EF4444" }} />
              <Typography sx={{ fontFamily: "Outfit", fontWeight: 700, fontSize: "1.1rem", color: "#EF4444" }}>
                Danger Zone
              </Typography>
            </Stack>
            <Typography sx={{ fontSize: "0.8rem", color: "text.secondary", mb: 2 }}>
              Reset the database to clear all added orders, customers, and products. This will restore the original demo data. 
            </Typography>
            <Button 
              variant="outlined" 
              color="error" 
              fullWidth 
              size="small"
              onClick={resetDatabase}
              sx={{ fontWeight: 700 }}
            >
              Factory Reset Data
            </Button>
          </Paper>
        </Stack>
      </Stack>
    </Box>
  );
};

export default Settings;
