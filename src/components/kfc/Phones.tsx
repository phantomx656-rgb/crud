import { Box, Typography } from "@mui/material";
import { FaApple, FaGooglePlay } from "react-icons/fa";

import phone1 from '../../assets/kfc/Screen Shot 2021-11-23 at 19.57 1.png'
import phone2 from '../../assets/kfc/Screen Shot 2021-11-23 at 19.57 2.png'

export default function MobileApp() {
  return (
    <Box sx={{ position: "relative", zIndex: 2, bgcolor: "#fcefe4", pt: "10px", pb: "115px" }}>
      <Box sx={{ bgcolor: "#ffbb40", height: "306px" }}>
        <Box sx={{ position: "relative", maxWidth: "1100px", height: "100%", mx: "auto" }}>
          <Box
            component="img"
            src={phone2}
            alt="Phone"
            sx={{ position: "absolute", top: "-10px", left: "180px", width: "224px", zIndex: 1 }}
          />

          <Box
            component="img"
            src={phone1}
            alt="Phone"
            sx={{ position: "absolute", top: "-10px", left: "40px", width: "224px", zIndex: 2 }}
          />

          <Box sx={{ position: "absolute", top: "40px", left: "480px" }}>
            <Typography sx={{ fontSize: "38px", fontWeight: 800, lineHeight: 1.18, color: "#ffffff" }}>
              Now With Your Favorite
              <br />
              Kfc Mobile Application
              <br />
              In Your Pocket
            </Typography>

            <Box sx={{ display: "flex", gap: "38px", mt: "38px" }}>
              <Box
                sx={{
                  width: "126px",
                  height: "37px",
                  bgcolor: "#000000",
                  color: "#ffffff",
                  borderRadius: "6px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "7px",
                }}
              >
                <FaApple size={24} />
                <Box>
                  <Typography sx={{ fontSize: "8px", lineHeight: 1 }}>Download on the</Typography>
                  <Typography sx={{ fontSize: "15px", fontWeight: 600, lineHeight: 1.2 }}>App Store</Typography>
                </Box>
              </Box>

              <Box
                sx={{
                  width: "126px",
                  height: "37px",
                  bgcolor: "#000000",
                  color: "#ffffff",
                  borderRadius: "6px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "7px",
                }}
              >
                <FaGooglePlay size={20} />
                <Box>
                  <Typography sx={{ fontSize: "8px", lineHeight: 1 }}>GET IT ON</Typography>
                  <Typography sx={{ fontSize: "15px", fontWeight: 600, lineHeight: 1.2 }}>Google Play</Typography>
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}