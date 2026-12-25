import { Box, Button, Typography } from "@mui/material";
import { FaChevronRight } from "react-icons/fa";
import projectVillas from "../../assets/dubai/project-villas.jpg";
import projectHouses from "../../assets/dubai/project-houses.jpg";
import projectInterior from "../../assets/dubai/project-interior.jpg";

export default function LatestProjects() {
  return (
    <Box
      component="section"
      id="latest-projects"
      sx={{
        width: "100%",
        bgcolor: "#272727",
        pt: { xs: "56px", md: "84px" },
        pb: { xs: "64px", md: "96px" },
      }}
    >
      <Box
        sx={{
          maxWidth: "1440px",
          mx: "auto",
          px: { xs: "20px", md: "40px" },
        }}
      >
        <Box
          sx={{
            maxWidth: "1080px",
            mx: "auto",
            mb: { xs: "28px", md: "44px" },
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "20px",
          }}
        >
          <Typography
            component="h2"
            sx={{
              fontFamily: '"Montserrat", sans-serif',
              fontSize: { xs: "30px", md: "42px" },
              fontWeight: 700,
              color: "#ffffff",
              letterSpacing: "-0.4px",
            }}
          >
            Latest projects
          </Typography>

          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: { xs: "18px", sm: "32px" },
            }}
          >
            <Button
              sx={{
                minWidth: 0,
                p: 0,
                textTransform: "none",
                fontSize: "13px",
                fontWeight: 600,
                color: "#fcd54c",
              }}
            >
              All
            </Button>

            <Button
              sx={{
                minWidth: 0,
                p: 0,
                textTransform: "none",
                fontSize: "13px",
                fontWeight: 500,
                color: "#ffffff",
              }}
            >
              Building
            </Button>

            <Button
              sx={{
                minWidth: 0,
                p: 0,
                textTransform: "none",
                fontSize: "13px",
                fontWeight: 500,
                color: "#ffffff",
              }}
            >
              Interior
            </Button>

            <Button
              sx={{
                minWidth: 0,
                p: 0,
                ml: { xs: 0, sm: "12px" },
                textTransform: "none",
                fontSize: "13px",
                fontStyle: "italic",
                fontWeight: 400,
                color: "#9a9a9a",
              }}
            >
              View all projects
            </Button>
          </Box>
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              lg: "repeat(4, 1fr)",
            },
            gap: "24px",
          }}
        >
          <Box
            sx={{
              position: "relative",
              minHeight: { xs: "380px", md: "430px" },
              overflow: "hidden",
            }}
          >
            <img
              src={projectVillas}
              alt="Villas"
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
            <Box
              sx={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(180deg, rgba(0,0,0,0) 52%, rgba(0,0,0,0.68) 100%)",
              }}
            />
            <Typography
              component="h3"
              sx={{
                position: "absolute",
                left: "28px",
                bottom: "28px",
                fontFamily: '"Montserrat", sans-serif',
                fontSize: "24px",
                fontWeight: 700,
                color: "#ffffff",
              }}
            >
              Villas
            </Typography>
          </Box>

          <Box
            sx={{
              bgcolor: "#fcd54c",
              color: "#272727",
              minHeight: { xs: "380px", md: "430px" },
              p: { xs: "28px", md: "34px" },
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <Typography
              component="h3"
              sx={{
                fontFamily: '"Montserrat", sans-serif',
                fontSize: "24px",
                fontWeight: 700,
                color: "#272727",
              }}
            >
              Dubai
            </Typography>

            <Typography
              sx={{
                fontSize: "15px",
                lineHeight: 1.55,
                color: "#2d2d2d",
                my: "24px",
              }}
            >
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Consequat
              molestie integer aliquam consectetur. Faucibus vitae dui massa tellus
              magna sit.
            </Typography>

            <Button
              sx={{
                alignSelf: "flex-start",
                minWidth: 0,
                p: 0,
                textTransform: "none",
                fontSize: "14px",
                fontWeight: 700,
                color: "#272727",
                display: "inline-flex",
                alignItems: "center",
                gap: "12px",
              }}
            >
              See project
              <FaChevronRight size={10} />
            </Button>
          </Box>

          <Box
            sx={{
              position: "relative",
              minHeight: { xs: "380px", md: "430px" },
              overflow: "hidden",
            }}
          >
            <img
              src={projectHouses}
              alt="Houses"
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
            <Box
              sx={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(180deg, rgba(0,0,0,0) 52%, rgba(0,0,0,0.68) 100%)",
              }}
            />
            <Typography
              component="h3"
              sx={{
                position: "absolute",
                left: "28px",
                bottom: "28px",
                fontFamily: '"Montserrat", sans-serif',
                fontSize: "24px",
                fontWeight: 700,
                color: "#ffffff",
              }}
            >
              Houses
            </Typography>
          </Box>

          <Box
            sx={{
              position: "relative",
              minHeight: { xs: "380px", md: "430px" },
              overflow: "hidden",
            }}
          >
            <img
              src={projectInterior}
              alt="Villas interior"
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
            <Box
              sx={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(180deg, rgba(0,0,0,0) 52%, rgba(0,0,0,0.68) 100%)",
              }}
            />
            <Typography
              component="h3"
              sx={{
                position: "absolute",
                left: "28px",
                bottom: "28px",
                fontFamily: '"Montserrat", sans-serif',
                fontSize: "24px",
                fontWeight: 700,
                color: "#ffffff",
              }}
            >
              Villas
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

