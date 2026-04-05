import React from "react";
import {
  Box, Paper, Stack, Typography, useTheme, LinearProgress, Chip,
} from "@mui/material";
import Header from "../../components/Header";
import { teamMembers } from "../../data/globalData";

const departmentColors = {
  Executive:    "#1A56DB",
  Product:      "#7C3AED",
  Engineering:  "#10B981",
  Design:       "#F59E0B",
  Marketing:    "#EC4899",
  Analytics:    "#0891B2",
  Support:      "#84CC16",
  Sales:        "#14B8A6",
  Finance:      "#8B5CF6",
};

const PerformanceBar = ({ score }) => {
  const color = score >= 95 ? "#10B981" : score >= 85 ? "#1A56DB" : "#F59E0B";
  return (
    <Box>
      <Stack direction="row" justifyContent="space-between" mb={0.4}>
        <Typography sx={{ fontSize: "0.65rem", color: "text.secondary" }}>Performance</Typography>
        <Typography sx={{ fontSize: "0.65rem", fontWeight: 700, color }}>{score}%</Typography>
      </Stack>
      <LinearProgress
        variant="determinate"
        value={score}
        sx={{
          height: 4,
          borderRadius: 2,
          bgcolor: "rgba(0,0,0,0.05)",
          "& .MuiLinearProgress-bar": { borderRadius: 2, bgcolor: color },
        }}
      />
    </Box>
  );
};

const Team = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  const departments = Array.from(new Set(teamMembers.map((m) => m.department)));

  return (
    <Box sx={{ animation: "fadeInUp 0.35s ease both" }}>
      <Header title="Team" subTitle={`${teamMembers.length} members across ${departments.length} departments`} />

      {/* Department summary */}
      <Stack direction="row" gap={1} mb={2.5} flexWrap="wrap">
        {departments.map((dept) => {
          const count = teamMembers.filter((m) => m.department === dept).length;
          const color = departmentColors[dept] || "#1A56DB";
          return (
            <Box
              key={dept}
              sx={{
                px: 1.5, py: 0.6, borderRadius: "7px",
                border: "1px solid",
                borderColor: `${color}30`,
                bgcolor: `${color}10`,
                display: "flex", alignItems: "center", gap: 0.8,
              }}
            >
              <Typography sx={{ fontSize: "0.72rem", fontWeight: 600, color }}>{dept}</Typography>
              <Box sx={{ width: 18, height: 18, borderRadius: "50%", bgcolor: color, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Typography sx={{ color: "#fff", fontWeight: 700, fontSize: "0.58rem" }}>{count}</Typography>
              </Box>
            </Box>
          );
        })}
      </Stack>

      {/* Cards Grid */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
          gap: 2,
        }}
      >
        {teamMembers.map((member) => {
          const deptColor = departmentColors[member.department] || "#1A56DB";
          return (
            <Paper
              key={member.id}
              className="kpi-card"
              sx={{
                p: 2,
                display: "flex",
                flexDirection: "column",
                gap: 1.5,
                borderTop: `3px solid ${deptColor}`,
              }}
            >
              {/* Avatar + Name */}
              <Stack direction="row" gap={1.5} alignItems="center">
                <Box
                  sx={{
                    width: 44,
                    height: 44,
                    borderRadius: "50%",
                    background: `linear-gradient(135deg, ${deptColor}, ${deptColor}88)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Typography sx={{ color: "#fff", fontWeight: 800, fontSize: "0.85rem" }}>
                    {member.avatar}
                  </Typography>
                </Box>
                <Box sx={{ minWidth: 0 }}>
                  <Typography sx={{ fontWeight: 700, fontSize: "0.88rem", lineHeight: 1.2 }}>
                    {member.name}
                  </Typography>
                  <Typography sx={{ fontSize: "0.7rem", color: "text.secondary", mt: 0.2 }}>
                    {member.role}
                  </Typography>
                </Box>
              </Stack>

              {/* Department */}
              <Box
                sx={{
                  px: 1, py: 0.3, borderRadius: "5px",
                  bgcolor: `${deptColor}12`,
                  border: `1px solid ${deptColor}25`,
                  display: "inline-block",
                  alignSelf: "flex-start",
                }}
              >
                <Typography sx={{ fontSize: "0.62rem", fontWeight: 700, color: deptColor }}>
                  {member.department}
                </Typography>
              </Box>

              {/* Performance */}
              <PerformanceBar score={member.performance} />

              {/* Contact */}
              <Box sx={{ pt: 0.5, borderTop: "1px solid", borderColor: "divider" }}>
                <Typography sx={{ fontSize: "0.68rem", color: "text.secondary" }} noWrap>
                  {member.email}
                </Typography>
                <Typography sx={{ fontSize: "0.67rem", color: "text.secondary", mt: 0.3 }}>
                  Joined {member.joinDate}
                </Typography>
              </Box>
            </Paper>
          );
        })}
      </Box>
    </Box>
  );
};

export default Team;
