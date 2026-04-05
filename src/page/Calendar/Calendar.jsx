import React, { useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import { formatDate } from "@fullcalendar/core";
import { Box, Paper, Stack, Typography, useTheme } from "@mui/material";
import Header from "../../components/Header";
const seedEvents = [
  { id: "1", title: "Q4 Sales Review", start: "2024-11-04", allDay: true },
  { id: "2", title: "Team All-Hands", start: "2024-11-11", allDay: true },
  { id: "3", title: "Black Friday Campaign Launch", start: "2024-11-29", allDay: true },
  { id: "4", title: "Investor Call", start: "2024-11-18T10:00:00", end: "2024-11-18T11:30:00" },
  { id: "5", title: "Product Roadmap Review", start: "2024-11-25T14:00:00", end: "2024-11-25T15:00:00" },
  { id: "6", title: "December Promotions Planning", start: "2024-12-02", allDay: true },
  { id: "7", title: "Year-End Report Deadline", start: "2024-12-31", allDay: true },
];

let eventGuid = 100;
function createEventId() {
  return String(eventGuid++);
}

const Calendar = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const [currentEvents, setCurrentEvents] = useState([]);

  const handleDateSelect = (selectInfo) => {
    const title = prompt("Enter event title:");
    selectInfo.view.calendar.unselect();
    if (title) {
      selectInfo.view.calendar.addEvent({
        id: createEventId(),
        title,
        start: selectInfo.startStr,
        end: selectInfo.endStr,
        allDay: selectInfo.allDay,
      });
    }
  };

  const handleEventClick = (clickInfo) => {
    if (confirm(`Delete event: "${clickInfo.event.title}"?`)) {
      clickInfo.event.remove();
    }
  };

  return (
    <Box sx={{ animation: "fadeInUp 0.35s ease both" }}>
      <Header title="Calendar" subTitle="Manage events and schedule NexTrade activities" />

      <Stack direction={{ xs: "column", md: "row" }} gap={2}>
        <Paper
          sx={{
            p: 2,
            minWidth: 200,
            maxWidth: { md: 220 },
            flexShrink: 0,
          }}
        >
          <Typography sx={{ fontFamily: "Outfit", fontWeight: 700, fontSize: "0.9rem", mb: 1.5 }}>
            Upcoming Events
          </Typography>
          {currentEvents.length === 0 ? (
            <Typography sx={{ fontSize: "0.75rem", color: "text.secondary" }}>
              No events yet. Click on the calendar to add one.
            </Typography>
          ) : (
            <Stack gap={1}>
              {currentEvents.slice(0, 8).map((event) => (
                <Box
                  key={event.id}
                  sx={{
                    p: 1,
                    borderRadius: "7px",
                    bgcolor: isDark ? "rgba(59,130,246,0.08)" : "rgba(26,86,219,0.06)",
                    border: "1px solid",
                    borderColor: isDark ? "rgba(59,130,246,0.15)" : "rgba(26,86,219,0.12)",
                  }}
                >
                  <Typography sx={{ fontWeight: 600, fontSize: "0.75rem", lineHeight: 1.2, color: "primary.main" }}>
                    {event.title}
                  </Typography>
                  <Typography sx={{ fontSize: "0.65rem", color: "text.secondary", mt: 0.3 }}>
                    {formatDate(event.start, { month: "short", day: "numeric", year: "numeric" })}
                  </Typography>
                </Box>
              ))}
            </Stack>
          )}
        </Paper>

        {/* Calendar */}
        <Paper
          sx={{
            flexGrow: 1,
            overflow: "hidden",
            p: 1.5,
            "& .fc": {
              fontFamily: "Inter, sans-serif",
              fontSize: "0.82rem",
            },
            "& .fc-toolbar-title": {
              fontFamily: "Outfit",
              fontWeight: 700,
              fontSize: "1rem !important",
              color: theme.palette.text.primary,
            },
            "& .fc-button": {
              fontFamily: "Inter",
              fontWeight: 600,
              fontSize: "0.75rem",
              textTransform: "capitalize",
              padding: "5px 12px",
              borderRadius: "7px !important",
              background: isDark ? "rgba(59,130,246,0.15)" : "rgba(26,86,219,0.08)",
              border: "1px solid",
              borderColor: isDark ? "rgba(59,130,246,0.25)" : "rgba(26,86,219,0.18)",
              color: theme.palette.primary.main,
              "&:hover": {
                background: isDark ? "rgba(59,130,246,0.25)" : "rgba(26,86,219,0.14)",
                borderColor: theme.palette.primary.main,
              },
              "&.fc-button-active": {
                background: `${theme.palette.primary.main} !important`,
                borderColor: `${theme.palette.primary.main} !important`,
                color: "#fff !important",
              },
            },
            "& .fc-daygrid-day-number, & .fc-col-header-cell-cushion": {
              color: theme.palette.text.secondary,
              fontSize: "0.78rem",
              fontWeight: 600,
            },
            "& .fc-day-today": {
              bgcolor: isDark
                ? "rgba(59,130,246,0.07) !important"
                : "rgba(26,86,219,0.05) !important",
            },
            "& .fc-event": {
              borderRadius: "5px",
              border: "none",
              background: theme.palette.primary.main,
              fontSize: "0.72rem",
              fontWeight: 600,
              padding: "1px 4px",
            },
            "& .fc-scrollgrid": {
              border: "none",
            },
            "& .fc-scrollgrid-sync-table td, & .fc-scrollgrid-sync-table th": {
              borderColor: theme.palette.divider,
            },
            "& .fc-theme-standard td, & .fc-theme-standard th, & .fc-theme-standard .fc-scrollgrid": {
              borderColor: theme.palette.divider,
            },
          }}
        >
          <FullCalendar
            plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
            headerToolbar={{
              left: "prev,next today",
              center: "title",
              right: "dayGridMonth,timeGridWeek,timeGridDay",
            }}
            initialView="dayGridMonth"
            initialEvents={seedEvents}
            editable
            selectable
            selectMirror
            dayMaxEvents
            weekends
            select={handleDateSelect}
            eventClick={handleEventClick}
            eventsSet={setCurrentEvents}
            height="auto"
          />
        </Paper>
      </Stack>
    </Box>
  );
};

export default Calendar;
