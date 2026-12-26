import { Box, Button, Typography } from "@mui/material";
import { Link, NavLink } from "react-router";

export default function Navbar() {
  return (
    <Box
      component="header"
      sx={{
        position: "relative",
        zIndex: 50,
        width: "100%",
        bgcolor: "#272727",
      }}
    >
      <Box
        sx={{
          maxWidth: "1440px",
          mx: "auto",
          px: { xs: "20px", md: "44px" },
          minHeight: "94px",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "20px",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: { xs: "24px", lg: "90px" },
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <Typography
              component={Link}
              to={"/"}
              sx={{
                textDecoration: "none",
                fontFamily: '"Montserrat", sans-serif',
                fontSize: "24px",
                fontWeight: 700,
                lineHeight: 1,
                color: "#ffffff",
                letterSpacing: "-0.3px",
              }}
            >
              DubaiRealty
            </Typography>
            <Typography
              sx={{
                fontSize: "10px",
                fontWeight: 400,
                color: "#bdbdbd",
                letterSpacing: "0.4px",
                mt: "3px",
              }}
            >
              Real Estate
            </Typography>
          </Box>

          <Box
            component="nav"
            sx={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: { xs: "16px", md: "34px" },
            }}
          >
            <NavLink
              style={({ isActive }) =>
                isActive
                  ? { color: "#fcd54c", textDecoration: "none", fontFamily: '"Montserrat", sans-serif', fontSize: "12px", fontWeight: 500, letterSpacing: "0.6px" }
                  : { color: "#ffffff", textDecoration: "none", fontFamily: '"Montserrat", sans-serif', fontSize: "12px", fontWeight: 500, letterSpacing: "0.6px" }
              }
              to={"/"}
              end
            >
              BUY
            </NavLink>

            <NavLink
              style={({ isActive }) =>
                isActive
                  ? { color: "#fcd54c", textDecoration: "none", fontFamily: '"Montserrat", sans-serif', fontSize: "12px", fontWeight: 500, letterSpacing: "0.6px" }
                  : { color: "#ffffff", textDecoration: "none", fontFamily: '"Montserrat", sans-serif', fontSize: "12px", fontWeight: 500, letterSpacing: "0.6px" }
              }
              to={"/blog"}
            >
              BLOG
            </NavLink>
            <NavLink
              style={({ isActive }) =>
                isActive
                  ? { color: "#fcd54c", textDecoration: "none", fontFamily: '"Montserrat", sans-serif', fontSize: "12px", fontWeight: 500, letterSpacing: "0.6px" }
                  : { color: "#ffffff", textDecoration: "none", fontFamily: '"Montserrat", sans-serif', fontSize: "12px", fontWeight: 500, letterSpacing: "0.6px" }
              }
              to={"/about"}
            >
              ABOUT
            </NavLink>

            <NavLink
              style={({ isActive }) =>
                isActive
                  ? { color: "#fcd54c", textDecoration: "none", fontFamily: '"Montserrat", sans-serif', fontSize: "12px", fontWeight: 500, letterSpacing: "0.6px" }
                  : { color: "#ffffff", textDecoration: "none", fontFamily: '"Montserrat", sans-serif', fontSize: "12px", fontWeight: 500, letterSpacing: "0.6px" }
              }
              to={"/contact"}
            >
              CONTACT
            </NavLink>
          </Box>
         </Box>

        <Box sx={{display: "flex",flexWrap: "wrap",alignItems: "center",gap: { xs: "16px", lg: "40px" },}}>
          <Button
            sx={{
              bgcolor: "#fcd54c",
              color: "#272727",
              textTransform: "none",
              borderRadius: 0,
              px: "22px",
              py: "11px",
              fontSize: "13px",
              fontWeight: 600,
              letterSpacing: "0.2px",
            }}
          >
            Book a consultation
          </Button>

          <Box sx={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 600,
                color: "#fcd54c",
              }}
            >
              EN
            </Typography>
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 600,
                color: "#8f8f8f",
              }}
            >
              RU
            </Typography>
          </Box>

          <Typography
            sx={{
              color: "#ffffff",
              fontSize: "13px",
              fontWeight: 600,
              letterSpacing: "0.4px",
              whiteSpace: "nowrap",
            }}
          >
            +7 (212) 674-25-10
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
