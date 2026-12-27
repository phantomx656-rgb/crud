import { Box } from "@mui/material";
import Header from "./Header";
import Hero from "./Hero";

export default function Kfc() {
  return (
    <Box
      sx={{
        position: "relative",
        overflow: "hidden",
        minHeight: "100vh",
        background: "linear-gradient(135deg, #f4492f 0%, #f23b2b 50%, #e8231f 100%)",
        fontFamily: '"Inter", sans-serif',
      }}
    >
      {/* Decorative circles */}
      <Box
        sx={{
          position: "absolute",
          top: "-140px",
          left: "430px",
          width: "190px",
          height: "190px",
          borderRadius: "50%",
          border: "40px solid rgba(255, 255, 255, 0.08)",
        }}
      />
      <Box
        sx={{
          position: "absolute",
          top: "40px",
          left: "-180px",
          width: "500px",
          height: "500px",
          borderRadius: "50%",
          border: "90px solid rgba(255, 255, 255, 0.06)",
        }}
      />
      <Box
        sx={{
          position: "absolute",
          top: "40px",
          right: "-200px",
          width: "420px",
          height: "420px",
          borderRadius: "50%",
          bgcolor: "rgba(255, 255, 255, 0.05)",
        }}
      />

      <Header />
      <Hero />
    </Box>
  );
}
