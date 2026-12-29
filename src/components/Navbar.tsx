import { Box, Typography } from '@mui/material'
import { FaRegUser, FaShoppingBasket } from 'react-icons/fa'

const Navbar = () => {
  return (
    <Box
      sx={{
        maxWidth: 1180,
        mx: 'auto',
        px: 3,
        py: 3,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 2,
        position: 'relative',
        zIndex: 2,
      }}
    >
      <Typography
        sx={{
          fontSize: 34,
          fontWeight: 900,
          fontStyle: 'italic',
          color: '#ffffff',
        }}
      >
        KFC
      </Typography>

      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 4,
          flexWrap: 'wrap',
        }}
      >
        <Typography
          sx={{
            color: '#ffffff',
            fontSize: 13,
            fontWeight: 600,
          }}
        >
          ABOUT US
        </Typography>
        <Typography
          sx={{
            color: '#ffffff',
            fontSize: 13,
            fontWeight: 600,
          }}
        >
          FIND US
        </Typography>
        <Typography
          sx={{
            color: '#ffffff',
            fontSize: 13,
            fontWeight: 600,
          }}
        >
          ALL CAMPAIGNS
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: '50%',
              bgcolor: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ef261d',
            }}
          >
            <FaRegUser size={18} />
          </Box>
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: '50%',
              bgcolor: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ef261d',
            }}
          >
            <FaShoppingBasket size={18} />
          </Box>
        </Box>
      </Box>
    </Box>
  )
}

export default Navbar
