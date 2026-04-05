import React from "react";
import { ResponsiveChoropleth } from "@nivo/geo";
import { Box, useTheme } from "@mui/material";
import { geo } from "./WorldCountries";
import { geoSalesData } from "../../data/globalData";

const Geo = ({ isDashboard = false }) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  return (
    <Box sx={{ height: isDashboard ? "330px" : "72vh" }}>
      <ResponsiveChoropleth
        data={geoSalesData}
        features={geo.features}
        margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
        colors="blues"
        domain={[0, 350000]}
        unknownColor={isDark ? "#1e2a3a" : "#d1d9e0"}
        label="properties.name"
        valueFormat=".2s"
        projectionScale={isDashboard ? 75 : 155}
        projectionTranslation={[0.5, 0.5]}
        projectionRotation={[0, 0, 0]}
        enableGraticule={false}
        borderWidth={0.8}
        borderColor={isDark ? "#2d3a4a" : "#b0bec5"}
        theme={{
          textColor: theme.palette.text.primary,
          fontSize: 11,
          tooltip: {
            container: {
              background: isDark ? "#1E293B" : "#fff",
              color: theme.palette.text.primary,
              fontSize: "11px",
              fontFamily: "Inter",
              border: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)"}`,
              borderRadius: 8,
              boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            },
          },
          legends: {
            text: {
              fontSize: 10,
              fill: theme.palette.text.secondary,
              fontFamily: "Inter",
            },
          },
        }}
        legends={
          isDashboard
            ? []
            : [
                {
                  anchor: "bottom-left",
                  direction: "column",
                  justify: true,
                  translateX: 20,
                  translateY: -20,
                  itemsSpacing: 0,
                  itemWidth: 100,
                  itemHeight: 18,
                  itemDirection: "left-to-right",
                  itemTextColor: theme.palette.text.secondary,
                  itemOpacity: 0.85,
                  symbolSize: 18,
                  effects: [{ on: "hover", style: { itemOpacity: 1 } }],
                },
              ]
        }
      />
    </Box>
  );
};

export default Geo;
