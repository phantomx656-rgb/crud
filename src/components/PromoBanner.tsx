import { Box, Button, Typography } from '@mui/material'

const PromoBanner = () => {
  return (
    <Box
      sx={{
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.22), rgba(255,255,255,0.22)), url('/images/banner-ocean.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        py: 12,
        px: 3,
        textAlign: 'center',
      }}
    >
      <Typography
        sx={{
          fontSize: { xs: 26, md: 34 },
          fontWeight: 700,
          color: '#1e1e1e',
          maxWidth: 560,
          mx: 'auto',
          mb: 3,
        }}
      >
        Register now for this weekend and save up to 10%!
      </Typography>

      <Button
        sx={{
          bgcolor: '#2482ab',
          color: '#ffffff',
          borderRadius: '24px',
          px: 5,
          py: 1.2,
          fontSize: 13,
          textTransform: 'none',
        }}
      >
        Book Now
      </Button>
    </Box>
  )
}

export default PromoBanner
