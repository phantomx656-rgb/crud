import { Box, Button, Typography } from '@mui/material'
import Navbar from './Navbar'
import img from '../assets/Group 4 (1).png'

const Hero = () => {
  return (
    <Box
      sx={{
        bgcolor: '#ef261d',
        position: 'relative',
        overflow: 'hidden',
        pb: 10,
      }}
    >
      <Navbar />

      <Box
        sx={{
          maxWidth: 1180,
          mx: 'auto',
          px: 3,
          pt: 3,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 4,
          position: 'relative',
          zIndex: 1,
        }}
      >
        <Box sx={{ maxWidth: 480 }}>
          <Typography
            sx={{
              color: '#ffffff',
              fontSize: 44,
              fontWeight: 800,
              mb: 2.5,
            }}
          >
            JAGONYA AYAM
            <br />
            BUCKET MENU
            <br />
            CAMPAIGN
          </Typography>

          <Typography
            sx={{
              color: '#ffffff',
              fontSize: 14,
              mb: 4,
            }}
          >
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna id ut
            velit convallis nec sit felis. Non non sagittis aenean enim tellus
            erat semper. Enim a eros urna aliquam, tempor, tortor.
          </Typography>

          <Button
            variant="outlined"
            sx={{
              color: '#ffffff',
              borderColor: '#ffffff',
              borderWidth: 2,
              borderRadius: '30px',
              px: 5,
              py: 1.3,
              fontWeight: 700,
              fontSize: 13,
            }}
          >
            ORDER NOW
          </Button>
        </Box>

        <Box
          sx={{
            position: 'relative',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <img
            src={img}
            alt=""
            style={{
              width: '480px',
              maxWidth: '100%',
            }}
          />
        </Box>
      </Box>
    </Box>
  )
}

export default Hero
