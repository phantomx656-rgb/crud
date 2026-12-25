import { Box, Button, Typography } from "@mui/material";
import {
  FaChevronRight,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";
import heroDubai from "../../assets/dubai/hero-dubai.jpg";

export default function HeroSection() {
  return (
    <Box
      component="section"
      id="top"
      sx={{
        width: "100%",
        bgcolor: "#272727",
      }}
    >
      <Box
        sx={{
          maxWidth: "1440px",
          mx: "auto",
          px: { xs: "0px", md: "40px" },
        }}
      >
        <Box
          sx={{
            position: "relative",
            width: "100%",
            minHeight: { xs: "560px", md: "670px" },
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <img
            src={heroDubai}
            alt="Dubai Marina skyline"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center",
            }}
          />

          <Box
            sx={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(90deg, rgba(25,22,28,0.45) 0%, rgba(25,22,28,0.22) 55%, rgba(25,22,28,0.38) 100%)",
            }}
          />

          <Box
            sx={{
              position: "absolute",
              top: { xs: "18px", md: "26px" },
              right: { xs: "14px", md: "24px" },
              zIndex: 10,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "18px",
            }}
          >
            <Box
              sx={{ color: "#ffffff", display: "flex" }}
            >
              <FaFacebookF size={14} />
            </Box>
            <Box
              sx={{ color: "#ffffff", display: "flex" }}
            >
              <FaTwitter size={14} />
            </Box>
            <Box
              sx={{ color: "#ffffff", display: "flex" }}
            >
              <FaYoutube size={14} />
            </Box>
            <Box
              sx={{ color: "#ffffff", display: "flex" }}
            >
              <FaInstagram size={14} />
            </Box>
            <Box
              sx={{ color: "#ffffff", display: "flex" }}
            >
              <FaLinkedinIn size={14} />
            </Box>
          </Box>

          <Box
            sx={{
              position: "relative",
              zIndex: 5,
              flex: 1,
              display: "flex",
              alignItems: "center",
              px: { xs: "24px", sm: "60px", md: "14%", lg: "19%" },
              pt: { xs: "64px", md: "50px" },
              pb: { xs: "40px", md: "70px" },
            }}
          >
            <Box
              sx={{
                py: { xs: "26px", md: "36px" },
                pr: { xs: "24px", md: "40px" },
              }}
            >
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 500,
                  letterSpacing: "1.6px",
                  color: "#f4f4f4",
                  mb: "12px",
                  textTransform: "uppercase",
                }}
              >
                LOREM IPSUM
              </Typography>

              <Typography
                component="h1"
                sx={{
                  fontFamily: '"Montserrat", sans-serif',
                  fontSize: { xs: "36px", sm: "52px", md: "66px" },
                  fontWeight: 700,
                  lineHeight: 1.08,
                  color: "#ffffff",
                  maxWidth: "560px",
                }}
              >
                Welcome Home
                <br />
                <Box component="span" sx={{ color: "#fcd54c" }}>
                  To
                </Box>{" "}
                Luxury
              </Typography>

              <Button
                sx={{
                  mt: { xs: "22px", md: "28px" },
                  minWidth: 0,
                  p: 0,
                  color: "#ffffff",
                  textTransform: "none",
                  fontSize: "14px",
                  fontWeight: 600,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                Book a consultation
                <FaChevronRight size={10} />
              </Button>
            </Box>
          </Box>

          <Box
            sx={{
              position: "relative",
              zIndex: 5,
              display: "flex",
              flexWrap: { xs: "wrap", md: "nowrap" },
              alignItems: "flex-end",
              justifyContent: "space-between",
            }}
          >
            <Box
              sx={{
                flex: { xs: "1 1 100%", md: "0 0 40%" },
                display: "flex",
                alignItems: "center",
                justifyContent: { xs: "center", md: "flex-end" },
                gap: "14px",
                pr: { xs: 0, md: "44px" },
                pb: { xs: "18px", md: "22px" },
              }}
            >
              <Button
                sx={{
                  minWidth: 0,
                  p: "4px 0",
                  color: "#ffffff",
                  fontSize: "12px",
                  fontWeight: 600,
                  letterSpacing: "1.6px",
                }}
              >
                PREV
              </Button>
              <Typography sx={{ color: "#bdbdbd", fontSize: "13px" }}>|</Typography>
              <Button
                sx={{
                  minWidth: 0,
                  p: "4px 0",
                  color: "#cfcfcf",
                  fontSize: "12px",
                  fontWeight: 600,
                  letterSpacing: "1.6px",
                }}
              >
                NEXT
              </Button>
            </Box>

            <Box
              sx={{
                flex: { xs: "1 1 100%", md: "0 0 60%" },
                bgcolor: "#272727",
                px: { xs: "20px", sm: "36px", md: "52px" },
                py: { xs: "22px", md: "28px" },
                display: "flex",
                flexWrap: { xs: "wrap", sm: "nowrap" },
                alignItems: "center",
                justifyContent: "space-between",
                gap: "20px",
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <Typography
                  sx={{
                    fontFamily: '"Montserrat", sans-serif',
                    fontSize: { xs: "34px", md: "44px" },
                    fontWeight: 700,
                    lineHeight: 1,
                    color: "#fcd54c",
                  }}
                >
                  01
                </Typography>
                <Box sx={{ display: "flex", flexDirection: "column" }}>
                  <Typography sx={{ fontSize: "12px", fontWeight: 600, color: "#f2f2f2", lineHeight: 1.4 }}>
                    Lorem Ipsum
                  </Typography>
                  <Typography sx={{ fontSize: "12px", fontWeight: 400, color: "#cfcfcf", lineHeight: 1.4 }}>
                    Dolorem apset
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <Typography
                  sx={{
                    fontFamily: '"Montserrat", sans-serif',
                    fontSize: { xs: "34px", md: "44px" },
                    fontWeight: 700,
                    lineHeight: 1,
                    color: "#ffffff",
                  }}
                >
                  02
                </Typography>
                <Box sx={{ display: "flex", flexDirection: "column" }}>
                  <Typography sx={{ fontSize: "12px", fontWeight: 600, color: "#f2f2f2", lineHeight: 1.4 }}>
                    Lorem Ipsum
                  </Typography>
                  <Typography sx={{ fontSize: "12px", fontWeight: 400, color: "#cfcfcf", lineHeight: 1.4 }}>
                    Dolorem apset
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <Typography
                  sx={{
                    fontFamily: '"Montserrat", sans-serif',
                    fontSize: { xs: "34px", md: "44px" },
                    fontWeight: 700,
                    lineHeight: 1,
                    color: "#ffffff",
                  }}
                >
                  03
                </Typography>
                <Box sx={{ display: "flex", flexDirection: "column" }}>
                  <Typography sx={{ fontSize: "12px", fontWeight: 600, color: "#f2f2f2", lineHeight: 1.4 }}>
                    Lorem Ipsum
                  </Typography>
                  <Typography sx={{ fontSize: "12px", fontWeight: 400, color: "#cfcfcf", lineHeight: 1.4 }}>
                    Dolorem apset
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
