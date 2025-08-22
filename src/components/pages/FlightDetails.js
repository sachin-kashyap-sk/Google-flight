import React from "react";
import { useSelector } from "react-redux";
import { Box, Typography, CircularProgress, Divider } from "@mui/material";

const FlightDetails = ({ itineraryId }) => {
  const { details } = useSelector((state) => state.Flight);
  const detailData = details[itineraryId];

  if (!detailData) {
    return (
      <Box textAlign="center" py={2}>
        <CircularProgress size={20} />
        <Typography variant="body2">Fetching details...</Typography>
      </Box>
    );
  }

  const { data } = detailData;

  return (
    <Box>
      <Typography variant="h6" gutterBottom>
        Flight Details
      </Typography>

      {data?.legs?.map((leg, index) => (
        <Box key={leg.id} mb={2}>
          <Typography variant="subtitle1">
            {leg.origin?.name} ({leg.origin?.displayCode}) →{" "}
            {leg.destination?.name} ({leg.destination?.displayCode})
          </Typography>
          <Typography variant="body2">
            Departure: {new Date(leg.departure).toLocaleString()}
          </Typography>
          <Typography variant="body2">
            Arrival: {new Date(leg.arrival).toLocaleString()}
          </Typography>
          <Typography variant="body2">
            Duration: {Math.floor(leg.durationInMinutes / 60)}h{" "}
            {leg.durationInMinutes % 60}m
          </Typography>
          <Divider sx={{ mt: 1 }} />
        </Box>
      ))}

      {data?.price && (
        <Typography variant="subtitle1" fontWeight="bold">
          Final Price: {data.price.formatted}
        </Typography>
      )}
    </Box>
  );
};

export default FlightDetails;
