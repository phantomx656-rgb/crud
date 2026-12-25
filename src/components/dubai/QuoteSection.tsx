import { Box, Typography } from "@mui/material";
import projectInterior from "../../assets/dubai/project-interior.jpg";
import projectVillas from "../../assets/dubai/project-villas.jpg";

const columns = [
  {
    image: projectInterior,
    alt: "Luxury apartment interior",
    text: "Sed in sem pellentesque, eleifend erat vitae, tincidunt turpis. Pellentesque augue elit, rutrum sit amet commodo vel, porta quis purus. Nullam faucibus, odio eu bibendum auctor, eros dolor aliquet purus, sit amet pellentesque neque est id tortor. In egestas, erat a dapibus dapibus, mi augue ornare lorem, nec pretium ligula purus nec tellus. Aenean a scelerisque nisi. Nullam pretium fermentum nunc, feugiat placerat urna rutrum eget. Nullam mattis justo consequat risus. Donec imperdiet enim id efficitur pharetra. Nam sollicitudin at est eget auctor. Ut sed ante quis nulla tincidunt auctor. Quisque accumsan pretium tincidunt. Etiam viverra ultrices est vitae suscipit. Pellentesque elementum purus non nisl pharetra consequat. Nunc in venenatis orci.",
  },
  {
    image: projectVillas,
    alt: "Villa with pool",
    text: "Vivamus non diam vel lorem efficitur mattis in gravida ante. Ut ullamcorper dapibus ante, eu tincidunt orci feugiat vel. Curabitur eget lectus lectus. Pellentesque malesuada, felis at accumsan interdum, nisl mi fermentum est, eu suscipit dui lorem a dui. Aliquam rhoncus risus in leo vestibulum efficitur. Suspendisse tortor quam, faucibus a lacinia a, bibendum vitae quam. Suspen disse et metus et orci rutrum dictum eu eu nibh. Suspendisse blandit in diam in rhoncus. Nam volutpat hendrerit enim, sed aliquet quam gravida at. Nullam dictum sagittis nisi, eu porta sem mollis eu. Nulla faucibus sed ipsum sed sodales. Curabitur varius iaculis felis, in aliquet sem suscipit quis. Ut vulputate, magna ac bibendum elementum, nulla magna tincidunt urna, a venenatis dolor arcu sed leo.",
  },
];

export default function QuoteSection() {
  return (
    <Box component="section" sx={{ width: "100%", bgcolor: "#272727" }}>
      <Box
        sx={{
          maxWidth: "1040px",
          mx: "auto",
          px: { xs: "20px", md: "0px" },
          py: { xs: "48px", md: "80px" },
        }}
      >
        {/* Quote */}
        <Box
          sx={{
            border: "1px solid #a8893a",
            px: { xs: "24px", md: "90px" },
            py: { xs: "32px", md: "70px" },
            mb: { xs: "40px", md: "60px" },
          }}
        >
          <Typography
            sx={{
              color: "#ffffff",
              fontSize: { xs: "16px", md: "24px" },
              fontWeight: 400,
              lineHeight: 1.6,
            }}
          >
            “Don’t limit yourself. Many people limit themselves to what they
            think they can do. You can go as far as your mind lets you. What
            you believe, remember, you can achieve.”{" "}
            <Box component="span" sx={{ color: "#fcd54c" }}>
              — Mary Kay Ash
            </Box>
          </Typography>
        </Box>

        {/* Images + text */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
            columnGap: "20px",
            rowGap: "40px",
          }}
        >
          {columns.map((col) => (
            <Box key={col.alt}>
              <Box
                component="img"
                src={col.image}
                alt={col.alt}
                sx={{
                  display: "block",
                  width: "100%",
                  height: { xs: "240px", md: "290px" },
                  objectFit: "cover",
                  mb: { xs: "24px", md: "70px" },
                }}
              />
              <Typography
                sx={{
                  color: "#d9d9d9",
                  fontSize: "14px",
                  lineHeight: 1.7,
                }}
              >
                {col.text}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
