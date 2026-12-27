import { Box, Typography } from "@mui/material";

export default function Stories() {
  return (
    <Box sx={{ bgcolor: "#fcefe4", px: "20px", py: "50px" }}>
      <Box sx={{ display: "flex", justifyContent: "center", gap: "28px" }}>
        <Box sx={{ width: "420px" }}>
          <Typography sx={{ fontSize: "46px", fontWeight: 800, lineHeight: 1.3, color: "#18191f" }}>
            Real Stories from
            <br />
            Real Customers
          </Typography>
          <Typography sx={{ fontSize: "17px", color: "#18191f", mt: "12px", mb: "36px" }}>
            Get inspired by these stories.
          </Typography>

          <Box sx={{ width: "420px", height: "310px", boxSizing: "border-box", p: "30px", bgcolor: "#ffffff", borderRadius: "8px", boxShadow: "0 10px 30px rgba(0, 0, 0, 0.06)", display: "flex", gap: "16px" }}>
            <Box sx={{ color: "#c2eef0" }}>
             
            </Box>
            <Box>
              <Typography sx={{ fontSize: "16px", lineHeight: "28px", color: "#18191f" }}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Tempor pellentesque a tempus sit tempor facilisi molestie. Lacus mi gravida bibendum convallis. Felis fusce mi sollicitudin vel adipiscing dictum.
              </Typography>
              <Typography sx={{ fontSize: "17px", fontWeight: 700, color: "#18191f", mt: "24px" }}>Floyd Miles</Typography>
              <Typography sx={{ fontSize: "13px", color: "#969bab" }}>@floydmiles</Typography>
            </Box>
          </Box>
        </Box>

        <Box sx={{ display: "flex", flexDirection: "column", gap: "34px" }}>
          <Box sx={{ width: "420px", height: "310px", boxSizing: "border-box", p: "30px", bgcolor: "#ffffff", borderRadius: "8px", boxShadow: "0 10px 30px rgba(0, 0, 0, 0.06)", display: "flex", gap: "16px" }}>
            <Box sx={{ color: "#c2eef0" }}>
             
            </Box>
            <Box>
              <Typography sx={{ fontSize: "16px", lineHeight: "28px", color: "#18191f" }}>
                Convallis sapien vitae amet, gravida in neque. Lorem facilisis iaculis varius tristique porttitor ante non.
              </Typography>
              <Typography sx={{ fontSize: "17px", fontWeight: 700, color: "#18191f", mt: "24px" }}>Jane Cooper</Typography>
              <Typography sx={{ fontSize: "13px", color: "#969bab" }}>@janeeec</Typography>
            </Box>
          </Box>

          <Box sx={{ width: "420px", height: "310px", boxSizing: "border-box", p: "30px", bgcolor: "#ffffff", borderRadius: "8px", boxShadow: "0 10px 30px rgba(0, 0, 0, 0.06)", display: "flex", gap: "16px" }}>
            <Box sx={{ color: "#c2eef0" }}>
             
            </Box>
            <Box>
              <Typography sx={{ fontSize: "16px", lineHeight: "28px", color: "#18191f" }}>
                Lacus mi gravida bibendum convallis. Felis fusce mi sollicitudin vel adipiscing dictum.
              </Typography>
              <Typography sx={{ fontSize: "17px", fontWeight: 700, color: "#18191f", mt: "24px" }}>Kristin Watson</Typography>
              <Typography sx={{ fontSize: "13px", color: "#969bab" }}>@watsonkrs</Typography>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}