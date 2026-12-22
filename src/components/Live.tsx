import { useState } from "react";
import { Box, Button, Typography } from "@mui/material";
import swiper1 from "../assets/Rectangle 25.png";
import swiper2 from "../assets/Rectangle 26.png";
import swiper3 from "../assets/Rectangle 27.png";
import swiper4 from "../assets/Rectangle 31.png";
import user from "../assets/User Profile (2).png";

export default function Live() {
  const [nfts] = useState([
    { id: 1, name: "Monkey Ape", img: swiper1 },
    { id: 2, name: "Moonfall", img: swiper2 },
    { id: 3, name: "Wired Human", img: swiper3 },
    { id: 4, name: "Racer-To-Go", img: swiper4 },
    { id: 5, name: "Monkey Ape", img: swiper1 },
    { id: 6, name: "Moonfall", img: swiper2 },
    { id: 7, name: "Wired Human", img: swiper3 },
    { id: 8, name: "Racer-To-Go", img: swiper4 },
  ]);

  return (
    <Box component="section" sx={{ px: "20px", py: "60px", color: "#fff", background: "radial-gradient(circle at 0% 10%, #4a1150 0%, #140c1f 35%)" }}>
      <Box sx={{ maxWidth: "1200px", mx: "auto" }}>
        <Typography sx={{ color: "#bbb5c6" }}>Most Appreciated NFTs On Sale For The Day</Typography>
        <Box sx={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "20px" }}>
          <Typography component="h2" sx={{ fontSize: "clamp(34px, 5vw, 60px)" }}>Live Auction NFTs</Typography>
          <Button color="inherit" sx={{ textTransform: "none", borderRadius: 0, border: "1px solid #ad1aaf", px: "30px" }}>
            View All
          </Button>
        </Box>

        <Box sx={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: "24px", mt: "40px" }}>
          {nfts.map((nft) => (
            <Box key={nft.id} sx={{ p: "12px", borderRadius: "12px", bgcolor: "rgba(255,255,255,0.07)" }}>
              <Box sx={{ position: "relative" }}>
                <img src={nft.img} alt={nft.name} width="100%" height={220} style={{ objectFit: "cover", borderRadius: 8, display: "block" }} />
                <Typography sx={{ position: "absolute", top: 8, right: 8, px: "8px", fontSize: 13, borderRadius: "6px", bgcolor: "rgba(0,0,0,0.45)" }}>
                  ♡ 341
                </Typography>
              </Box>

              <Box sx={{ display: "flex", alignItems: "center", gap: "10px", mt: "18px" }}>
                <img src={user} alt="Smith" width={34} height={34} style={{ borderRadius: "50%" }} />
                <Box>
                  <Typography sx={{ fontSize: 18 }}>{nft.name}</Typography>
                  <Typography sx={{ fontSize: 12, color: "#bbb5c6" }}>By @Smith</Typography>
                </Box>
              </Box>

              <Box sx={{ display: "flex", justifyContent: "space-between", my: "18px" }}>
                <Typography sx={{ fontSize: 13 }}>On Sale 🔥</Typography>
                <Box sx={{ textAlign: "right" }}>
                  <Typography sx={{ fontSize: 14 }}>♦ 4.89 ETH</Typography>
                  <Typography sx={{ fontSize: 11, color: "#bbb5c6" }}>($ 6,474.48)</Typography>
                </Box>
              </Box>

              <Box sx={{ px: "5px", borderLeft: "3px solid #ad1aaf", borderRight: "3px solid #ad1aaf" }}>
                <Button fullWidth color="inherit" sx={{ textTransform: "none", borderRadius: 0, border: "1px solid #ad1aaf" }}>
                  Buy Now
                </Button>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
