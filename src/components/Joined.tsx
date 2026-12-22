import { useState } from "react";
import { Box, Button, Typography } from "@mui/material";
import swiper1 from "../assets/Rectangle 25.png";
import swiper2 from "../assets/Rectangle 26.png";
import swiper3 from "../assets/Rectangle 27.png";
import swiper4 from "../assets/Rectangle 31.png";
import user from "../assets/User Profile (2).png";

export default function Influencers() {
  const [influencers] = useState([
    { id: 1, big: swiper1, small: swiper2 },
    { id: 2, big: swiper3, small: swiper4 },
    { id: 3, big: swiper3, small: swiper1 },
    { id: 4, big: swiper1, small: swiper4 },
    { id: 5, big: swiper1, small: swiper2 },
    { id: 6, big: swiper3, small: swiper4 },
    { id: 7, big: swiper3, small: swiper1 },
    { id: 8, big: swiper1, small: swiper4 },
  ]);

  return (
    <Box component="section" sx={{ px: "20px", py: "60px", color: "#fff", background: "radial-gradient(circle at 0% 10%, #4a1150 0%, #140c1f 35%)" }}>
      <Box sx={{ maxWidth: "1200px", mx: "auto" }}>
        <Box sx={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "20px" }}>
          <Typography component="h2" sx={{ fontSize: "clamp(34px, 5vw, 60px)" }}>Joined Influencers</Typography>
          <Button color="inherit" sx={{ textTransform: "none", borderRadius: 0, border: "1px solid #ad1aaf", px: "30px" }}>
            View All
          </Button>
        </Box>

        <Box sx={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: "24px", mt: "40px" }}>
          {influencers.map((item) => (
            <Box key={item.id} sx={{ p: "16px", borderRadius: "12px", bgcolor: "rgba(255,255,255,0.07)" }}>
              <Box sx={{ display: "flex", gap: "12px" }}>
                <img src={item.big} alt="NFT" height={130} style={{ flex: 3, minWidth: 0, objectFit: "cover", borderRadius: 10 }} />
                <img src={item.small} alt="NFT" height={130} style={{ flex: 2, minWidth: 0, objectFit: "cover", borderRadius: 10 }} />
              </Box>

              <img src={user} alt="John Smith" width={70} height={70} style={{ position: "relative", display: "block", marginTop: -35, marginLeft: 20, borderRadius: "50%", border: "3px solid #000", background: "#fff" }} />

              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mt: "20px" }}>
                <Box>
                  <Typography>
                    John Smith <Box component="span" sx={{ color: "#22e05a" }}>✔</Box>
                  </Typography>
                  <Typography sx={{ fontSize: 12, color: "#bbb5c6" }}>@Jsmith</Typography>
                </Box>
                <Button color="inherit" sx={{ textTransform: "none", borderRadius: "20px", border: "1px solid #ad1aaf", px: "22px", fontSize: 12 }}>
                  Follow
                </Button>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
