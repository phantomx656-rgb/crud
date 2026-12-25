import { Box, Typography } from "@mui/material";

export default function BestApartment() {
  return (
    <Box
      component="section"
      sx={{
        width: "100%",
        bgcolor: "#272727",
        pt: { xs: "48px", md: "72px" },
        pb: { xs: "64px", md: "96px" },
      }}
    >
      <Box
        sx={{
          maxWidth: "740px",
          mx: "auto",
          px: { xs: "20px", md: "24px" },
        }}
      >
        <Typography
          component="h2"
          sx={{
            fontFamily: '"Montserrat", sans-serif',
            fontSize: { xs: "34px", sm: "48px", md: "62px" },
            fontWeight: 700,
            lineHeight: 1.12,
            color: "#e8e8e8",
            mb: { xs: "24px", md: "36px" },
          }}
        >
          &ldquo;The best apartment
          <br />
          in Dubai we will find
          <br />
          your dream
        </Typography>

        <Typography
          sx={{
            fontSize: { xs: "15px", md: "17px" },
            fontWeight: 400,
            lineHeight: 1.75,
            color: "#e8e8e8",
          }}
        >
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse nibh
          massa, euismod ut libero id, blandit posuere augue. Morbi porta volutpat
          diam egestas ultrices. Phasellus tempus fringilla neque, nec viverra orci
          tristique vel. In efficitur vehicula magna, varius pellentesque nisl
          vehicula vel. Aenean vel sem ac elit commodo finibus in nec massa. Nulla
          facilisi. Nulla vestibulum venenatis sollicitudin. Etiam auctor mollis
          justo eu tincidunt. Aliquam varius varius tortor. Cras id venenatis sem.
          Quisque ut risus ex. Sed et tempor massa. Praesent ac eros hendrerit,
          congue justo ac, molestie urna. Fusce nec neque vitae dolor dapibus
          elementum. Maecenas nec orci quis sem condimentum dapibus varius a lorem.
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </Typography>
      </Box>
    </Box>
  );
}
