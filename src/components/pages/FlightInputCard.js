import React, { useState } from "react";
import {
  Box,
  Card,
  CardContent,
  FormControl,
  InputAdornment,
  MenuItem,
  Select,
  TextField,
  Button,
  Typography,
  IconButton,
  Popover,
  Autocomplete,
  Popper,
  Snackbar,
  Alert,
} from "@mui/material";
import CircleOutlinedIcon from "@mui/icons-material/CircleOutlined";
import AddLocationAltOutlinedIcon from "@mui/icons-material/AddLocationAltOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward"; // one way
import SwapHorizIcon from "@mui/icons-material/SwapHoriz"; // round trip
import AddIcon from "@mui/icons-material/Add"; // multi-city
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import RemoveCircleOutlineIcon from "@mui/icons-material/RemoveCircleOutline";
import { useDispatch, useSelector } from "react-redux";
import {
  addMultiCity,
  setClassType,
  setTripType,
  updateMultiCity,
  updatePassengers,
  updateOneWayFlight,
  updateRoundTripFlight,
  showSnackbar,
  hideSnackbar,
} from "../../redux/flights/FlightsSlice";
import {
  fetchAirports,
  searchFlights,
  searchFlightsMultiStops,
} from "../../backendApi's/FlightsApi";
import useDebounce from "../../hooks/useDebounce";
import FlightResults from "./FlightResult";

