import { createSlice } from "@reduxjs/toolkit";
import {
  fetchAirports,
  fetchFlightDetails,
  searchFlights,
  searchFlightsMultiStops,
} from "../../backendApi's/FlightsApi";

const initialState = {
  tripType: "oneway",
  oneWay: {
    from: "",
    to: "",
    date: "",
  },
  roundTrip: {
    from: "",
    to: "",
    departureDate: "",
    returnDate: "",
  },
  multiCities: [{ from: "", to: "", date: "" }],
  passengers: {
    adults: 1,
    children: 0,
    infantSeat: 0,
    infantLap: 0,
  },
  classType: "economy",
  flightSearchData: [],

  results: [
    {
      id: "1",
      legs: [
        {
          origin: { displayCode: "DEL", city: "Delhi" },
          destination: { displayCode: "BOM", city: "Mumbai" },
          departure: { time: "08:00" },
          arrival: { time: "10:20" },
          duration: { text: "2h 20m" },
          carriers: {
            marketing: [
              {
                name: "IndiGo",
                logoUrl: "https://logo.clearbit.com/goindigo.in",
              },
            ],
          },
          stopCount: 0,
        },
      ],
      price: { formatted: "₹4,500" },
    },
    {
      id: "2",
      legs: [
        {
          origin: { displayCode: "DEL", city: "Delhi" },
          destination: { displayCode: "BLR", city: "Bangalore" },
          departure: { time: "09:30" },
          arrival: { time: "12:15" },
          duration: { text: "2h 45m" },
          carriers: {
            marketing: [
              {
                name: "Air India",
                logoUrl: "https://logo.clearbit.com/airindia.com",
              },
            ],
          },
          stopCount: 1,
        },
      ],
      price: { formatted: "₹6,200" },
    },
    {
      id: "3",
      legs: [
        {
          origin: { displayCode: "BOM", city: "Mumbai" },
          destination: { displayCode: "GOI", city: "Goa" },
          departure: { time: "14:00" },
          arrival: { time: "15:15" },
          duration: { text: "1h 15m" },
          carriers: {
            marketing: [
              {
                name: "Vistara",
                logoUrl: "https://logo.clearbit.com/airvistara.com",
              },
            ],
          },
          stopCount: 0,
        },
      ],
      price: { formatted: "₹3,200" },
    },
    {
      id: "4",
      legs: [
        {
          origin: { displayCode: "DEL", city: "Delhi" },
          destination: { displayCode: "DXB", city: "Dubai" },
          departure: { time: "06:45" },
          arrival: { time: "09:00" },
          duration: { text: "3h 45m" },
          carriers: {
            marketing: [
              {
                name: "Emirates",
                logoUrl: "https://logo.clearbit.com/emirates.com",
              },
            ],
          },
          stopCount: 0,
        },
      ],
      price: { formatted: "₹22,000" },
    },
    {
      id: "5",
      legs: [
        {
          origin: { displayCode: "DEL", city: "Delhi" },
          destination: { displayCode: "LHR", city: "London" },
          departure: { time: "02:30" },
          arrival: { time: "07:45" },
          duration: { text: "9h 45m" },
          carriers: {
            marketing: [
              {
                name: "British Airways",
                logoUrl: "https://logo.clearbit.com/britishairways.com",
              },
            ],
          },
          stopCount: 0,
        },
      ],
      price: { formatted: "₹58,000" },
    },
    {
      id: "6",
      legs: [
        {
          origin: { displayCode: "DEL", city: "Delhi" },
          destination: { displayCode: "JFK", city: "New York" },
          departure: { time: "23:00" },
          arrival: { time: "10:30" },
          duration: { text: "17h 30m" },
          carriers: {
            marketing: [
              {
                name: "United Airlines",
                logoUrl: "https://logo.clearbit.com/united.com",
              },
            ],
          },
          stopCount: 1,
        },
      ],
      price: { formatted: "₹75,000" },
    },
    {
      id: "7",
      legs: [
        {
          origin: { displayCode: "MAA", city: "Chennai" },
          destination: { displayCode: "SIN", city: "Singapore" },
          departure: { time: "20:00" },
          arrival: { time: "02:30" },
          duration: { text: "4h 00m" },
          carriers: {
            marketing: [
              {
                name: "Singapore Airlines",
                logoUrl: "https://logo.clearbit.com/singaporeair.com",
              },
            ],
          },
          stopCount: 0,
        },
      ],
      price: { formatted: "₹27,000" },
    },
    {
      id: "8",
      legs: [
        {
          origin: { displayCode: "BLR", city: "Bangalore" },
          destination: { displayCode: "SYD", city: "Sydney" },
          departure: { time: "18:00" },
          arrival: { time: "11:00" },
          duration: { text: "14h 30m" },
          carriers: {
            marketing: [
              {
                name: "Qantas",
                logoUrl: "https://logo.clearbit.com/qantas.com",
              },
            ],
          },
          stopCount: 1,
        },
      ],
      price: { formatted: "₹88,000" },
    },
  ],

  details: {
    1: {
      data: {
        legs: [
          {
            id: "leg-1",
            origin: { name: "Delhi Airport", displayCode: "DEL" },
            destination: { name: "Mumbai Airport", displayCode: "BOM" },
            departure: "2025-08-22T08:00:00",
            arrival: "2025-08-22T10:20:00",
            durationInMinutes: 140,
          },
        ],
        price: { formatted: "₹4,500" },
      },
    },
    2: {
      data: {
        legs: [
          {
            id: "leg-2",
            origin: { name: "Delhi Airport", displayCode: "DEL" },
            destination: { name: "Bangalore Airport", displayCode: "BLR" },
            departure: "2025-08-22T09:30:00",
            arrival: "2025-08-22T12:15:00",
            durationInMinutes: 165,
          },
        ],
        price: { formatted: "₹6,200" },
      },
    },
    3: {
      data: {
        legs: [
          {
            id: "leg-3",
            origin: { name: "Mumbai Airport", displayCode: "BOM" },
            destination: { name: "Goa Airport", displayCode: "GOI" },
            departure: "2025-08-22T14:00:00",
            arrival: "2025-08-22T15:15:00",
            durationInMinutes: 75,
          },
        ],
        price: { formatted: "₹3,200" },
      },
    },
    4: {
      data: {
        legs: [
          {
            id: "leg-4",
            origin: { name: "Delhi Airport", displayCode: "DEL" },
            destination: { name: "Dubai International", displayCode: "DXB" },
            departure: "2025-08-22T06:45:00",
            arrival: "2025-08-22T09:00:00",
            durationInMinutes: 225,
          },
        ],
        price: { formatted: "₹22,000" },
      },
    },
    5: {
      data: {
        legs: [
          {
            id: "leg-5",
            origin: { name: "Delhi Airport", displayCode: "DEL" },
            destination: { name: "London Heathrow", displayCode: "LHR" },
            departure: "2025-08-22T02:30:00",
            arrival: "2025-08-22T07:45:00",
            durationInMinutes: 585,
          },
        ],
        price: { formatted: "₹58,000" },
      },
    },
    6: {
      data: {
        legs: [
          {
            id: "leg-6",
            origin: { name: "Delhi Airport", displayCode: "DEL" },
            destination: { name: "New York JFK", displayCode: "JFK" },
            departure: "2025-08-22T23:00:00",
            arrival: "2025-08-23T10:30:00",
            durationInMinutes: 1050,
          },
        ],
        price: { formatted: "₹75,000" },
      },
    },
    7: {
      data: {
        legs: [
          {
            id: "leg-7",
            origin: { name: "Chennai Airport", displayCode: "MAA" },
            destination: { name: "Singapore Changi", displayCode: "SIN" },
            departure: "2025-08-22T20:00:00",
            arrival: "2025-08-23T02:30:00",
            durationInMinutes: 270,
          },
        ],
        price: { formatted: "₹27,000" },
      },
    },
    8: {
      data: {
        legs: [
          {
            id: "leg-8",
            origin: { name: "Bangalore Airport", displayCode: "BLR" },
            destination: { name: "Sydney Kingsford Smith", displayCode: "SYD" },
            departure: "2025-08-22T18:00:00",
            arrival: "2025-08-23T11:00:00",
            durationInMinutes: 870,
          },
        ],
        price: { formatted: "₹88,000" },
      },
    },
  },
  snackbar: {
    open: false,
    message: "",
    severity: "info",
  },
  loading: false,
  error: null,
};

