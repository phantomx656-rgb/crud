import { Box, Button, Typography } from "@mui/material";
import historyImage from "../../assets/dubai/image (16).png";

export default function History() {
  return (
    <Box sx={{ maxWidth: "1200px", mx: "auto", px: "20px", pb: "80px" }}>
      <Box
        sx={{
          display: "flex",
          height: "488px",
          borderRadius: "14px",
          overflow: "hidden",
          bgcolor: "#f5fbf8",
        }}
      >
        
        <Box sx={{ width: "49%" }}>
          <img
            src={historyImage}
            alt=""
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </Box>

        
        <Box
          sx={{
            width: "51%",
            px: "66px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <Typography sx={{ fontSize: "38px", fontWeight: 600, color: "#000000", mb: "20px" }}>
            Discover our History
          </Typography>

          <Typography sx={{ fontSize: "15px", lineHeight: 1.75, color: "#555555", mb: "22px" }}>
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem
            Ipsum has been the industry's
          </Typography>

          <Typography sx={{ fontSize: "15px", lineHeight: 1.75, color: "#555555", mb: "46px" }}>
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem
            Ipsum has been the industry's standard dummy Lorem Ipsum is simply dummy text of the
            printing and typesetting industry.
          </Typography>

          <Button
            sx={{
              alignItems: "flex-start",
              bgcolor: "#26ae6c",
              color: "#ffffff",
              borderRadius: "30px",
              
              fontSize: "15px",
              fontWeight: 600,
              px: "30px",
              py: "13px",
              
            }}
          >
            Explore More
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
