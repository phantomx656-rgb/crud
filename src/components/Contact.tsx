import { Box, Button, InputBase, Typography } from "@mui/material";
import Navbar from "./dubai/Navbar";
import heroDubai from "../assets/dubai/hero-dubai.jpg";

const Contact = () => {
  return (
    <>
    <Navbar />
    <Box
      sx={{
        minHeight: "340px",
        backgroundImage: `linear-gradient(rgba(252, 199, 44, 0.88), rgba(252, 199, 44, 0.88)), url(${heroDubai})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
      }}
    >
      <Typography sx={{ fontSize: "15px", fontWeight: 600, color: "#272727" }}>
        Do you have any questions?
      </Typography>

      <Typography
        sx={{
          fontSize: { xs: "44px", md: "88px" },
          fontWeight: 700,
          color: "#272727",
          mb: "30px",
        }}
      >
        Contact us
      </Typography>

      <Box sx={{ display: "flex", width: "100%", maxWidth: "450px", height: "56px" }}>
        <InputBase
          placeholder="Enter your mail"
          sx={{ flex: 1, bgcolor: "#ffffff", px: "20px", fontSize: "13px" }}
        />
        <Button
          sx={{
            width: "150px",
            bgcolor: "#272727",
            color: "#ffffff",
            borderRadius: 0,
            textTransform: "none",
          }}
        >
          Send
        </Button>
      </Box>
    </Box>
    </>
  );
};

export default Contact;
