import * as React from "react";
import { styled, useTheme } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import CssBaseline from "@mui/material/CssBaseline";
import MuiAppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import List from "@mui/material/List";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import LuggageIcon from "@mui/icons-material/Luggage";
import TravelExploreIcon from "@mui/icons-material/TravelExplore";
import HotelIcon from "@mui/icons-material/Hotel";
import HouseIcon from "@mui/icons-material/House";
import FlightIcon from "@mui/icons-material/Flight";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import InsightsIcon from "@mui/icons-material/Insights";
import LanguageIcon from "@mui/icons-material/Language";
import CurrencyExchangeIcon from "@mui/icons-material/CurrencyExchange";
import EditLocationAltIcon from "@mui/icons-material/EditLocationAlt";
import SettingsIcon from "@mui/icons-material/Settings";
import FeedbackIcon from "@mui/icons-material/Feedback";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";
import { Outlet } from "react-router-dom";
const drawerWidth = 240;

const Main = styled("main", { shouldForwardProp: (prop) => prop !== "open" })(
  ({ theme }) => ({
    flexGrow: 1,
    padding: theme.spacing(3),
    transition: theme.transitions.create("margin", {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen,
    }),
    marginLeft: `-${drawerWidth}px`,
    variants: [
      {
        props: ({ open }) => open,
        style: {
          transition: theme.transitions.create("margin", {
            easing: theme.transitions.easing.easeOut,
            duration: theme.transitions.duration.enteringScreen,
          }),
          marginLeft: 0,
        },
      },
    ],
  })
);

const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme }) => ({
  transition: theme.transitions.create(["margin", "width"], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  variants: [
    {
      props: ({ open }) => open,
      style: {
        width: `calc(100% - ${drawerWidth}px)`,
        marginLeft: `${drawerWidth}px`,
        transition: theme.transitions.create(["margin", "width"], {
          easing: theme.transitions.easing.easeOut,
          duration: theme.transitions.duration.enteringScreen,
        }),
      },
    },
  ],
}));

const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  padding: theme.spacing(0, 1),
  // necessary for content to be below app bar
  ...theme.mixins.toolbar,
  justifyContent: "flex-end",
}));

const Layout = () => {
  const theme = useTheme();
  const [open, setOpen] = React.useState(false);

  const handleDrawerOpen = () => {
    setOpen(true);
  };

  const handleDrawerClose = () => {
    setOpen(false);
  };

  const tabsList = [
    {
      id: 1,
      title: "Travel",
      icon: <LuggageIcon />,
    },
    {
      id: 2,
      title: "Explore",
      icon: <TravelExploreIcon />,
    },

    {
      id: 3,
      title: "Flights",
      icon: <FlightIcon />,
    },

    {
      id: 4,
      title: "Hotels",
      icon: <HotelIcon />,
    },
    {
      id: 5,
      title: "Vacation rentals",
      icon: <HouseIcon />,
    },
  ];

  const tabListSec = [
    {
      id: 1,
      title: "Flight Deal",
      icon: <AutoAwesomeIcon />,
    },
    {
      id: 2,
      title: "Tracked Flight Prices",
      icon: <InsightsIcon />,
    },
    {
      id: 3,
      title: "Change Language",
      icon: <LanguageIcon />,
    },
    {
      id: 4,
      title: "Change currency",
      icon: <CurrencyExchangeIcon />,
    },
    {
      id: 5,
      title: "Change Location",
      icon: <EditLocationAltIcon />,
    },
  ];

  const tabListThird = [
    {
      id: 1,
      title: "Flights Settings",
      icon: <SettingsIcon />,
    },
    {
      id: 2,
      title: "Feedback",
      icon: <FeedbackIcon />,
    },
    {
      id: 3,
      title: "Help",
      icon: <HelpOutlineIcon />,
    },
  ];

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />
      <AppBar
        position="fixed"
        open={open}
        sx={{
          ml: { sm: `${drawerWidth}px` },
          backgroundColor: "#ffffff",
          boxShadow: "none",
          borderBottom: "2px Solid #F5EDED",
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            onClick={handleDrawerOpen}
            edge="start"
            sx={[
              {
                mr: 2,
              },
              open && { display: "none" },
            ]}
          >
            <MenuIcon sx={{ color: "#000" }} />
          </IconButton>

          <Typography
            variant="h5"
            noWrap
            component="div"
            sx={{ fontWeight: 500 }}
          >
            <Box component="span" sx={{ color: "#4285F4" }}>
              G
            </Box>
            <Box component="span" sx={{ color: "#EA4335" }}>
              o
            </Box>
            <Box component="span" sx={{ color: "#FBBC05" }}>
              o
            </Box>
            <Box component="span" sx={{ color: "#4285F4" }}>
              g
            </Box>
            <Box component="span" sx={{ color: "#34A853" }}>
              l
            </Box>
            <Box component="span" sx={{ color: "#EA4335" }}>
              e
            </Box>
          </Typography>
        </Toolbar>
      </AppBar>
      <Drawer
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
          },
        }}
        variant="persistent"
        anchor="left"
        open={open}
      >
        <DrawerHeader>
          <IconButton onClick={handleDrawerClose}>
            {theme.direction === "ltr" ? (
              <ChevronLeftIcon />
            ) : (
              <ChevronRightIcon />
            )}
          </IconButton>
        </DrawerHeader>
        <Divider />
        <List>
          {tabsList.map((item) => (
            <ListItem key={item.id} disablePadding>
              <ListItemButton>
                <ListItemIcon>{item.icon}</ListItemIcon>
                <Typography
                  sx={{ fontWeight: "550", fontSize: "14px", color: "#666" }}
                >
                  {item.title}
                </Typography>
              </ListItemButton>
            </ListItem>
          ))}
        </List>
        <Divider />
        <List>
          {tabListSec.map((item) => (
            <ListItem key={item.id} disablePadding>
              <ListItemButton>
                <ListItemIcon>{item.icon}</ListItemIcon>
                <Typography
                  sx={{ fontWeight: "550", fontSize: "14px", color: "#666" }}
                >
                  {item.title}
                </Typography>
              </ListItemButton>
            </ListItem>
          ))}
        </List>
        <Divider />

        <List>
          {tabListThird.map((item) => (
            <ListItem key={item.id} disablePadding>
              <ListItemButton>
                <ListItemIcon>{item.icon}</ListItemIcon>
                <Typography
                  sx={{ fontWeight: "550", fontSize: "14px", color: "#666" }}
                >
                  {item.title}
                </Typography>
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer>
      <Main sx={{ paddingTop: "0%" }} open={open}>
        <DrawerHeader />
        <Outlet />
      </Main>
    </Box>
  );
};

export default Layout;
