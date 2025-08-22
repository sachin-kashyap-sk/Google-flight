import React from "react";
import { Box } from "@mui/material";
import FlightInputCard from "./FlightInputCard";

const Flights = () => {
  return (
    <>
      <Box
        sx={{
          position: "relative",
          width: "100%",
        }}
      >
        <img
          src="https://www.gstatic.com/travel-frontend/animation/hero/flights_nc_4.svg"
          alt="Flights"
          style={{ width: "100%", height: "auto", display: "block" }}
        />
        <Box
          sx={{
            position: "absolute",
            top: "70%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            textAlign: "center",
            color: "#000",
          }}
        >
          <p
            style={{
              fontSize: "clamp(2rem, 5vw, 4rem)",
              fontWeight: "200",
              marginBottom: "1rem",
            }}
          >
            Flights
          </p>
        </Box>
      </Box>
      <Box sx={{ mt: { xs: 4, sm: 8 } }}>
        <FlightInputCard />
      </Box>
    </>
  );
};

export default Flights;
