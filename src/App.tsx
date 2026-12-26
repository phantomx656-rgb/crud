import { Box } from "@mui/material";
import Header from "./components/booking/Header";
import Hero from "./components/booking/Hero";
import PopularHotels from "./components/booking/PopularHotels";
import History from "./components/booking/History";

export default function App() {
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#ffffff", fontFamily: '"Open Sans", sans-serif' }}>
      <Header />
      <Hero />
      <PopularHotels />
      <History />
    </Box>
  );
}
