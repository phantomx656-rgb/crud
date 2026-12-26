import { Box, Typography } from "@mui/material";
import hotel1 from "../../assets/dubai/image (12).png";
import hotel2 from "../../assets/dubai/image (13).png";
import hotel3 from "../../assets/dubai/image (14).png";

export default function PopularHotels() {
  return (
    <Box sx={{ maxWidth: "1200px", mx: "auto", px: "20px", py: "80px" }}>
      <Typography sx={{ fontSize: "38px", fontWeight: 600, color: "#000000", mb: "24px" }}>
        Our most popular Hotels
      </Typography>

      <Typography
        sx={{ fontSize: "15px", lineHeight: 1.8, color: "#555555", maxWidth: "400px", mb: "40px" }}
      >
        Lorem Ipsum is simply dummy text of the printing and typesetting industry.
      </Typography>

      <Box sx={{ display: "flex", gap: "22px" }}>
        
        <Box sx={{ flex: 1, borderRadius: "14px", overflow: "hidden", bgcolor: "#f9f9f9" }}>
          <img
            src={hotel1}
            alt=""
            style={{ width: "100%", height: "300px", objectFit: "cover" }}
          />
          <Typography sx={{ fontSize: "22px", fontWeight: 500, color: "#1e1e1e", p: "24px 16px" }}>
            Danubius Hotel Regents Park
          </Typography>
        </Box>

       
        <Box sx={{ flex: 1, borderRadius: "14px", overflow: "hidden", bgcolor: "#f9f9f9" }}>
          <img
            src={hotel2}
            alt=""
            style={{ width: "100%", height: "300px", objectFit: "cover" }}
          />
          <Typography sx={{ fontSize: "22px", fontWeight: 500, color: "#1e1e1e", p: "24px 16px" }}>
            The Resident Soho
          </Typography>
        </Box>

        
        <Box sx={{ flex: 1, borderRadius: "14px", overflow: "hidden", bgcolor: "#f9f9f9" }}>
          <img
            src={hotel3}
            alt=""
            style={{ width: "100%", height: "300px", objectFit: "cover" }}
          />
          <Typography sx={{ fontSize: "22px", fontWeight: 500, color: "#1e1e1e", p: "24px 16px" }}>
            London Bridge Hotel
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
