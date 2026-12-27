import { Box, InputBase, Typography } from "@mui/material";
import { FaWhatsapp, FaPhoneAlt, FaFacebookSquare, FaTwitter, FaInstagram } from "react-icons/fa";
import colonel from "../../assets/kfc/image 32.png";

export default function Footer() {
  return (
    <Box>
      <Box sx={{ bgcolor: "#ee2028", height: "112px", color: "#ffffff" }}>
        <Box sx={{ maxWidth: "1100px", height: "100%", mx: "auto", px: "20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Typography sx={{ fontSize: "52px", fontWeight: 900, fontStyle: "italic" }}>KFC</Typography>

          <Box sx={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <FaWhatsapp size={44} />
            <Typography sx={{ fontSize: "22px", fontWeight: 700 }}>0823 -1267 - 7711</Typography>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: "30px" }}>
            <FaPhoneAlt size={36} />
            <Typography sx={{ fontSize: "22px", fontWeight: 700 }}>(021) 889 - 0011</Typography>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: "56px" }}>
            <FaFacebookSquare size={32} />
            <FaTwitter size={32} />
            <FaInstagram size={32} />
          </Box>
        </Box>
      </Box>

      <Box sx={{ position: "relative", overflow: "hidden", bgcolor: "#21232b", height: "391px", color: "#ffffff" }}>
        <Box component="img" src={colonel} alt="" sx={{ position: "absolute", top: "12px", right: 0, width: "436px" }} />

        <Box sx={{ position: "relative", maxWidth: "1100px", mx: "auto", px: "20px", pt: "50px" }}>
          <Box sx={{ display: "flex" }}>
            <Box sx={{ width: "178px" }}>
              <Typography sx={{ fontSize: "20px", mb: "22px" }}>Company</Typography>
              <Typography sx={{ fontSize: "15px", lineHeight: "36px", color: "#d9dbe1" }}>
                About us<br />Blog<br />Contact us<br />Pricing<br />Testimonials
              </Typography>
            </Box>

            <Box sx={{ width: "178px" }}>
              <Typography sx={{ fontSize: "20px", mb: "22px" }}>Support</Typography>
              <Typography sx={{ fontSize: "15px", lineHeight: "36px", color: "#d9dbe1" }}>
                Help center<br />Terms of service<br />Legal<br />Privacy policy<br />Status
              </Typography>
            </Box>

            <Box>
              <Typography sx={{ fontSize: "20px", mb: "22px" }}>Stay up to date</Typography>
              <InputBase
                placeholder="Your email address"
                sx={{ width: "239px", height: "37px", px: "12px", bgcolor: "#4d4f56", borderRadius: "8px", color: "#ffffff", fontSize: "14px" }}
              />
            </Box>
          </Box>

          <Box sx={{ display: "flex", justifyContent: "space-between", mt: "72px" }}>
            <Typography sx={{ fontSize: "14px" }}>© 2021 KFCKU. All rights reserved</Typography>
            <Typography sx={{ fontSize: "14px" }}>
              Terms & Conditions  |  Privacy Policy  |  Sitemap  |  Disclaimer
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}