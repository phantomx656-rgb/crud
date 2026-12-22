import { Box, Typography } from "@mui/material";
import { FaYoutube, FaTwitter, FaFacebookF, FaGooglePlusG } from "react-icons/fa";
import logo from '../assets/Rectangle 4.png'

export default function Footer() {
  return (
    <Box component="footer" sx={{ px: "20px", py: "50px", bgcolor: "#140c1f", color: "#9d95a8" }}>
      <Box sx={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "40px", maxWidth: "1000px", mx: "auto" }}>
        <Box sx={{ display: "flex", alignItems: "center", alignSelf: "flex-start", gap: "8px", color: "#fff" }}>
          <img src={logo} alt="Shihami logo" width={44} height={44} />
          <Typography sx={{ fontSize: 32, fontWeight: 700 }}>HIHAMI</Typography>
        </Box>

        <Box sx={{ maxWidth: "300px" }}>
          <Typography sx={{ fontSize: 14, lineHeight: 2 }}>
            Shihami is the world’s leading NFTs marketplace where you can discover, sell and bid NFTs and get rich
          </Typography>
          <Box sx={{ display: "flex", gap: "24px", mt: "24px", fontSize: 22, color: "#ad1aaf" }}>
            <FaYoutube />
            <FaTwitter />
            <FaFacebookF />
            <FaGooglePlusG />
          </Box>
          <Typography sx={{ fontSize: 14, mt: "36px" }}>All rights reserved @Faizansayani</Typography>
        </Box>

        <Box sx={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <Typography sx={{ color: "#fff", fontWeight: 700 }}>About</Typography>
          <Typography sx={{ fontSize: 14 }}>About NFT</Typography>
          <Typography sx={{ fontSize: 14 }}>Live Auctions</Typography>
          <Typography sx={{ fontSize: 14 }}>NFT Blog</Typography>
          <Typography sx={{ fontSize: 14 }}>Activity</Typography>
        </Box>

        <Box sx={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <Typography sx={{ color: "#fff", fontWeight: 700 }}>Support</Typography>
          <Typography sx={{ fontSize: 14 }}>Help & Support</Typography>
          <Typography sx={{ fontSize: 14 }}>Item Details</Typography>
          <Typography sx={{ fontSize: 14 }}>Author Profile</Typography>
          <Typography sx={{ fontSize: 14 }}>Collection</Typography>
        </Box>
      </Box>
    </Box>
  );
}
