import { Box, Typography } from "@mui/material";
import { FaPlay } from "react-icons/fa";
import house from "../../assets/dubai/image (11).png";

export default function Hero() {
  return (
    <Box sx={{ position: "relative", maxWidth: "1170px", mx: "auto" }}>
      <Box sx={{ display: "flex", height: "610px" }}>
     
        <Box
          sx={{
            width: "50%",
            bgcolor: "#f5fbf8",
            pl: "25px",
            pr: "30px",
            pt: "85px",
          }}
        >
          <Typography
            sx={{
              fontSize: "62px",
              fontWeight: 600,
              lineHeight: 1.25,
              color: "#000000",
              mb: "40px",
            }}
          >
            Find your perfect place to stay
          </Typography>

          <Typography sx={{ fontSize: "19px", lineHeight: 1.6, color: "#555555", mb: "50px" }}>
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
          </Typography>

          <Box sx={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <Box
              sx={{
                width: "50px",
                height: "50px",
                borderRadius: "50%",
                bgcolor: "#ffffff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#26ae6c",
                boxShadow: "0 4px 14px rgba(0, 0, 0, 0.06)",
              }}
            >
              <FaPlay size={16} style={{ marginLeft: "3px" }} />
            </Box>
            <Typography sx={{ fontSize: "19px", fontWeight: 500, color: "#1e1e1e" }}>
              Watch video
            </Typography>
          </Box>
        </Box>

        <Box sx={{ width: "50%", borderTopRightRadius: "40px", overflow: "hidden" }}>
          <img
            src={house}
            alt=""
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </Box>
      </Box>
    </Box>
  );
}