const FlightInputCard = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const dispatch = useDispatch();
  const flightSearch = useSelector((state) => state.Flight);
  const { flightSearchData, loading } = useSelector((state) => state.Flight);
  const snackbar = useSelector((state) => state.Flight.snackbar);

  const handleCloseSnackbar = () => {
    dispatch(hideSnackbar());
  };
  const debouncedFetchAirports = useDebounce((value) => {
    dispatch(fetchAirports(value));
  }, 600);

  // Handle input change for "From"
  const handleFromInput = (event, newInputValue) => {
    if (newInputValue.length > 2) {
      debouncedFetchAirports(newInputValue);
    }
    if (flightSearch.tripType === "oneway") {
      dispatch(updateOneWayFlight({ from: newInputValue }));
    } else {
      dispatch(updateRoundTripFlight({ from: newInputValue }));
    }
  };
  // Handle input change for "to"
  const handleToInput = (event, newInputValue) => {
    if (newInputValue.length > 2) {
      debouncedFetchAirports(newInputValue);
    }
    if (flightSearch.tripType === "oneway") {
      dispatch(updateOneWayFlight({ to: newInputValue }));
    } else {
      dispatch(updateRoundTripFlight({ to: newInputValue }));
    }
  };

  const handleTripChange = (event) => {
    dispatch(setTripType(event.target.value));
  };

  const handleClassChange = (event) => {
    dispatch(setClassType(event.target.value));
  };

  const handleAddCity = () => {
    dispatch(addMultiCity());
  };

  // Passenger selector
  const handlePassengerClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handlePassengerClose = () => {
    setAnchorEl(null);
  };

  const handlePassengerChange = (type, delta) => {
    const newValue = Math.max(0, flightSearch.passengers[type] + delta);
    dispatch(updatePassengers({ [type]: newValue }));
  };

  const handleMultiCityChange = (index, field, value) => {
    dispatch(updateMultiCity({ index, field, value }));
  };

  const handleOneWayChange = (field, value) => {
    dispatch(updateOneWayFlight({ [field]: value }));
  };

  const handleRoundTripChange = (field, value, isReturn = false) => {
    if (isReturn) {
      dispatch(updateRoundTripFlight({ returnDate: value }));
    } else {
      dispatch(updateRoundTripFlight({ [field]: value }));
    }
  };

  const handleExplore = () => {
    let errorMsg = "";
    console.log("ENV test:", process.env.REACT_APP_RAPIDAPI_KEY);

    if (flightSearch.tripType === "oneway") {
      if (!flightSearch.oneWay.from || !flightSearch.oneWay.to) {
        errorMsg = "Please enter both origin and destination.";
      } else if (!flightSearch.oneWay.date) {
        errorMsg = "Please select a departure date.";
      }
    }

    if (flightSearch.tripType === "round") {
      if (!flightSearch.roundTrip.from || !flightSearch.roundTrip.to) {
        errorMsg = "Please enter both origin and destination.";
      } else if (
        !flightSearch.roundTrip.departureDate ||
        !flightSearch.roundTrip.returnDate
      ) {
        errorMsg = "Please select both departure and return dates.";
      }
    }

    if (flightSearch.tripType === "multi") {
      const invalidCity = flightSearch.multiCities.find(
        (city) => !city.from || !city.to || !city.date
      );
      if (invalidCity) {
        errorMsg = "Please fill all fields for each multi-city flight.";
      }
    }

    if (errorMsg) {
      dispatch(showSnackbar({ message: errorMsg, severity: "error" }));
      return;
    }

    //If valid → proceed
    dispatch(
      showSnackbar({ message: "Fetching flights...", severity: "success" })
    );

    // TODO: dispatch search API call
    if (flightSearch.tripType === "multi") {
      const legs = flightSearch.multiCities.map((c) => ({
        origin: c.fromCode,
        originEntityId: c.fromEntity,
        destination: c.toCode,
        destinationEntityId: c.toEntity,
        date: c.date,
      }));

      dispatch(
        searchFlightsMultiStops({
          legs,
          cabinClass: flightSearch.classType,
          adults: flightSearch.passengers.adults,
        })
      );
    } else {
      dispatch(
        searchFlights({
          originSkyId: flightSearch.oneWay.fromCode,
          destinationSkyId: flightSearch.oneWay.toCode,
          originEntityId: flightSearch.oneWay.fromEntity,
          destinationEntityId: flightSearch.oneWay.toEntity,
          date:
            flightSearch.tripType === "oneway"
              ? flightSearch.oneWay.date
              : flightSearch.roundTrip.departureDate,
          cabinClass: flightSearch.classType,
          adults: flightSearch.passengers.adults,
        })
      );
    }
  };

  const passengerSummary = `${flightSearch.passengers.adults} Adults, ${
    flightSearch.passengers.children
  } Children, ${
    flightSearch.passengers.infantSeat + flightSearch.passengers.infantLap
  } Infants`;

  return (
    <>
      <Box
        sx={{
          position: "relative",
          justifyContent: "center",
        }}
      >
        <Card sx={{ width: "100%", position: "relative" }}>
          <CardContent>
            {/* Trip Type, Passenger Selector, Class Selector */}
            <Box sx={{ display: "flex", gap: 3, mb: 3, flexWrap: "wrap" }}>
              {/* Trip Type */}
              <FormControl sx={{ minWidth: 120 }}>
                <Select
                  value={flightSearch.tripType}
                  onChange={handleTripChange}
                  variant="standard"
                  sx={{
                    "&::before": { borderBottom: "none" },
                    "&::after": { borderBottom: "none" },
                    "& .MuiSelect-select": {
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      color: "#666",
                    },
                  }}
                >
                  <MenuItem value="oneway">
                    <ArrowForwardIcon
                      fontSize="small"
                      style={{ marginRight: 6 }}
                    />
                    One Way
                  </MenuItem>
                  <MenuItem value="round">
                    <SwapHorizIcon
                      fontSize="small"
                      style={{ marginRight: 6 }}
                    />
                    Round Trip
                  </MenuItem>
                  <MenuItem value="multi">
                    <AddIcon fontSize="small" style={{ marginRight: 6 }} />
                    Multi-City
                  </MenuItem>
                </Select>
              </FormControl>

              {/* Passenger Selector */}
              <FormControl sx={{ minWidth: 200 }}>
                <TextField
                  variant="standard"
                  value={passengerSummary}
                  onClick={handlePassengerClick}
                  InputProps={{
                    readOnly: true,
                    disableUnderline: true, // disables underline in InputProps
                  }}
                  sx={{
                    "& .MuiInputBase-input": {
                      color: "#666",
                    },
                  }}
                />

                <Popover
                  sx={{
                    "&::before": { borderBottom: "none" },
                    "&::after": { borderBottom: "none" },
                    "& .MuiSelect-select": {
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      color: "#666",
                    },
                  }}
                  open={open}
                  anchorEl={anchorEl}
                  onClose={handlePassengerClose}
                  anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
                >
                  <Box sx={{ p: 2, minWidth: 250 }}>
                    {[
                      { label: "Adults", key: "adults" },
                      { label: "Children (2–11)", key: "children" },
                      { label: "Infants (In seat)", key: "infantSeat" },
                      { label: "Infants (On lap)", key: "infantLap" },
                    ].map((item) => (
                      <Box
                        key={item.key}
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          mb: 1,
                        }}
                      >
                        <Typography>{item.label}</Typography>
                        <Box
                          sx={{ display: "flex", alignItems: "center", gap: 1 }}
                        >
                          <IconButton
                            size="small"
                            onClick={() => handlePassengerChange(item.key, -1)}
                          >
                            <RemoveCircleOutlineIcon />
                          </IconButton>
                          <Typography>
                            {flightSearch.passengers[item.key]}
                          </Typography>
                          <IconButton
                            size="small"
                            onClick={() => handlePassengerChange(item.key, 1)}
                          >
                            <AddCircleOutlineIcon />
                          </IconButton>
                        </Box>
                      </Box>
                    ))}
                  </Box>
                </Popover>
              </FormControl>

              {/* Class Selector */}
              <FormControl sx={{ minWidth: 100 }}>
                <Select
                  value={flightSearch.classType}
                  onChange={handleClassChange}
                  variant="standard"
                  sx={{
                    "&::before": { borderBottom: "none" },
                    "&::after": { borderBottom: "none" },
                    "& .MuiSelect-select": {
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      color: "#666",
                    },
                  }}
                >
                  <MenuItem value="economy">Economy</MenuItem>
                  <MenuItem value="premium">Premium Economy</MenuItem>
                  <MenuItem value="business">Business</MenuItem>
                  <MenuItem value="first">First Class</MenuItem>
                </Select>
              </FormControl>
            </Box>

            {/* Inputs (one way / round trip / multi) */}
            {(flightSearch.tripType === "oneway" ||
              flightSearch.tripType === "round") && (
              <Box
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  gap: 2,
                }}
              >
                <Autocomplete
                  sx={{ flex: 1, minWidth: 150 }}
                  freeSolo
                  options={flightSearchData.map((item) => ({
                    label: item.presentation?.suggestionTitle,
                    value: item.navigation?.localizedName,
                    code: item.navigation?.relevantFlightParams?.skyId,
                  }))}
                  loading={loading}
                  onInputChange={handleFromInput}
                  onChange={(event, newValue) => {
                    if (newValue) {
                      if (flightSearch.tripType === "oneway") {
                        dispatch(updateOneWayFlight({ from: newValue.value }));
                      } else {
                        dispatch(
                          updateRoundTripFlight({ from: newValue.value })
                        );
                      }
                    }
                  }}
                  PopperComponent={(props) => (
                    <Popper
                      {...props}
                      placement="bottom-start"
                      modifiers={[
                        {
                          name: "flip",
                          enabled: false,
                        },
                      ]}
                    />
                  )}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      placeholder="Where From?"
                      variant="outlined"
                      sx={{ flex: 1, minWidth: 150 }}
                      InputProps={{
                        ...params.InputProps,
                        startAdornment: (
                          <InputAdornment position="start">
                            <CircleOutlinedIcon fontSize="small" />
                          </InputAdornment>
                        ),
                        endAdornment: <>{params.InputProps.endAdornment}</>,
                      }}
                    />
                  )}
                />

                <Autocomplete
                  sx={{ flex: 1, minWidth: 150 }}
                  freeSolo
                  options={flightSearchData.map((item) => ({
                    label: item.presentation?.suggestionTitle,
                    value: item.navigation?.localizedName,
                    code: item.navigation?.relevantFlightParams?.skyId,
                  }))}
                  loading={loading}
                  onInputChange={handleToInput}
                  onChange={(e, newValue) => {
                    if (newValue) {
                      if (flightSearch.tripType === "oneway") {
                        dispatch(updateOneWayFlight({ to: newValue.value }));
                      } else {
                        dispatch(updateRoundTripFlight({ to: newValue.value }));
                      }
                    }
                  }}
                  PopperComponent={(props) => (
                    <Popper
                      {...props}
                      placement="bottom-start"
                      modifiers={[{ name: "flip", enabled: false }]}
                    />
                  )}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      placeholder="Where To?"
                      variant="outlined"
                      sx={{ flex: 1, minWidth: 150 }}
                      InputProps={{
                        ...params.InputProps,
                        startAdornment: (
                          <InputAdornment position="start">
                            <AddLocationAltOutlinedIcon fontSize="small" />
                          </InputAdornment>
                        ),
                        endAdornment: <>{params.InputProps.endAdornment}</>,
                      }}
                    />
                  )}
                />

                <TextField
                  type="date"
                  value={
                    flightSearch.tripType === "oneway"
                      ? flightSearch.oneWay.date
                      : flightSearch.roundTrip.departureDate
                  }
                  onChange={(e) =>
                    flightSearch.tripType === "oneway"
                      ? handleOneWayChange("date", e.target.value)
                      : handleRoundTripChange("departureDate", e.target.value)
                  }
                  sx={{ flex: 1, minWidth: 150 }}
                />

                {flightSearch.tripType === "round" && (
                  <TextField
                    type="date"
                    value={flightSearch.roundTrip.returnDate}
                    onChange={(e) =>
                      handleRoundTripChange("returnDate", e.target.value, true)
                    }
                    sx={{ flex: 1, minWidth: 150 }}
                  />
                )}
              </Box>
            )}

            {/* MULTI-CITY */}
            {flightSearch.tripType === "multi" && (
              <Box>
                {flightSearch.multiCities.map((city, index) => (
                  <Box
                    key={index}
                    sx={{
                      display: "flex",
                      flexDirection: { xs: "column", sm: "row" },
                      gap: 2,
                      mt: 2,
                    }}
                  >
                    <Autocomplete
                      sx={{ flex: 1, minWidth: 150 }}
                      freeSolo
                      options={flightSearchData.map((item) => ({
                        label: item.presentation?.suggestionTitle,
                        value: item.navigation?.localizedName,
                        code: item.navigation?.relevantFlightParams?.skyId,
                      }))}
                      loading={loading}
                      inputValue={city.from}
                      onInputChange={(e, newInputValue) => {
                        if (newInputValue.length > 2) {
                          debouncedFetchAirports(newInputValue);
                        }
                        dispatch(
                          updateMultiCity({
                            index,
                            field: "from",
                            value: newInputValue,
                          })
                        );
                      }}
                      onChange={(e, newValue) => {
                        if (newValue) {
                          dispatch(
                            updateMultiCity({
                              index,
                              field: "from",
                              value: newValue.value,
                            })
                          );
                        }
                      }}
                      PopperComponent={(props) => (
                        <Popper
                          {...props}
                          placement="bottom-start"
                          modifiers={[
                            {
                              name: "flip",
                              enabled: false,
                            },
                          ]}
                        />
                      )}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          placeholder="Where From?"
                          InputProps={{
                            ...params.InputProps,
                            startAdornment: (
                              <InputAdornment position="start">
                                <CircleOutlinedIcon fontSize="small" />
                              </InputAdornment>
                            ),
                            endAdornment: <>{params.InputProps.endAdornment}</>,
                          }}
                        />
                      )}
                    />

                    <Autocomplete
                      sx={{ flex: 1, minWidth: 150 }}
                      freeSolo
                      options={flightSearchData.map((item) => ({
                        label: item.presentation?.suggestionTitle,
                        value: item.navigation?.localizedName,
                        code: item.navigation?.relevantFlightParams?.skyId,
                      }))}
                      loading={loading}
                      inputValue={city.to}
                      onInputChange={(e, newInputValue) => {
                        if (newInputValue.length > 2) {
                          debouncedFetchAirports(newInputValue);
                        }
                        dispatch(
                          updateMultiCity({
                            index,
                            field: "to",
                            value: newInputValue,
                          })
                        );
                      }}
                      onChange={(e, newValue) => {
                        if (newValue) {
                          dispatch(
                            updateMultiCity({
                              index,
                              field: "to",
                              value: newValue.value,
                            })
                          );
                        }
                      }}
                      PopperComponent={(props) => (
                        <Popper
                          {...props}
                          placement="bottom-start"
                          modifiers={[{ name: "flip", enabled: false }]}
                        />
                      )}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          placeholder="Where To?"
                          variant="outlined"
                          sx={{ flex: 1, minWidth: 150 }}
                          InputProps={{
                            ...params.InputProps,
                            startAdornment: (
                              <InputAdornment position="start">
                                <AddLocationAltOutlinedIcon fontSize="small" />
                              </InputAdornment>
                            ),
                            endAdornment: <>{params.InputProps.endAdornment}</>,
                          }}
                        />
                      )}
                    />

                    <TextField
                      type="date"
                      value={city.date}
                      onChange={(e) =>
                        handleMultiCityChange(index, "date", e.target.value)
                      }
                      sx={{ flex: 1, minWidth: 150 }}
                    />
                  </Box>
                ))}
                <Button
                  variant="contained"
                  sx={{ mt: 2 }}
                  onClick={handleAddCity}
                >
                  + Add Flight
                </Button>
              </Box>
            )}
          </CardContent>
        </Card>

        {/* Explore Button */}
        <Button
          onClick={handleExplore}
          variant="contained"
          sx={{
            position: "absolute",
            bottom: -25,
            left: "50%",
            transform: "translateX(-50%)",
            borderRadius: "50px",
            px: 4,
            py: 1.2,
            backgroundColor: "#1a73e8",
            textTransform: "none",
            fontWeight: "bold",
            boxShadow: "0px 4px 12px rgba(0,0,0,0.2)",
            "&:hover": { backgroundColor: "#1558b0" },
          }}
        >
          Explore
        </Button>
      </Box>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          elevation={6}
          variant="filled"
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
      <Box sx={{ paddingTop: "3%" }}>
        <FlightResults />
      </Box>
    </>
  );
};

export default FlightInputCard;
