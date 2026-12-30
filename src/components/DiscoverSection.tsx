import { Box, Button, Typography } from '@mui/material'

const DiscoverSection = () => {
  return (
    <Box sx={{ bgcolor: '#f3f2ee', py: 8, px: 3, my: 6 }}>
      <Box
        sx={{
          maxWidth: 1020,
          mx: 'auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 6,
        }}
      >
        <img
          src="/images/discover-book.jpg"
          alt="Discover the world guide book"
          style={{
            width: '400px',
            maxWidth: '100%',
            borderRadius: '16px',
          }}
        />

        <Box sx={{ maxWidth: 460 }}>
          <Typography
            sx={{
              color: '#2482ab',
              fontSize: 32,
              fontWeight: 700,
              mb: 2,
            }}
          >
            Discover the world with us
          </Typography>

          <Typography
            sx={{
              fontSize: 14,
              color: '#555555',
              lineHeight: 1.8,
              mb: 3.5,
            }}
          >
            Would you explore nature paradise in the world, let&apos;s find the
            best destination in world with us. Would you explore nature paradise
            in the world, let&apos;s find the best destination in world with us.
          </Typography>

          <Button
            sx={{
              bgcolor: '#2482ab',
              color: '#ffffff',
              borderRadius: '24px',
              px: 3.5,
              py: 1.2,
              fontSize: 13,
              textTransform: 'none',
            }}
          >
            Download Guide Book
          </Button>
        </Box>
      </Box>
    </Box>
  )
}

export default DiscoverSection
