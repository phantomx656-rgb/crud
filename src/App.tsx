import { Box } from "@mui/material";
import Header from "./components/kfc/Header";
import Hero from "./components/kfc/Hero";
import Orders from "./components/kfc/Orders";
import Offers from "./components/kfc/Kombo";
import MobileApp from "./components/kfc/Phones";
import Stories from "./components/kfc/Text";
import Footer from "./components/kfc/Footer";

export default function App() {
  return (
    <Box sx={{ bgcolor: "#f23b2b", minHeight: "100vh" }}>
      <Header />
      <Hero />
      <Orders />
      <Offers />
      <MobileApp />
      <Stories />
      <Footer />
    </Box>
  );
}