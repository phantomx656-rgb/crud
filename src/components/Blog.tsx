import { Box, InputBase, Typography } from "@mui/material";
import { FiChevronRight, FiSearch } from "react-icons/fi";
import Navbar from "./dubai/Navbar";
import heroDubai from "../assets/dubai/hero-dubai.jpg";
import videoBalcony from "../assets/dubai/video-balcony.jpg";

const posts = [
  { id: 1, image: heroDubai },
  { id: 2, image: videoBalcony,  },
  { id: 3, image: heroDubai,  },
];

export default function Blog() {
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#272727" }}>
      <Navbar />

      <Box
        sx={{
          maxWidth: "1440px",
          mx: "auto",
          px: { xs: "20px", md: "44px" },
          pt: "20px",
          pb: "80px",
        }}
      >
        {/* Title + search */}
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "20px",
            mb: { xs: "32px", md: "60px" },
          }}
        >
          <Typography
            sx={{
              fontFamily: '"Montserrat", sans-serif',
              fontSize: { xs: "32px", md: "44px" },
              fontWeight: 700,
              color: "#ffffff",
            }}
          >
            Blog
          </Typography>

          <Box
            sx={{
              width: { xs: "100%", sm: "580px" },
              height: "56px",
              border: "1px solid #5c5c5c",
              display: "flex",
              alignItems: "center",
              px: "20px",
              gap: "12px",
            }}
          >
            <InputBase
              placeholder="Search..."
              sx={{
                flex: 1,
                color: "#ffffff",
                fontSize: "13px",
                "& input::placeholder": { color: "#9e9e9e", opacity: 1 },
              }}
            />
            <FiSearch size={20} color="#bdbdbd" />
          </Box>
        </Box>

        
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              md: "repeat(3, 330px)",
            },
            justifyContent: "center",
            gap: "28px",
          }}
        >
          {posts.map((post) => (
            <Box key={post.id}>
              <Box
                component="img"
                src={post.image}
                alt="Commercial property in Abu Dhabi"
                sx={{
                  display: "block",
                  width: "100%",
                  height: "310px",
                  objectFit: "cover",
                  
                }}
              />

              <Box
                sx={{
                  border: "1px solid #a8893a",
                  borderTop: "none",
                  px: "28px",
                  pt: "18px",
                  pb: "16px",
                }}
              >
                <Typography
                  sx={{
                    fontFamily: '"Montserrat", sans-serif',
                    fontSize: "20px",
                    fontWeight: 600,
                    lineHeight: 1.35,
                    color: "#ffffff",
                    mb: "28px",
                  }}
                >
                  Commercial property
                  <br />
                  in Abu Dhabi
                </Typography>

                <Typography
                  sx={{
                    fontSize: "12px",
                    lineHeight: 1.6,
                    color: "#8f8f8f",
                    mb: "20px",
                  }}
                >
                  In Dubai, the final statistics of all transactions related to
                  real estate for the first quarter has been confirmed ...
                </Typography>

                <Box
                  sx={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "10px",
                    color: "#ffffff",
                    cursor: "pointer",
                  }}
                >
                  <Typography sx={{ fontSize: "13px", fontWeight: 600 }}>
                    Learn more
                  </Typography>
                  <FiChevronRight size={18} />
                </Box>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
