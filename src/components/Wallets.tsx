import { useState } from "react";
import { Box, Typography } from "@mui/material";
import wallet1 from '../assets/Wallet1.png'
import wallet3 from '../assets/Wallet3.png'
import wallet2 from '../assets/Wallet2.png'
import wallet4 from '../assets/Wallet4.png'
import wallet5 from '../assets/Wallet5.png'

export default function Wallet() {
  const [wallets] = useState([
    { name: "Metamask", img: wallet1 },
    { name: "Binance", img: wallet3 },
    { name: "Trust Wallet", img: wallet2 },
    { name: "Alpha", img: wallet4 },
    { name: "CoinGecko", img: wallet5 },
  ]);

  return (
    <Box
      component="section"
      sx={{
        minHeight: "540px",
        px: "20px",
        py: "60px",
        boxSizing: "border-box",
        textAlign: "center",
        color: "#fff",
        background: "radial-gradient(circle at 0% 10%, #4a1150 0%, #140c1f 30%)",
      }}
    >
      <Typography sx={{ color: "#f06ef0" }}>Trade With World’s Most Trusted And Fastest Wallets</Typography>
      <Typography component="h2" sx={{ fontSize: "clamp(36px, 5vw, 64px)", fontWeight: 700, mt: "15px" }}>
        Wallets We Support
      </Typography>

      <Box sx={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "40px", mt: "80px" }}>
        {wallets.map((wallet) => (
          <img key={wallet.name} src={wallet.img} alt={wallet.name} width={185} />
        ))}
      </Box>
    </Box>
  );
}
