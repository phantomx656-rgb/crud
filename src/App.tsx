import { Box } from "@mui/material";
import Navbar from "./components/dubai/Navbar";
import HeroSection from "./components/dubai/HeroSection";
import LatestProjects from "./components/dubai/LatestProjects";
import BestApartment from "./components/dubai/BestApartment";
import VideoBanner from "./components/dubai/VideoBanner";
import QuoteSection from "./components/dubai/QuoteSection";

export default function App() {
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#272727" }}>
      <Navbar />
      <HeroSection />
      <LatestProjects />
      <BestApartment />
      <VideoBanner />
      <QuoteSection />
    </Box>
  );
}
