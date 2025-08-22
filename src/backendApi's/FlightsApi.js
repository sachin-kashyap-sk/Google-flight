import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchAirports = createAsyncThunk(
  "airports/fetchAirports",
  async (query, { rejectWithValue }) => {
    if (!query) return [];
    try {
      const response = await axios.get(
        "https://sky-scrapper.p.rapidapi.com/api/v1/flights/searchAirport",
        {
          params: { query, locale: "en-US" },
          headers: {
            "x-rapidapi-key": process.env.REACT_APP_RAPIDAPI_KEY,
            "x-rapidapi-host": "sky-scrapper.p.rapidapi.com",
          },
        }
      );
      return response.data?.data || [];
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

export const searchFlights = createAsyncThunk(
  "flights/searchFlights",
  async (
    {
      originSkyId,
      destinationSkyId,
      originEntityId,
      destinationEntityId,
      date,
      cabinClass,
      adults,
    },
    thunkAPI
  ) => {
    try {
      const response = await axios.get(
        "https://sky-scrapper.p.rapidapi.com/api/v1/flights/searchFlights",
        {
          params: {
            originSkyId,
            destinationSkyId,
            originEntityId,
            destinationEntityId,
            date,
            cabinClass,
            adults,
            sortBy: "best",
            currency: "USD",
            market: "en-US",
            countryCode: "US",
          },
          headers: {
            "x-rapidapi-key": process.env.REACT_APP_RAPID_API_KEY,
            "x-rapidapi-host": "sky-scrapper.p.rapidapi.com",
          },
        }
      );
      return response.data.data.itineraries;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || err.message);
    }
  }
);

export const searchFlightsMultiStops = createAsyncThunk(
  "flights/searchFlightsMultiStops",
  async ({ legs, cabinClass, adults }, thunkAPI) => {
    try {
      const response = await axios.get(
        "https://sky-scrapper.p.rapidapi.com/api/v1/flights/searchFlightsMultiStops",
        {
          params: {
            legs: JSON.stringify(legs),
            cabinClass,
            adults,
            sortBy: "best",
            currency: "USD",
            market: "en-US",
            countryCode: "US",
          },
          headers: {
            "x-rapidapi-key": process.env.REACT_APP_RAPID_API_KEY,
            "x-rapidapi-host": "sky-scrapper.p.rapidapi.com",
          },
        }
      );
      return response.data.data.itineraries;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || err.message);
    }
  }
);

export const fetchFlightDetails = createAsyncThunk(
  "flights/fetchFlightDetails",
  async (itineraryId, thunkAPI) => {
    try {
      const response = await axios.get(
        "https://sky-scrapper.p.rapidapi.com/api/v1/flights/getFlightDetails",
        {
          params: { itineraryId },
          headers: {
            "x-rapidapi-key": process.env.REACT_APP_RAPID_API_KEY,
            "x-rapidapi-host": "sky-scrapper.p.rapidapi.com",
          },
        }
      );
      return { itineraryId, details: response.data };
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || err.message);
    }
  }
);
