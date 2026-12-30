import { Box, Typography } from '@mui/material'

const Navbar = () => {
  return (
    <Box
      sx={{
        maxWidth: 1120,
        mx: 'auto',
        px: 3,
        py: 3,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 2,
      }}
    >
      <Typography
        sx={{
          fontSize: 26,
          fontWeight: 500,
          letterSpacing: 2,
          color: '#ffffff',
        }}
      >
        TRAVELLO
      </Typography>

      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 3.5,
          flexWrap: 'wrap',
        }}
      >
        <Typography sx={{ color: '#ffffff', fontSize: 13 }}>Home</Typography>
        <Typography sx={{ color: '#ffffff', fontSize: 13 }}>Offers</Typography>
        <Typography sx={{ color: '#ffffff', fontSize: 13 }}>E-book</Typography>
        <Typography sx={{ color: '#ffffff', fontSize: 13 }}>
          Destinations
        </Typography>
        <Typography sx={{ color: '#ffffff', fontSize: 13 }}>Blog</Typography>
        <Typography sx={{ color: '#ffffff', fontSize: 13 }}>
          Testimonial
        </Typography>
        <Typography sx={{ color: '#ffffff', fontSize: 13 }}>
          Contact Us
        </Typography>
      </Box>
    </Box>
  )
}

export default Navbar
