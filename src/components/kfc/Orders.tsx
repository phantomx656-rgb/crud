import { Box, IconButton, Typography } from "@mui/material";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import menu1 from "../../assets/kfc/Group 11.png";

const items = [
  { id: 1, title: "9 PCS WINGS BUCKET", img: menu1 },
  { id: 2, title: "SUPER FAMILY HCC", img: menu1 },
  { id: 3, title: "WINGS BUCKET", img: menu1},
  { id: 4, title: "WINGER COMBO BBQ", img: menu1 },
  { id: 5, title: "SNACK BUCKET 1", img: menu1 },
  { id: 6, title: "WINGS BUCKET", img: menu1 },
];

export default function Orders() {
  return (
    <Box sx={{ position: "relative", zIndex: 2, bgcolor: "#ffffff", pt: "40px", pb: "8px" }}>
      <Box
        sx={{
          position: "absolute",
          top: "-24px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "164px",
          height: "50px",
          borderRadius: "30px",
          bgcolor: "#ffbe1a",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Typography sx={{ fontSize: "18px", fontWeight: 700, color: "#ffffff" }}>
          MENU
        </Typography>
      </Box>

      <Box
        sx={{
          maxWidth: "1100px",
          mx: "auto",
          px: "20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <IconButton sx={{ color: "#f23b2b" }}>
          <FiChevronLeft size={44} />
        </IconButton>

        {items.map((item) => (
          <Box
            key={item.id}
            sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}
          >
            <Box
              component="img"
              src={item.img}
              alt={item.title}
              sx={{
                width: "110px",
                height: "90px",
                objectFit: "contain",
                mb: "10px",
                clipPath: "inset(0 0 18% 0)",
              }}
            />
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 700,
                color: "#111111",
                pb: "6px",
               
              }}
            >
              {item.title}
            </Typography>
          </Box>
        ))}

        <IconButton sx={{ color: "#f23b2b" }}>
          <FiChevronRight size={44} />
        </IconButton>
      </Box>
    </Box>
  );
}