import React from "react";
import { Box, Paper, Stack, Typography } from "@mui/material";
import Geo from "./Geo";
import Header from "../../components/Header";

const Geography = () => {
  const regions = [
    { label: "Egypt", value: "$312,400", color: "#1A56DB" },
    { label: "Saudi Arabia", value: "$198,600", color: "#3B82F6" },
    { label: "UAE", value: "$142,300", color: "#60A5FA" },
    { label: "Kuwait", value: "$74,500", color: "#93C5FD" },
    { label: "Jordan", value: "$41,200", color: "#BFDBFE" },
    { label: "Others", value: "$85,800", color: "#DBEAFE" },
  ];

  return (
    <Box sx={{ animation: "fadeInUp 0.35s ease both" }}>
      <Header title="Sales Geography" subTitle="Revenue distribution by country — NexTrade 2024" />
      <Stack direction="row" gap={2} flexWrap="wrap">
        <Paper sx={{ flexGrow: 1, minWidth: 320, p: 0, overflow: "hidden" }}>
          <Box sx={{ px: 2.5, pt: 2, pb: 0.5 }}>
            <Typography sx={{ fontFamily: "Outfit", fontWeight: 700, fontSize: "1rem" }}>
              Geographic Revenue Map
            </Typography>
            <Typography sx={{ fontSize: "0.7rem", color: "text.secondary" }}>
              Darker blue = higher revenue · Hover over countries for details
            </Typography>
          </Box>
          <Geo />
        </Paper>

        {/* Top regions */}
        <Paper sx={{ minWidth: 200, width: 220, flexShrink: 0, p: 2.5 }}>
          <Typography sx={{ fontFamily: "Outfit", fontWeight: 700, fontSize: "0.9rem", mb: 1.5 }}>
            Top Markets
          </Typography>
          {regions.map((r, i) => (
            <Box key={r.label} mb={1.8}>
              <Stack direction="row" justifyContent="space-between" mb={0.5}>
                <Stack direction="row" alignItems="center" gap={0.8}>
                  <Box sx={{ width: 9, height: 9, borderRadius: "50%", bgcolor: "#1A56DB", opacity: 1 - i * 0.12 }} />
                  <Typography sx={{ fontSize: "0.78rem", fontWeight: 600 }}>{r.label}</Typography>
                </Stack>
                <Typography sx={{ fontSize: "0.75rem", fontWeight: 700, color: "primary.main" }}>{r.value}</Typography>
              </Stack>
              <Box sx={{ height: 4, borderRadius: 2, bgcolor: "action.hover" }}>
                <Box
                  sx={{
                    height: "100%",
                    width: `${100 - i * 14}%`,
                    bgcolor: "#1A56DB",
                    opacity: 1 - i * 0.12,
                    borderRadius: 2,
                  }}
                />
              </Box>
            </Box>
          ))}
        </Paper>
      </Stack>
    </Box>
  );
};

export default Geography;
