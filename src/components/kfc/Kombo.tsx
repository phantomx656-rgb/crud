import { Box, Typography } from "@mui/material";

import image from '../../assets/kfc/image 17.png'

export default function Offers() {
  return (
    <Box sx={{ bgcolor: "#fcefe4", px: "20px", pt: "97px", pb: "47px" }}>
      <Box sx={{ maxWidth: "1100px", mx: "auto" }}>
        <Box sx={{ display: "flex", gap: "19px", mb: "43px" }}>
          <Box sx={{ flex: 1, height: "177px", bgcolor: "#ffffff", borderRadius: "12px", boxShadow: "0 8px 24px rgba(242, 130, 43, 0.15)", display: "flex", alignItems: "center", justifyContent: "space-between", pl: "20px", pr: "12px" }}>
            <Box>
              <Typography sx={{ fontSize: "23px", fontWeight: 800, lineHeight: 1.15, color: "#111111" }}>ANY DAY<br />OFFERS</Typography>
              <Typography sx={{ fontSize: "13px", color: "#888888", my: "18px" }}>KRISPY BURGER</Typography>
              <Typography sx={{ display: "inline-block", px: "18px", py: "7px", borderRadius: "20px", bgcolor: "#f23b2b", color: "#ffffff", fontSize: "14px", fontWeight: 700 }}>Rp. 20,999</Typography>
            </Box>
            <Box component="img" src={image} alt="" sx={{ width: "170px" }} />
          </Box>

          <Box sx={{ flex: 1, height: "177px", bgcolor: "#f22d2b", borderRadius: "12px", boxShadow: "0 8px 24px rgba(242, 130, 43, 0.15)", display: "flex", alignItems: "center", justifyContent: "space-between", pl: "20px", pr: "12px" }}>
            <Box>
              <Typography sx={{ fontSize: "23px", fontWeight: 800, lineHeight: 1.15, color: "#ffffff" }}>ALA KARTE<br />SPECIAL</Typography>
              <Typography sx={{ fontSize: "13px", color: "#ffffff", my: "18px" }}>KOLONEL YAKINIKU</Typography>
              <Typography sx={{ display: "inline-block", px: "18px", py: "7px", borderRadius: "20px", bgcolor: "#ffc71e", color: "#111111", fontSize: "14px", fontWeight: 700 }}>Rp. 35,999</Typography>
            </Box>
            <Box component="img" src={image} alt="" sx={{ width: "160px" }} />
          </Box>

          <Box sx={{ flex: 1, height: "177px", bgcolor: "#ffffff", borderRadius: "12px", boxShadow: "0 8px 24px rgba(242, 130, 43, 0.15)", display: "flex", alignItems: "center", justifyContent: "space-between", pl: "20px", pr: "12px" }}>
            <Box>
              <Typography sx={{ fontSize: "23px", fontWeight: 800, lineHeight: 1.15, color: "#111111" }}>SPECIAL<br />COMBO BOX</Typography>
              <Typography sx={{ fontSize: "13px", color: "#888888", my: "18px" }}>KRISPY BURGER</Typography>
              <Typography sx={{ display: "inline-block", px: "18px", py: "7px", borderRadius: "20px", bgcolor: "#f23b2b", color: "#ffffff", fontSize: "14px", fontWeight: 700 }}>Rp. 55,999</Typography>
            </Box>
            <Box component="img" src={image} alt="" sx={{ width: "170px" }} />
          </Box>
        </Box>

        <Box sx={{ display: "flex", gap: "20px" }}>
          <Box sx={{ flex: 1, height: "198px", bgcolor: "#ffffff", borderRadius: "12px", boxShadow: "0 8px 24px rgba(242, 130, 43, 0.15)", display: "flex", alignItems: "center", justifyContent: "space-between", pl: "27px", pr: "12px" }}>
            <Box>
              <Typography sx={{ fontSize: "23px", fontWeight: 800, lineHeight: 1.15, color: "#111111" }}>SPECIAL COMBO<br />DUOS</Typography>
              <Typography sx={{ fontSize: "13px", color: "#888888", mt: "18px" }}>MAKAN BARENG SAMA SI DIA CUMAN</Typography>
              <Typography sx={{ fontSize: "14px", fontWeight: 700, color: "#f23b2b" }}>Rp.</Typography>
              <Typography sx={{ fontSize: "38px", fontWeight: 900, lineHeight: 1, color: "#f23b2b", ml: "28px", transform: "rotate(-8deg)" }}>50,999</Typography>
            </Box>
            <Box component="img" src={image} alt="" sx={{ width: "250px" }} />
          </Box>

          <Box sx={{ flex: 1, height: "198px", bgcolor: "#ffffff", borderRadius: "12px", boxShadow: "0 8px 24px rgba(242, 130, 43, 0.15)", display: "flex", alignItems: "center", justifyContent: "space-between", pl: "27px", pr: "12px" }}>
            <Box>
              <Typography sx={{ fontSize: "23px", fontWeight: 800, lineHeight: 1.15, color: "#111111" }}>SPECIAL COMBO<br />FAMILY</Typography>
              <Typography sx={{ fontSize: "13px", color: "#888888", mt: "18px" }}>MAKAN BARENG KELUARGA</Typography>
              <Typography sx={{ fontSize: "14px", fontWeight: 700, color: "#f23b2b" }}>Rp.</Typography>
              <Typography sx={{ fontSize: "38px", fontWeight: 900, lineHeight: 1, color: "#f23b2b", ml: "28px", transform: "rotate(-8deg)" }}>190,999</Typography>
            </Box>
            <Box component="img" src={image} alt="" sx={{ width: "270px" }} />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}