import React, { useState } from "react";
import {
  Box, Paper, Stack, Typography, useTheme, Collapse, IconButton, Chip,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import Header from "../../components/Header";
import { faqData } from "../../data/globalData";

const categoryColors = {
  Orders:    { bg: "rgba(26,86,219,0.08)",  color: "#1A56DB",  border: "rgba(26,86,219,0.2)" },
  Analytics: { bg: "rgba(16,185,129,0.08)", color: "#10B981",  border: "rgba(16,185,129,0.2)" },
  Customers: { bg: "rgba(245,158,11,0.08)", color: "#F59E0B",  border: "rgba(245,158,11,0.2)" },
  Team:      { bg: "rgba(124,58,237,0.08)", color: "#7C3AED",  border: "rgba(124,58,237,0.2)" },
  Products:  { bg: "rgba(239,68,68,0.08)",  color: "#EF4444",  border: "rgba(239,68,68,0.2)" },
  Account:   { bg: "rgba(8,145,178,0.08)",  color: "#0891B2",  border: "rgba(8,145,178,0.2)" },
};

const CategoryBadge = ({ category }) => {
  const s = categoryColors[category] || categoryColors.Account;
  return (
    <Box sx={{ px: 1, py: 0.3, borderRadius: "5px", fontSize: "0.65rem", fontWeight: 700, fontFamily: "Inter", bgcolor: s.bg, color: s.color, border: `1px solid ${s.border}`, display: "inline-block" }}>
      {category}
    </Box>
  );
};

const FAQ = () => {
  const theme = useTheme();
  const [openId, setOpenId] = useState(null);

  const toggle = (id) => setOpenId((prev) => (prev === id ? null : id));

  const categories = Array.from(new Set(faqData.map((f) => f.category)));

  return (
    <Box sx={{ animation: "fadeInUp 0.35s ease both" }}>
      <Header title="Help & FAQ" subTitle="Frequently asked questions about the NexTrade platform" />

      {/* Category filter pills */}
      <Stack direction="row" gap={1} mb={2.5} flexWrap="wrap">
        {categories.map((cat) => {
          const s = categoryColors[cat] || categoryColors.Account;
          return (
            <Box
              key={cat}
              sx={{
                px: 1.5, py: 0.5, borderRadius: "7px",
                fontSize: "0.72rem", fontWeight: 700,
                border: "1px solid", borderColor: s.border,
                bgcolor: s.bg, color: s.color,
                cursor: "default",
              }}
            >
              {cat}
            </Box>
          );
        })}
      </Stack>

      {/* FAQ Accordion */}
      <Stack gap={1.5}>
        {faqData.map((item) => {
          const isOpen = openId === item.id;
          return (
            <Paper
              key={item.id}
              sx={{
                overflow: "hidden",
                border: isOpen ? "1px solid" : "1px solid",
                borderColor: isOpen ? "primary.main" : "divider",
                transition: "border-color 0.2s",
                p: 0,
              }}
            >
              {/* Question row */}
              <Stack
                direction="row"
                alignItems="center"
                justifyContent="space-between"
                onClick={() => toggle(item.id)}
                sx={{
                  px: 2.5,
                  py: 1.8,
                  cursor: "pointer",
                  userSelect: "none",
                  "&:hover": { bgcolor: "action.hover" },
                  transition: "background 0.15s",
                  gap: 2,
                }}
              >
                <Stack direction="row" alignItems="center" gap={1.5} flexWrap="wrap">
                  <CategoryBadge category={item.category} />
                  <Typography sx={{ fontWeight: 600, fontSize: "0.88rem", lineHeight: 1.3 }}>
                    {item.question}
                  </Typography>
                </Stack>
                <IconButton size="small" sx={{ flexShrink: 0, color: isOpen ? "primary.main" : "text.secondary" }}>
                  {isOpen ? <ExpandLessIcon sx={{ fontSize: 18 }} /> : <ExpandMoreIcon sx={{ fontSize: 18 }} />}
                </IconButton>
              </Stack>

              {/* Answer */}
              <Collapse in={isOpen} timeout={200}>
                <Box
                  sx={{
                    px: 2.5,
                    pb: 2,
                    borderTop: "1px solid",
                    borderColor: "divider",
                    pt: 1.5,
                    bgcolor: (t) =>
                      t.palette.mode === "dark"
                        ? "rgba(59,130,246,0.04)"
                        : "rgba(26,86,219,0.02)",
                  }}
                >
                  <Typography sx={{ fontSize: "0.83rem", color: "text.secondary", lineHeight: 1.7 }}>
                    {item.answer}
                  </Typography>
                </Box>
              </Collapse>
            </Paper>
          );
        })}
      </Stack>
    </Box>
  );
};

export default FAQ;
