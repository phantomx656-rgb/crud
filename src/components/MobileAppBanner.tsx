import { Box, Button, Typography } from '@mui/material'
import { FaApple, FaGooglePlay } from 'react-icons/fa'

import phone1 from '../assets/Screen Shot 2021-11-23 at 19.57 1 (1).png'
import phone2 from '../assets/Screen Shot 2021-11-23 at 19.57 2 (1).png'

const MobileAppBanner = () => {
  return (
    <Box
      sx={{
        bgcolor: '#ffb52e',
        py: 5,
        px: 3,
        mt: 4,
        position: 'relative',
      }}
    >
      <Box
        sx={{
          maxWidth: 1050,
          mx: 'auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: 8,
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            position: 'relative',
          }}
        >
          <img
            src={phone1}
            alt="KFC Mobile App Home"
            style={{
              width: '215px',
              height: 'auto',
              position: 'relative',
              zIndex: 2,
              marginTop: '-55px',
              marginBottom: '-75px',
            }}
          />
          <img
            src={phone2}
            alt="KFC Mobile App Details"
            style={{
              width: '185px',
              height: 'auto',
              position: 'relative',
              zIndex: 1,
              marginLeft: '-40px',
              marginTop: '-35px',
              marginBottom: '-60px',
            }}
          />
        </Box>

        <Box sx={{ maxWidth: 460 }}>
          <Typography
            sx={{
              color: '#ffffff',
              fontSize: 32,
              fontWeight: 700,
              mb: 3.5,
            }}
          >
            Now With Your Favorite Kfc Mobile Application In Your Pocket
          </Typography>

          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            <Button
              sx={{
                bgcolor: '#000000',
                color: '#ffffff',
                borderRadius: '8px',
                px: 2.2,
                py: 1,
                display: 'flex',
                alignItems: 'center',
                gap: 1.2,
              }}
            >
              <FaApple size={24} />
              <Box sx={{ textAlign: 'left' }}>
                <Typography sx={{ fontSize: 9, color: '#d0d0d0' }}>
                  Download on the
                </Typography>
                <Typography sx={{ fontSize: 15, fontWeight: 700 }}>
                  App Store
                </Typography>
              </Box>
            </Button>

            <Button
              sx={{
                bgcolor: '#000000',
                color: '#ffffff',
                borderRadius: '8px',
                px: 2.2,
                py: 1,
                display: 'flex',
                alignItems: 'center',
                gap: 1.2,
              }}
            >
              <FaGooglePlay size={20} color="#3ddc84" />
              <Box sx={{ textAlign: 'left' }}>
                <Typography sx={{ fontSize: 9, color: '#d0d0d0' }}>
                  GET IT ON
                </Typography>
                <Typography sx={{ fontSize: 15, fontWeight: 700 }}>
                  Google Play
                </Typography>
              </Box>
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  )
}

export default MobileAppBanner
