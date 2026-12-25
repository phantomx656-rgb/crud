import { Box } from "@mui/material";
import { FaPlay } from "react-icons/fa";
import videoBalcony from "../../assets/dubai/video-balcony.jpg";

export default function VideoBanner() {
  return (
    <Box
      component="section"
      sx={{
        width: "100%",
        bgcolor: "#272727",
      }}
    >
      <Box
        sx={{
          position: "relative",
          width: "100%",
          maxWidth: "1440px",
          mx: "auto",
          height: { xs: "300px", sm: "460px", md: "620px" },
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <img
          src={videoBalcony}
          alt="Dubai Marina balcony view"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
          }}
        />

        <Box
          sx={{
            position: "relative",
            zIndex: 2,
            width: { xs: "64px", md: "88px" },
            height: { xs: "64px", md: "88px" },
            borderRadius: "50%",
            bgcolor: "#fcd54c",
            color: "#272727",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <FaPlay size={20} style={{ marginLeft: "4px" }} />
        </Box>
      </Box>
    </Box>
  );
}
