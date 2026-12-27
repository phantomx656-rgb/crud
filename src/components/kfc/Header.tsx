import { Box, Typography } from "@mui/material";
import { FiUser, FiShoppingBag } from "react-icons/fi";

export default function Header() {
  return (
    <Box
      sx={{
        position: "relative",
        zIndex: 2,
        maxWidth: "1100px",
        mx: "auto",
        px: "20px",
        height: "66px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      {/* Logo */}
      <Typography
        sx={{
          fontSize: "44px",
          fontWeight: 900,
          fontStyle: "italic",
          letterSpacing: "-1px",
          color: "#ffffff",
        }}
      >
        KFC
      </Typography>

      <Box sx={{ display: "flex", alignItems: "center", gap: "68px" }}>
        {/* Menu */}
        <Box sx={{ display: "flex", alignItems: "center", gap: "28px" }}>
          <Typography sx={{ fontSize: "17px", fontWeight: 500, color: "#ffffff" }}>
            ABOUT US
          </Typography>
          <Typography sx={{ fontSize: "17px", fontWeight: 500, color: "#ffffff" }}>
            FIND US
          </Typography>
          <Typography sx={{ fontSize: "17px", fontWeight: 500, color: "#ffffff" }}>
            ALL CAMPAIGNS
          </Typography>
        </Box>

        {/* Icons */}
        <Box sx={{ display: "flex", alignItems: "center", gap: "22px" }}>
          <Box
            sx={{
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              bgcolor: "#ffffff",
              color: "#f23b2b",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
            }}
          >
            <FiUser size={20} />
          </Box>

          <Box
            sx={{
              position: "relative",
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              bgcolor: "#ffffff",
              color: "#f23b2b",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
            }}
          >
            <FiShoppingBag size={19} />
            
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
