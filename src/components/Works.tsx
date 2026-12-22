import { Box, Typography } from "@mui/material";
import step1 from '../assets/Step1.png'
import step2 from '../assets/Step2.png'
import step3 from '../assets/Step3.png'
import step4 from '../assets/Group 36713.png'


export default function Works() {
  return (
    <Box component="section" sx={{ px: "20px", py: "60px", textAlign: "center", color: "#fff", bgcolor: "#140c1f" }}>
      <Typography component="h2" sx={{ fontSize: "clamp(32px, 4vw, 48px)" }}>
        How it works
      </Typography>

      <Box sx={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "30px", maxWidth: "1100px", mx: "auto", mt: "60px" }}>
        <Box>
          <img src={step1} alt="" width={80} height={80} />
          <Typography sx={{ mt: "15px" }}>Set Up Your Wallet</Typography>
        </Box>
        <Box>
          <img src={step2} alt="" width={80} height={80} />
          <Typography sx={{ mt: "15px" }}>Create Your Collection</Typography>
        </Box>
        <Box>
          <img src={step3} alt="" width={80} height={80} />
          <Typography sx={{ mt: "15px" }}>Add Your NFTs</Typography>
        </Box>
        <Box>
          <img src={step4} alt="" width={80} height={80} />
          <Typography sx={{ mt: "15px" }}>List Them For Sale</Typography>
        </Box>
      </Box>
    </Box>
  );
}
