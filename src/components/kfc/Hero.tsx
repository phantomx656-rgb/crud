import { Box, Typography } from "@mui/material";
import bucket from "../../assets/kfc/Group 4.png";

export default function Hero() {
  return (
    <Box
      sx={{
        position: "relative",
        zIndex: 2,
        maxWidth: "1100px",
        mx: "auto",
        px: "20px",
        minHeight: "540px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <Box sx={{ width: "500px" }}>
        <Typography
          sx={{
            fontSize: "60px",
            fontWeight: 800,
            lineHeight: 1.2,
            color: "#ffffff",
            mb: "30px",
          }}
        >
          JAGONYA AYAM BUCKET MENU CAMPAIGN
        </Typography>

        <Typography sx={{ fontSize: "17px", lineHeight: 1.3, color: "#ffffff", mb: "56px" }}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna id ut velit convallis nec
          sit felis. Non non sagittis aenean enim tellus erat semper. Enim a eros urna aliquam,
          tempor, tortor.
        </Typography>

        <Box
          sx={{
            width: "255px",
            height: "58px",
            border: "3px solid #ffffff",
            borderRadius: "40px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 6px 16px rgba(0, 0, 0, 0.2)",
            cursor: "pointer",
          }}
        >
          <Typography sx={{ fontSize: "17px", fontWeight: 600, color: "#ffffff" }}>
            ORDER NOW
          </Typography>
        </Box>
      </Box>

      <Box sx={{ width: "500px" }}>
  <img
    src={bucket}
    alt="KFC bucket menu"
    style={{
      display: "block",
      width: "100%",
    }}
  />
</Box>
    </Box>
  );
}