import { Box, Typography } from '@mui/material'
import { FaQuoteLeft } from 'react-icons/fa'

const Testimonials = () => {
  return (
    <Box sx={{ bgcolor: '#fdf3ee', pt: 14, pb: 10, px: 3 }}>
      <Box
        sx={{
          maxWidth: 960,
          mx: 'auto',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'flex-start',
          gap: 4,
        }}
      >
        <Box
          sx={{
            width: 420,
            maxWidth: '100%',
            position: 'relative',
          }}
        >
          <Box
            sx={{
              position: 'absolute',
              top: -32,
              left: -28,
              color: '#f7d5c8',
              zIndex: 0,
            }}
          >
            <FaQuoteLeft size={76} />
          </Box>

          <Typography
            sx={{
              position: 'relative',
              zIndex: 1,
              fontSize: 34,
              fontWeight: 800,
              color: '#18191f',
              mb: 1,
            }}
          >
            Real Stories from
            <br />
            Real Customers
          </Typography>

          <Typography
            sx={{
              position: 'relative',
              zIndex: 1,
              fontSize: 14,
              color: '#474a57',
              mb: 4,
            }}
          >
            Get inspired by these stories.
          </Typography>

          <Box
            sx={{
              ml: 4,
              bgcolor: '#ffffff',
              border: '1px solid #f0e4dd',
              borderRadius: '8px',
              p: 3.5,
              display: 'flex',
              gap: 1.5,
              alignItems: 'flex-start',
            }}
          >
            <Box sx={{ color: '#9ee3ea', mt: 0.3 }}>
              <FaQuoteLeft size={16} />
            </Box>
            <Box>
              <Typography
                sx={{
                  fontSize: 14,
                  color: '#2c2f36',
                }}
              >
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Tempor
                pellentesque a tempus sit tempor facilisi molestie. Lacus mi
                gravida bibendum convallis. Felis fusce mi sollicitudin vel
                adipiscing dictum.
              </Typography>
              <Typography
                sx={{
                  fontSize: 14,
                  fontWeight: 700,
                  color: '#18191f',
                  mt: 2.5,
                }}
              >
                Floyd Miles
              </Typography>
              <Typography sx={{ fontSize: 12, color: '#888888' }}>
                @floydmiles
              </Typography>
            </Box>
          </Box>
        </Box>

        <Box
          sx={{
            width: 420,
            maxWidth: '100%',
            display: 'flex',
            flexDirection: 'column',
            gap: 3.5,
            mt: 4,
          }}
        >
          <Box
            sx={{
              bgcolor: '#ffffff',
              border: '1px solid #f0e4dd',
              borderRadius: '8px',
              p: 3.5,
              display: 'flex',
              gap: 1.5,
              alignItems: 'flex-start',
            }}
          >
            <Box sx={{ color: '#9ee3ea', mt: 0.3 }}>
              <FaQuoteLeft size={16} />
            </Box>
            <Box>
              <Typography
                sx={{
                  fontSize: 14,
                  color: '#2c2f36',
                }}
              >
                Convallis sapien vitae amet, gravida in neque. Lorem facilisis
                iaculis varius tristique porttitor ante non.
              </Typography>
              <Typography
                sx={{
                  fontSize: 14,
                  fontWeight: 700,
                  color: '#18191f',
                  mt: 2.5,
                }}
              >
                Jane Cooper
              </Typography>
              <Typography sx={{ fontSize: 12, color: '#888888' }}>
                @janeeec
              </Typography>
            </Box>
          </Box>

          <Box
            sx={{
              maxWidth: 350,
              bgcolor: '#ffffff',
              border: '1px solid #f0e4dd',
              borderRadius: '8px',
              p: 3.5,
              display: 'flex',
              gap: 1.5,
              alignItems: 'flex-start',
            }}
          >
            <Box sx={{ color: '#9ee3ea', mt: 0.3 }}>
              <FaQuoteLeft size={16} />
            </Box>
            <Box>
              <Typography
                sx={{
                  fontSize: 14,
                  color: '#2c2f36',
                }}
              >
                Lacus mi gravida bibendum convallis. Felis fusce mi sollicitudin
                vel adipiscing dictum.
              </Typography>
              <Typography
                sx={{
                  fontSize: 14,
                  fontWeight: 700,
                  color: '#18191f',
                  mt: 2.5,
                }}
              >
                Kristin Watson
              </Typography>
              <Typography sx={{ fontSize: 12, color: '#888888' }}>
                @watsonkrs
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  )
}

export default Testimonials
