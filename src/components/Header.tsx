import { Box, Button, Typography } from "@mui/material";
import logo from '../assets/Rectangle 4.png'
import user from '../assets/User Profile.png'
import nft from '../assets/NFT Cards.png'
export default function Header() {
  return (
    <Box component="header" sx={{ position: "relative", overflow: "hidden", minHeight: "550px", bgcolor: "#140c1f", color: "#fff" }}>
      <Box sx={{ position: "absolute", left: "11%", top: 80, width: "2px", height: 40, bgcolor: "#6d7fa3" }} />
      <Box sx={{ position: "absolute", left: "3%", top: 300, width: "2px", height: 26, bgcolor: "#6d7fa3" }} />
      <Box sx={{ position: "absolute", left: "52%", top: 222, width: "2px", height: 26, bgcolor: "#6d7fa3" }} />
      <Box sx={{ position: "absolute", left: "80%", top: 90, width: "2px", height: 34, bgcolor: "#6d7fa3" }} />
      <Box sx={{ position: "absolute", left: "97%", top: 196, width: "2px", height: 30, bgcolor: "#6d7fa3" }} />

      <Box sx={{ position: "relative", maxWidth: "1280px", mx: "auto", px: "40px", py: "20px" }}>
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: "20px", alignItems: "center", justifyContent: "space-between" }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <img src={logo} alt="Shihami logo" width={44} height={44} />
            <Typography sx={{ fontSize: 32, fontWeight: 700 }}>HIHAMI</Typography>
          </Box>

          <Box component="nav" sx={{ display: "flex", flexWrap: "wrap", gap: "18px", px: "20px", py: "10px", bgcolor: "rgba(255,255,255,0.05)" }}>
            <Button color="inherit" sx={{ fontSize: 13 }}>EXPLORE</Button>
            <Button color="inherit" sx={{ fontSize: 13, textTransform: "none" }}>TRENDING NFTs</Button>
            <Button color="inherit" sx={{ fontSize: 13, textTransform: "none" }}>AUCTIONED NFTs</Button>
            <Button color="inherit" sx={{ fontSize: 13 }}>INFLUENCERS</Button>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: "20px" }}>
            <Box sx={{ px: "5px", borderLeft: "3px solid #ad1aaf", borderRight: "3px solid #ad1aaf" }}>
              <Button sx={{ color: "#fff", textTransform: "none", borderRadius: 0, px: "14px", backgroundImage: "linear-gradient(#ad1aaf, #ad1aaf)" }}>
                Connect Wallet
              </Button>
            </Box>
            <img src={user} alt="Profile" width={34} height={34} style={{ borderRadius: "50%" }} />
          </Box>
        </Box>

        <Box sx={{ display: "flex", flexWrap: "wrap", gap: "40px", justifyContent: "space-between", alignItems: "center", mt: "70px" }}>
          <Box sx={{ flex: "1 1 320px", maxWidth: "520px" }}>
            <Typography component="h1" sx={{ fontSize: "clamp(30px, 4vw, 46px)", fontWeight: 700, lineHeight: 1.25 }}>
              EXPLORE, CREATE AND SELL YOUR NFT’S ON SHIHAMI
            </Typography>
            <Typography sx={{ mt: "30px", color: "#bbb5c6", fontWeight: 300 }}>
              Shihami Is The World’s First And Largest NFT/Avatar Marketplace
            </Typography>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: "30px", mt: "60px" }}>
              <Box sx={{ px: "5px", borderLeft: "3px solid #ad1aaf", borderRight: "3px solid #ad1aaf" }}>
                <Button sx={{ color: "#fff", textTransform: "none", borderRadius: 0, width: 165, height: 48, backgroundImage: "linear-gradient(#ad1aaf, #ad1aaf)" }}>
                  Explore More
                </Button>
              </Box>
              <Box sx={{ px: "5px", borderLeft: "3px solid #ad1aaf", borderRight: "3px solid #ad1aaf" }}>
                <Button color="inherit" sx={{ textTransform: "none", borderRadius: 0, width: 150, height: 48, border: "1px solid #ad1aaf" }}>
                  Create
                </Button>
              </Box>
            </Box>
          </Box>

          <img src={nft} alt="Bleeding Ghost, Living Of The Art, Statue Of Vughae" style={{ width: "482px", maxWidth: "100%" }} />
        </Box>
      </Box>
    </Box>
  );
}