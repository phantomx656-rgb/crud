import { Box, Typography } from '@mui/material'

const Testimonials = () => {
  return (
    <Box sx={{ py: 8, px: 3 }}>
      <Typography
        sx={{
          fontSize: 32,
          fontWeight: 700,
          textAlign: 'center',
          color: '#222222',
          mb: 7,
        }}
      >
        What Customers Say About Us
      </Typography>

      <Box
        sx={{
          maxWidth: 1120,
          mx: 'auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: 4,
        }}
      >
        <Box
          sx={{
            width: 260,
            bgcolor: '#ffffff',
            borderRadius: '20px',
            p: 3,
            textAlign: 'center',
            boxShadow: '0 4px 16px rgba(0,0,0,0.04)',
            opacity: 0.65,
          }}
        >
          <img
            src="/images/avatar-fatima.jpg"
            alt="Customer"
            style={{
              width: '58px',
              height: '58px',
              borderRadius: '50%',
              objectFit: 'cover',
              margin: '-55px auto 12px',
              border: '3px solid #ffffff',
            }}
          />
          <Typography sx={{ fontSize: 13, fontWeight: 600, mb: 1 }}>
            Sara Wilson
          </Typography>
          <Typography sx={{ fontSize: 12, color: '#666666' }}>
            Excepteur sint occaecat cupidatat non proident, sunt in culpa qui
          </Typography>
        </Box>

        <Box
          sx={{
            width: 360,
            bgcolor: '#ffffff',
            borderRadius: '22px',
            p: 4,
            textAlign: 'center',
            boxShadow: '0 8px 28px rgba(0,0,0,0.07)',
          }}
        >
          <img
            src="/images/avatar-fatima.jpg"
            alt="Fatima Taylor"
            style={{
              width: '72px',
              height: '72px',
              borderRadius: '50%',
              objectFit: 'cover',
              margin: '-68px auto 14px',
              border: '3px solid #ffffff',
            }}
          />
          <Typography sx={{ fontSize: 14, fontWeight: 700, mb: 1.5 }}>
            Fatima Taylor
          </Typography>
          <Typography sx={{ fontSize: 13, color: '#444444', lineHeight: 1.7 }}>
            Excepteur sint occaecat cupidatat non proident, sunt in culpa qui
          </Typography>
        </Box>

        <Box
          sx={{
            width: 260,
            bgcolor: '#ffffff',
            borderRadius: '20px',
            p: 3,
            textAlign: 'center',
            boxShadow: '0 4px 16px rgba(0,0,0,0.04)',
            opacity: 0.65,
          }}
        >
          <img
            src="/images/avatar-fatima.jpg"
            alt="Customer"
            style={{
              width: '58px',
              height: '58px',
              borderRadius: '50%',
              objectFit: 'cover',
              margin: '-55px auto 12px',
              border: '3px solid #ffffff',
            }}
          />
          <Typography sx={{ fontSize: 13, fontWeight: 600, mb: 1 }}>
            Lina Ahmed
          </Typography>
          <Typography sx={{ fontSize: 12, color: '#666666' }}>
            Excepteur sint occaecat cupidatat non proident, sunt in culpa qui
          </Typography>
        </Box>
      </Box>

      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 1,
          mt: 4,
        }}
      >
        <Box
          sx={{
            width: 7,
            height: 7,
            borderRadius: '50%',
            bgcolor: '#222222',
          }}
        />
        <Box
          sx={{
            width: 7,
            height: 7,
            borderRadius: '50%',
            bgcolor: '#222222',
          }}
        />
        <Box
          sx={{
            width: 22,
            height: 7,
            borderRadius: '4px',
            bgcolor: '#2482ab',
          }}
        />
        <Box
          sx={{
            width: 7,
            height: 7,
            borderRadius: '50%',
            bgcolor: '#222222',
          }}
        />
        <Box
          sx={{
            width: 7,
            height: 7,
            borderRadius: '50%',
            bgcolor: '#222222',
          }}
        />
      </Box>
    </Box>
  )
}

export default Testimonials
