import { Box, Button, Typography } from '@mui/material'

import img from '../assets/bg.png'


const OffersSection = () => {
  return (
    <Box sx={{ py: 6, px: 3 }}>
      <Typography
        sx={{
          fontSize: 32,
          fontWeight: 700,
          textAlign: 'center',
          color: '#222222',
          mb: 5,
        }}
      >
        Upcoming Offers
      </Typography>

      <Box
        sx={{
          maxWidth: 1020,
          mx: 'auto',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: 3.5,
        }}
      >
       
        <Box
          sx={{
            width: 300,
            bgcolor: '#ffffff',
            borderRadius: '22px',
            p: 2.5,
            boxShadow: '0 6px 24px rgba(0,0,0,0.06)',
          }}
        >
          <Typography
            sx={{
              fontSize: 16,
              fontWeight: 700,
              textAlign: 'center',
              mb: 1.5,
            }}
          >
            Miami Beaches
          </Typography>
          <img
            src={img}
            alt=""
            style={{
              width: '100%',
              height: '180px',
              objectFit: 'cover',
              borderRadius: '18px',
            }}
          />
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              mt: 1.8,
              mb: 2,
            }}
          >
            <Box
              sx={{
                bgcolor: '#e0f7fa',
                color: '#2482ab',
                px: 1.5,
                py: 0.3,
                borderRadius: '12px',
                fontSize: 11,
                fontWeight: 600,
              }}
            >
              Chill
            </Box>
            <Typography sx={{ fontSize: 11, color: '#666666' }}>
              2 Days, 1 Nights
            </Typography>
            <Typography sx={{ fontSize: 11, color: '#666666' }}>
              20.5.2023
            </Typography>
          </Box>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Typography sx={{ fontSize: 15, fontWeight: 700 }}>
              850$
              <Typography
                component="span"
                sx={{ fontSize: 11, fontWeight: 400, color: '#888888' }}
              >
                /Person
              </Typography>
            </Typography>
            <Button
              sx={{
                bgcolor: '#2482ab',
                color: '#ffffff',
                borderRadius: '20px',
                px: 2.5,
                py: 0.6,
                fontSize: 12,
                textTransform: 'none',
              }}
            >
              Book Now
            </Button>
          </Box>
        </Box>

        
        <Box
          sx={{
            width: 300,
            bgcolor: '#ffffff',
            borderRadius: '22px',
            p: 2.5,
            boxShadow: '0 6px 24px rgba(0,0,0,0.06)',
          }}
        >
          <Typography
            sx={{
              fontSize: 16,
              fontWeight: 700,
              textAlign: 'center',
              mb: 1.5,
            }}
          >
            Japan
          </Typography>
          <img
            src="/images/offer-japan.jpg"
            alt="Japan"
            style={{
              width: '100%',
              height: '180px',
              objectFit: 'cover',
              borderRadius: '18px',
            }}
          />
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              mt: 1.8,
              mb: 2,
            }}
          >
            <Box
              sx={{
                bgcolor: '#fce4ec',
                color: '#d81b60',
                px: 1.5,
                py: 0.3,
                borderRadius: '12px',
                fontSize: 11,
                fontWeight: 600,
              }}
            >
              Relax
            </Box>
            <Typography sx={{ fontSize: 11, color: '#666666' }}>
              2 Days, 1 Nights
            </Typography>
            <Typography sx={{ fontSize: 11, color: '#666666' }}>
              20.5.2023
            </Typography>
          </Box>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Typography sx={{ fontSize: 15, fontWeight: 700 }}>
              1200$
              <Typography
                component="span"
                sx={{ fontSize: 11, fontWeight: 400, color: '#888888' }}
              >
                /Person
              </Typography>
            </Typography>
            <Button
              sx={{
                bgcolor: '#2482ab',
                color: '#ffffff',
                borderRadius: '20px',
                px: 2.5,
                py: 0.6,
                fontSize: 12,
                textTransform: 'none',
              }}
            >
              Book Now
            </Button>
          </Box>
        </Box>

        <Box
          sx={{
            width: 300,
            bgcolor: '#ffffff',
            borderRadius: '22px',
            p: 2.5,
            boxShadow: '0 6px 24px rgba(0,0,0,0.06)',
          }}
        >
          <Typography
            sx={{
              fontSize: 16,
              fontWeight: 700,
              textAlign: 'center',
              mb: 1.5,
            }}
          >
            Dubai
          </Typography>
          <img
            src="/images/offer-dubai.jpg"
            alt="Dubai"
            style={{
              width: '100%',
              height: '180px',
              objectFit: 'cover',
              borderRadius: '18px',
            }}
          />
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              mt: 1.8,
              mb: 2,
            }}
          >
            <Box
              sx={{
                bgcolor: '#e0f7fa',
                color: '#2482ab',
                px: 1.5,
                py: 0.3,
                borderRadius: '12px',
                fontSize: 11,
                fontWeight: 600,
              }}
            >
              Chill
            </Box>
            <Typography sx={{ fontSize: 11, color: '#666666' }}>
              2 Days, 1 Nights
            </Typography>
            <Typography sx={{ fontSize: 11, color: '#666666' }}>
              20.5.2023
            </Typography>
          </Box>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Typography sx={{ fontSize: 15, fontWeight: 700 }}>
              500$
              <Typography
                component="span"
                sx={{ fontSize: 11, fontWeight: 400, color: '#888888' }}
              >
                /Person
              </Typography>
            </Typography>
            <Button
              sx={{
                bgcolor: '#2482ab',
                color: '#ffffff',
                borderRadius: '20px',
                px: 2.5,
                py: 0.6,
                fontSize: 12,
                textTransform: 'none',
              }}
            >
              Book Now
            </Button>
          </Box>
        </Box>

       
        <Box
          sx={{
            width: 300,
            bgcolor: '#ffffff',
            borderRadius: '22px',
            p: 2.5,
            boxShadow: '0 6px 24px rgba(0,0,0,0.06)',
          }}
        >
          <Typography
            sx={{
              fontSize: 16,
              fontWeight: 700,
              textAlign: 'center',
              mb: 1.5,
            }}
          >
            Taj-Mahal
          </Typography>
          <img
            src="/images/offer-tajmahal.jpg"
            alt="Taj-Mahal"
            style={{
              width: '100%',
              height: '180px',
              objectFit: 'cover',
              borderRadius: '18px',
            }}
          />
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              mt: 1.8,
              mb: 2,
            }}
          >
            <Box
              sx={{
                bgcolor: '#fce4ec',
                color: '#d81b60',
                px: 1.5,
                py: 0.3,
                borderRadius: '12px',
                fontSize: 11,
                fontWeight: 600,
              }}
            >
              Relax
            </Box>
            <Typography sx={{ fontSize: 11, color: '#666666' }}>
              2 Days, 1 Nights
            </Typography>
            <Typography sx={{ fontSize: 11, color: '#666666' }}>
              20.5.2023
            </Typography>
          </Box>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Typography sx={{ fontSize: 15, fontWeight: 700 }}>
              350$
              <Typography
                component="span"
                sx={{ fontSize: 11, fontWeight: 400, color: '#888888' }}
              >
                /Person
              </Typography>
            </Typography>
            <Button
              sx={{
                bgcolor: '#2482ab',
                color: '#ffffff',
                borderRadius: '20px',
                px: 2.5,
                py: 0.6,
                fontSize: 12,
                textTransform: 'none',
              }}
            >
              Book Now
            </Button>
          </Box>
        </Box>

        
        <Box
          sx={{
            width: 300,
            bgcolor: '#ffffff',
            borderRadius: '22px',
            p: 2.5,
            boxShadow: '0 6px 24px rgba(0,0,0,0.06)',
          }}
        >
          <Typography
            sx={{
              fontSize: 16,
              fontWeight: 700,
              textAlign: 'center',
              mb: 1.5,
            }}
          >
            New York
          </Typography>
          <img
            src="/images/offer-newyork.jpg"
            alt="New York"
            style={{
              width: '100%',
              height: '180px',
              objectFit: 'cover',
              borderRadius: '18px',
            }}
          />
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              mt: 1.8,
              mb: 2,
            }}
          >
            <Box
              sx={{
                bgcolor: '#e0f7fa',
                color: '#2482ab',
                px: 1.5,
                py: 0.3,
                borderRadius: '12px',
                fontSize: 11,
                fontWeight: 600,
              }}
            >
              Chill
            </Box>
            <Typography sx={{ fontSize: 11, color: '#666666' }}>
              2 Days, 1 Nights
            </Typography>
            <Typography sx={{ fontSize: 11, color: '#666666' }}>
              20.5.2023
            </Typography>
          </Box>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Typography sx={{ fontSize: 15, fontWeight: 700 }}>
              500$
              <Typography
                component="span"
                sx={{ fontSize: 11, fontWeight: 400, color: '#888888' }}
              >
                /Person
              </Typography>
            </Typography>
            <Button
              sx={{
                bgcolor: '#2482ab',
                color: '#ffffff',
                borderRadius: '20px',
                px: 2.5,
                py: 0.6,
                fontSize: 12,
                textTransform: 'none',
              }}
            >
              Book Now
            </Button>
          </Box>
        </Box>

       
        <Box
          sx={{
            width: 300,
            bgcolor: '#ffffff',
            borderRadius: '22px',
            p: 2.5,
            boxShadow: '0 6px 24px rgba(0,0,0,0.06)',
          }}
        >
          <Typography
            sx={{
              fontSize: 16,
              fontWeight: 700,
              textAlign: 'center',
              mb: 1.5,
            }}
          >
            Greece
          </Typography>
          <img
            src="/images/offer-greece.jpg"
            alt="Greece"
            style={{
              width: '100%',
              height: '180px',
              objectFit: 'cover',
              borderRadius: '18px',
            }}
          />
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              mt: 1.8,
              mb: 2,
            }}
          >
            <Box
              sx={{
                bgcolor: '#fce4ec',
                color: '#d81b60',
                px: 1.5,
                py: 0.3,
                borderRadius: '12px',
                fontSize: 11,
                fontWeight: 600,
              }}
            >
              Relax
            </Box>
            <Typography sx={{ fontSize: 11, color: '#666666' }}>
              2 Days, 1 Nights
            </Typography>
            <Typography sx={{ fontSize: 11, color: '#666666' }}>
              20.5.2023
            </Typography>
          </Box>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Typography sx={{ fontSize: 15, fontWeight: 700 }}>
              950$
              <Typography
                component="span"
                sx={{ fontSize: 11, fontWeight: 400, color: '#888888' }}
              >
                /Person
              </Typography>
            </Typography>
            <Button
              sx={{
                bgcolor: '#2482ab',
                color: '#ffffff',
                borderRadius: '20px',
                px: 2.5,
                py: 0.6,
                fontSize: 12,
                textTransform: 'none',
              }}
            >
              Book Now
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  )
}

export default OffersSection
