import { Box, Button, Typography } from '@mui/material'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa'

const DestinationsSection = () => {
  return (
    <Box
      sx={{
        maxWidth: 1020,
        mx: 'auto',
        py: 7,
        px: 3,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: 4,
      }}
    >
      <Box sx={{ width: 300 }}>
        <Typography
          sx={{
            fontSize: 30,
            fontWeight: 700,
            color: '#222222',
            mb: 2,
          }}
        >
          Destinations You Shouldn&apos;t Miss
        </Typography>

        <Typography
          sx={{
            fontSize: 13,
            color: '#666666',
            lineHeight: 1.7,
            mb: 3,
          }}
        >
          Choose Your Destination and Contact Our Experts for the Best Deals!
        </Typography>

        <Box sx={{ display: 'flex', gap: 1.2 }}>
          <Button
            sx={{
              bgcolor: '#a9b4bd',
              color: '#ffffff',
              minWidth: 36,
              height: 36,
              p: 0,
              borderRadius: '8px',
            }}
          >
            <FaChevronLeft size={12} />
          </Button>

          <Button
            sx={{
              bgcolor: '#2482ab',
              color: '#ffffff',
              minWidth: 36,
              height: 36,
              p: 0,
              borderRadius: '8px',
            }}
          >
            <FaChevronRight size={12} />
          </Button>
        </Box>
      </Box>

      <Box sx={{ display: 'flex', gap: 2.5, flexWrap: 'wrap' }}>
        <Box
          sx={{
            width: 195,
            height: 280,
            borderRadius: '24px',
            overflow: 'hidden',
            position: 'relative',
          }}
        >
          <img
            src="/images/dest-indonesia.jpg"
            alt="Indonesia"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <Box
            sx={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              py: 2,
              background:
                'linear-gradient(transparent, rgba(0, 0, 0, 0.72))',
              textAlign: 'center',
            }}
          >
            <Typography
              sx={{ color: '#ffffff', fontSize: 16, fontWeight: 700 }}
            >
              Indonesia
            </Typography>
          </Box>
        </Box>

        <Box
          sx={{
            width: 195,
            height: 280,
            borderRadius: '24px',
            overflow: 'hidden',
            position: 'relative',
          }}
        >
          <img
            src="/images/offer-greece.jpg"
            alt="Santorini"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <Box
            sx={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              py: 2,
              background:
                'linear-gradient(transparent, rgba(0, 0, 0, 0.72))',
              textAlign: 'center',
            }}
          >
            <Typography
              sx={{ color: '#ffffff', fontSize: 16, fontWeight: 700 }}
            >
              Santorini
            </Typography>
          </Box>
        </Box>

        <Box
          sx={{
            width: 195,
            height: 280,
            borderRadius: '24px',
            overflow: 'hidden',
            position: 'relative',
          }}
        >
          <img
            src="/images/dest-amazon.jpg"
            alt="Amazon"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <Box
            sx={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              py: 2,
              background:
                'linear-gradient(transparent, rgba(0, 0, 0, 0.72))',
              textAlign: 'center',
            }}
          >
            <Typography
              sx={{ color: '#ffffff', fontSize: 16, fontWeight: 700 }}
            >
              Amazon
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  )
}

export default DestinationsSection
