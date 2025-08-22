import React from "react";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Box,
  CircularProgress,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { useDispatch, useSelector } from "react-redux";
import FlightDetails from "./FlightDetails";
import { fetchFlightDetails } from "../../backendApi's/FlightsApi";

const FlightResults = () => {
  const dispatch = useDispatch();
  const { results, details, loading } = useSelector((state) => state.Flight);

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" mt={4}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box mt={2}>
      {results.map((itinerary) => {
        const firstLeg = itinerary.legs[0];
        const airline = firstLeg?.carriers?.marketing?.[0];

        return (
          <Accordion
            key={itinerary.id}
            onChange={(_, expanded) => {
              if (expanded && !details[itinerary.id]) {
                dispatch(fetchFlightDetails(itinerary.id));
              }
            }}
          >
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Box display="flex" width="100%" alignItems="center">
                {airline?.logoUrl && (
                  <img
                    src={airline.logoUrl}
                    alt={airline.name}
                    width={30}
                    style={{ marginRight: 8 }}
                  />
                )}
                <Typography>
                  {firstLeg?.origin?.displayCode} →{" "}
                  {firstLeg?.destination?.displayCode}
                </Typography>
                <Typography sx={{ marginLeft: "auto", fontWeight: "bold" }}>
                  {itinerary.price?.formatted}
                </Typography>
              </Box>
            </AccordionSummary>
            <AccordionDetails>
              <FlightDetails itineraryId={itinerary.id} />
            </AccordionDetails>
          </Accordion>
        );
      })}
    </Box>
  );
};

export default FlightResults;
