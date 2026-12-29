import { Box, Typography } from '@mui/material'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa'

import img from '../assets/image 12.png'

const MenuStrip = () => {
  return (
    <Box
      sx={{
        bgcolor: '#ffffff',
        position: 'relative',
        pt: 4,
        pb: 3,
        px: 3,
      }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: -6, mb: 3 }}>
        <Box
          sx={{
            bgcolor: '#ffb52e',
            color: '#ffffff',
            px: 5,
            py: 0.8,
            borderRadius: '20px',
            fontWeight: 700,
            fontSize: 13,
          }}
        >
          MENU
        </Box>
      </Box>

      <Box
        sx={{
          maxWidth: 1180,
          mx: 'auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 2,
        }}
      >
        <Box sx={{ color: '#ef261d', display: 'flex', alignItems: 'center' }}>
          <FaChevronLeft size={18} />
        </Box>

        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            width: 140,
          }}
        >
          <img src={img} alt="" style={{ height: '70px' }} />
          <Typography
            sx={{
              fontSize: 10,
              fontWeight: 700,
              color: '#222222',
              mt: 1,
              textAlign: 'center',
            }}
          >
            9 PCS WINGS BUCKET
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            width: 140,
          }}
        >
          <img src={img} alt="" style={{ height: '70px' }} />
          <Typography
            sx={{
              fontSize: 10,
              fontWeight: 700,
              color: '#222222',
              mt: 1,
              textAlign: 'center',
            }}
          >
            SUPER FAMILY HCC
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            width: 140,
          }}
        >
          <img src={img} alt="" style={{ height: '70px' }} />
          <Typography
            sx={{
              fontSize: 10,
              fontWeight: 700,
              color: '#222222',
              mt: 1,
              textAlign: 'center',
            }}
          >
            WINGS BUCKET
          </Typography>
          <Box
            sx={{
              width: 65,
              height: 3,
              bgcolor: '#ef261d',
              mt: 0.8,
              borderRadius: 2,
            }}
          />
        </Box>

        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            width: 140,
          }}
        >
          <img src={img} alt="" style={{ height: '70px' }} />
          <Typography
            sx={{
              fontSize: 10,
              fontWeight: 700,
              color: '#222222',
              mt: 1,
              textAlign: 'center',
            }}
          >
            WINGER COMBO BBQ
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            width: 140,
          }}
        >
          <img src={img} alt="" style={{ height: '70px' }} />
          <Typography
            sx={{
              fontSize: 10,
              fontWeight: 700,
              color: '#222222',
              mt: 1,
              textAlign: 'center',
            }}
          >
            SNACK BUCKET 1
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            width: 140,
          }}
        >
          <img src={img} alt="" style={{ height: '70px' }} />
          <Typography
            sx={{
              fontSize: 10,
              fontWeight: 700,
              color: '#222222',
              mt: 1,
              textAlign: 'center',
            }}
          >
            WINGS BUCKET
          </Typography>
        </Box>

        <Box sx={{ color: '#ef261d', display: 'flex', alignItems: 'center' }}>
          <FaChevronRight size={18} />
        </Box>
      </Box>
    </Box>
  )
}

export default MenuStrip