const FlightSlice = createSlice({
  name: "Flight",
  initialState,

  reducers: {
    setTripType: (state, action) => {
      state.tripType = action.payload;
    },
    setClassType: (state, action) => {
      state.classType = action.payload;
    },
    updateMultiCity: (state, action) => {
      const { index, field, value } = action.payload;
      if (state.multiCities[index]) {
        state.multiCities[index][field] = value;
      }
    },
    addMultiCity: (state) => {
      state.multiCities.push({ from: "", to: "", date: "" });
    },
    updatePassengers: (state, action) => {
      state.passengers = { ...state.passengers, ...action.payload };
    },
    updateOneWayFlight: (state, action) => {
      state.oneWay = { ...state.oneWay, ...action.payload };
    },
    updateRoundTripFlight: (state, action) => {
      state.roundTrip = { ...state.roundTrip, ...action.payload };
    },
    clearAirports: (state) => {
      state.results = [];
    },

    showSnackbar: (state, action) => {
      state.snackbar = {
        open: true,
        message: action.payload.message,
        severity: action.payload.severity || "info",
      };
    },

    hideSnackbar: (state) => {
      state.snackbar.open = false;
    },
  },

  extraReducers: (builder) => {
    builder.addCase(fetchAirports.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchAirports.fulfilled, (state, { payload }) => {
      state.loading = false;
      state.flightSearchData = payload;
    });
    builder.addCase(fetchAirports.rejected, (state, { payload }) => {
      state.loading = false;
      state.error = payload;
    });

    builder.addCase(searchFlights.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(searchFlights.fulfilled, (state, { payload }) => {
      state.loading = false;
      state.results = payload;
    });

    builder.addCase(searchFlights.rejected, (state, { payload }) => {
      state.loading = false;
      state.error = payload;
    });

    builder.addCase(searchFlightsMultiStops.pending, (state) => {
      state.loading = false;
      state.error = null;
    });

    builder.addCase(searchFlightsMultiStops.fulfilled, (state, { payload }) => {
      state.loading = false;
      state.results = payload;
    });

    builder.addCase(searchFlightsMultiStops.rejected, (state, { payload }) => {
      state.loading = false;
      state.error = payload;
    });

    builder.addCase(fetchFlightDetails.pending, (state) => {
      state.loading = true;
      state.error = null;
    });

    builder.addCase(fetchFlightDetails.fulfilled, (state, action) => {
      const { itineraryId, details } = action.payload;
      state.loading = false;
      state.details[itineraryId] = details;
    });

    builder.addCase(fetchFlightDetails.rejected, (state, { payload }) => {
      state.loading = false;
      state.error = payload;
    });
  },
});

export const {
  setTripType,
  setClassType,
  updateMultiCity,
  addMultiCity,
  updatePassengers,
  updateOneWayFlight,
  updateRoundTripFlight,
  showSnackbar,
  hideSnackbar,
} = FlightSlice.actions;
export default FlightSlice.reducer;
