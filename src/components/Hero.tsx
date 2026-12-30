import { Box, Typography } from '@mui/material'
import { FaCalendarAlt, FaHotel, FaPlane } from 'react-icons/fa'
import Navbar from './Navbar'

import img from '../assets/bg.png'


const Hero = () => {
  return (
    <Box sx={{ mb: 8 }}>
      <Box
        sx={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.22), rgba(0,0,0,0.22)), url('/images/hero-lake.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          minHeight: 540,
          pb: 14,
        }}
      >
        <Navbar />

        <Typography
          sx={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: { xs: 38, md: 64 },
            fontWeight: 700,
            color: '#ffffff',
            textAlign: 'center',
            mt: 12,
            px: 2,
          }}
        >
          Explore, Dream, Travel
        </Typography>
      </Box>

      <Box
        sx={{
          maxWidth: 740,
          mx: 'auto',
          mt: -11,
          px: 2,
          position: 'relative',
          zIndex: 2,
        }}
      >
        <Box
          sx={{
            bgcolor: 'rgba(255,255,255,0.88)',
            width: 'fit-content',
            p: 1.5,
            borderRadius: '20px 20px 0 0',
            display: 'flex',
            gap: 1,
          }}
        >
          <Box
            sx={{
              bgcolor: '#2482ab',
              color: '#ffffff',
              borderRadius: '20px',
              px: 2.5,
              py: 0.8,
              display: 'flex',
              alignItems: 'center',
              gap: 1,
            }}
          >
            <FaPlane size={14} />
            <Typography sx={{ fontSize: 13, fontWeight: 500 }}>
              Flight
            </Typography>
          </Box>

          <Box
            sx={{
              color: '#222222',
              borderRadius: '20px',
              px: 2.5,
              py: 0.8,
              display: 'flex',
              alignItems: 'center',
              gap: 1,
            }}
          >
            <FaHotel size={14} />
            <Typography sx={{ fontSize: 13, fontWeight: 500 }}>
              Hotel
            </Typography>
          </Box>
        </Box>

        <Box
          sx={{
            bgcolor: 'rgba(255,255,255,0.92)',
            borderRadius: '0 24px 24px 24px',
            p: 3,
            boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
            display: 'flex',
            flexWrap: 'wrap',
            gap: 2.5,
          }}
        >
          <Box
            sx={{
              flex: 1,
              minWidth: 250,
              bgcolor: '#ffffff',
              border: '1px solid #ececec',
              borderRadius: '20px',
              px: 3,
              py: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Box>
              <Typography sx={{ fontSize: 12, color: '#888888', mb: 0.5 }}>
                Living From
              </Typography>
              <Typography sx={{ fontSize: 15, fontWeight: 600 }}>
                Dubai
              </Typography>
            </Box>

            <Box
              sx={{
                width: 34,
                height: 34,
                borderRadius: '50%',
                border: '1px dashed #c8c8c8',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#777777',
              }}
            >
              <FaPlane size={13} />
            </Box>

            <Box sx={{ textAlign: 'right' }}>
              <Typography sx={{ fontSize: 12, color: '#888888', mb: 0.5 }}>
                Going to
              </Typography>
              <Typography sx={{ fontSize: 15, fontWeight: 600 }}>
                Istanbul
              </Typography>
            </Box>
          </Box>

          <Box
            sx={{
              flex: 1,
              minWidth: 250,
              bgcolor: '#ffffff',
              border: '1px solid #ececec',
              borderRadius: '20px',
              px: 3,
              py: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Box>
              <Typography sx={{ fontSize: 12, color: '#888888', mb: 0.5 }}>
                Leave
              </Typography>
              <Typography sx={{ fontSize: 15, fontWeight: 600 }}>
                23 Jan, Sat
              </Typography>
            </Box>

            <Box
              sx={{
                width: 34,
                height: 34,
                borderRadius: '50%',
                border: '1px dashed #c8c8c8',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#777777',
              }}
            >
              <FaCalendarAlt size={13} />
            </Box>

            <Box sx={{ textAlign: 'right' }}>
              <Typography sx={{ fontSize: 12, color: '#888888', mb: 0.5 }}>
                Return
              </Typography>
              <Typography sx={{ fontSize: 15, fontWeight: 600 }}>
                14 Jan, Thu
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  )
}

export default Hero
