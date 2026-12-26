import { Box, Button, Typography } from "@mui/material";

export default function Header() {
  return (
    <Box
      sx={{
        maxWidth: "1170px",
        mx: "auto",
        px: "20px",
        height: "84px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <Box sx={{ width: "70px" }} />

      <Box sx={{ display: "flex", alignItems: "center", gap: "38px" }}>
        <Typography sx={{ fontSize: "15px", color: "#1e1e1e" }}>Booking</Typography>
        <Typography sx={{ fontSize: "15px", color: "#1e1e1e" }}>Facilities</Typography>
        <Typography sx={{ fontSize: "15px", color: "#1e1e1e" }}>About Us</Typography>
        <Typography sx={{ fontSize: "15px", color: "#1e1e1e" }}>Location</Typography>
        <Typography sx={{ fontSize: "15px", color: "#1e1e1e" }}>Contact</Typography>
      </Box>

      <Button
        sx={{
          bgcolor: "#26ae6c",
          color: "#ffffff",
          borderRadius: "30px",
          textTransform: "none",
          fontSize: "13px",
          px: "20px",
          py: "8px",
          "&:hover": { bgcolor: "#1f9a5e" },
        }}
      >
        Login
      </Button>
    </Box>
  );
}
