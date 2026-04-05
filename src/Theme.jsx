// NexTrade — Design Tokens (No Glassmorphism)
export const getDesignTokens = (mode) => ({
  palette: {
    mode,
    ...(mode === "light"
      ? {
          primary: { main: "#1A56DB", dark: "#1341A8", light: "#3B82F6", contrastText: "#fff" },
          secondary: { main: "#F59E0B", dark: "#D97706", light: "#FCD34D", contrastText: "#000" },
          success: { main: "#10B981", dark: "#059669", light: "#34D399" },
          error: { main: "#EF4444", dark: "#DC2626", light: "#F87171" },
          warning: { main: "#F59E0B" },
          info: { main: "#0891B2" },
          background: { default: "#EEF2FF", paper: "#FFFFFF" },
          text: { primary: "#1E293B", secondary: "#64748B" },
          divider: "rgba(0,0,0,0.08)",
        }
      : {
          primary: { main: "#3B82F6", dark: "#1A56DB", light: "#60A5FA", contrastText: "#fff" },
          secondary: { main: "#FCD34D", dark: "#F59E0B", light: "#FDE68A", contrastText: "#000" },
          success: { main: "#34D399", dark: "#10B981", light: "#6EE7B7" },
          error: { main: "#F87171", dark: "#EF4444", light: "#FCA5A5" },
          warning: { main: "#FCD34D" },
          info: { main: "#22D3EE" },
          background: { default: "#000000", paper: "#121212" },
          text: { primary: "#F0F6FF", secondary: "#8B949E" },
          divider: "rgba(255,255,255,0.06)",
        }),
  },
  typography: {
    fontFamily: ["Inter", "Outfit", "sans-serif"].join(","),
    h1: { fontFamily: "Outfit", fontSize: "2.25rem", fontWeight: 700 },
    h2: { fontFamily: "Outfit", fontSize: "1.875rem", fontWeight: 700 },
    h3: { fontFamily: "Outfit", fontSize: "1.5rem", fontWeight: 600 },
    h4: { fontFamily: "Outfit", fontSize: "1.25rem", fontWeight: 600 },
    h5: { fontFamily: "Outfit", fontSize: "1.1rem", fontWeight: 600 },
    h6: { fontFamily: "Outfit", fontSize: "0.95rem", fontWeight: 600 },
    body1: { fontFamily: "Inter", fontSize: "0.875rem", lineHeight: 1.6 },
    body2: { fontFamily: "Inter", fontSize: "0.775rem", lineHeight: 1.6 },
    caption: { fontFamily: "Inter", fontSize: "0.7rem" },
  },
  shape: { borderRadius: 10 },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
          boxShadow: mode === "light"
            ? "0px 2px 4px rgba(145, 158, 171, 0.1), 0px 12px 24px -4px rgba(145, 158, 171, 0.05)"
            : "none",
          borderRadius: 12,
          border: mode === "dark" ? "1px solid #222222" : "1px solid transparent",
          padding: 0,
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          "&:not(.MuiMenu-paper):not(.MuiPopover-paper):not(.MuiDialog-paper):not(.MuiDrawer-paper):hover": {
            transform: "translateY(-4px)",
            boxShadow: mode === "light"
              ? "0px 12px 28px -6px rgba(145, 158, 171, 0.25)"
              : "0px 20px 30px -5px rgba(0, 0, 0, 0.8)",
            border: mode === "dark" ? "1px solid rgba(255, 255, 255, 0.12)" : "1px solid transparent",
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          fontWeight: 600,
          borderRadius: 8,
          padding: "7px 18px",
          fontSize: "0.85rem",
          letterSpacing: "0.01em",
          transition: "all 0.18s ease",
          "&:hover": {
            transform: "translateY(-1px)",
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
          },
        },
        containedPrimary: {
          background: mode === "light"
            ? "linear-gradient(135deg, #1A56DB, #3B82F6)"
            : "linear-gradient(135deg, #3B82F6, #60A5FA)",
          boxShadow: "0 2px 8px rgba(26,86,219,0.35)",
          "&:hover": {
            boxShadow: "0 4px 16px rgba(26,86,219,0.45)",
          },
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          border: "none",
          borderRight: mode === "light" ? "1px solid rgba(0,0,0,0.07)" : "1px solid rgba(255,255,255,0.06)",
          backgroundColor: mode === "light" ? "#FFFFFF" : "#000000",
        },
      },
    },
    MuiListItemButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          margin: "2px 10px",
          padding: "9px 14px",
          transition: "all 0.15s ease",
          "&.Mui-selected": {
            backgroundColor: mode === "light" ? "rgba(26,86,219,0.09)" : "rgba(59,130,246,0.12)",
            color: mode === "light" ? "#1A56DB" : "#60A5FA",
            "&:hover": {
              backgroundColor: mode === "light" ? "rgba(26,86,219,0.14)" : "rgba(59,130,246,0.18)",
            },
          },
          "&:hover": {
            backgroundColor: mode === "light" ? "rgba(0,0,0,0.04)" : "rgba(255,255,255,0.04)",
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: mode === "light" ? "#FFFFFF" : "#000000",
          color: mode === "light" ? "#1E293B" : "#F0F6FF",
          boxShadow: "none",
          borderBottom: mode === "light" ? "1px solid rgba(0,0,0,0.07)" : "1px solid rgba(255,255,255,0.06)",
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontFamily: "Inter",
          fontWeight: 600,
          fontSize: "0.7rem",
          borderRadius: 6,
        },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          fontFamily: "Inter",
          fontSize: "0.72rem",
          borderRadius: 6,
          backgroundColor: mode === "light" ? "#1E293B" : "#F0F6FF",
          color: mode === "light" ? "#fff" : "#1E293B",
        },
      },
    },
    MuiTableHead: {
      styleOverrides: {
        root: {
          "& .MuiTableCell-root": {
            fontFamily: "Inter",
            fontWeight: 700,
            fontSize: "0.72rem",
            textTransform: "uppercase",
            letterSpacing: "0.04em",
            color: mode === "light" ? "#64748B" : "#8B949E",
            borderBottom: mode === "light" ? "1px solid rgba(0,0,0,0.07)" : "1px solid rgba(255,255,255,0.06)",
          },
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          fontFamily: "Inter",
          fontSize: "0.82rem",
          borderBottom: mode === "light" ? "1px solid rgba(0,0,0,0.05)" : "1px solid rgba(255,255,255,0.04)",
          padding: "10px 16px",
        },
      },
    },
  },
});
