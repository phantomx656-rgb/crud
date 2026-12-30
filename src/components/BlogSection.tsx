import { Box, Typography } from '@mui/material'
import { FaPlusSquare } from 'react-icons/fa'

const BlogSection = () => {
  return (
    <Box sx={{ py: 7, px: 3 }}>
      <Typography
        sx={{
          fontSize: 32,
          fontWeight: 700,
          textAlign: 'center',
          color: '#222222',
          mb: 6,
        }}
      >
        Read Before You Travel
      </Typography>

      <Box sx={{ maxWidth: 960, mx: 'auto' }}>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 5,
            mb: 6,
          }}
        >
          <img
            src="/images/blog-nusapenida.jpg"
            alt="Nusa Penida Island Guide"
            style={{
              width: '440px',
              maxWidth: '100%',
              height: '280px',
              objectFit: 'cover',
              borderRadius: '26px',
            }}
          />

          <Box sx={{ flex: 1, minWidth: 260 }}>
            <Typography sx={{ fontSize: 22, fontWeight: 700, mb: 2 }}>
              NUSA PENIDA ISLAND GUIDE
            </Typography>

            <Typography
              sx={{
                fontSize: 14,
                color: '#555555',
                lineHeight: 1.8,
                mb: 2.5,
              }}
            >
              The beautiful, exotic Nusa Penida island lies just 25 kilometers
              from Bali, the most famous tourist destination in Indonesia.
            </Typography>

            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                color: '#222222',
              }}
            >
              <FaPlusSquare size={16} />
              <Typography sx={{ fontSize: 13, fontWeight: 600 }}>
                Read More
              </Typography>
            </Box>
          </Box>
        </Box>

        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap-reverse',
            gap: 5,
          }}
        >
          <Box sx={{ flex: 1, minWidth: 260 }}>
            <Typography sx={{ fontSize: 22, fontWeight: 700, mb: 2 }}>
              17 BEST WATERFALLS IN INDONESIA
            </Typography>

            <Typography
              sx={{
                fontSize: 14,
                color: '#555555',
                lineHeight: 1.8,
                mb: 2.5,
              }}
            >
              Putting together an Indonesia waterfall guide is tough, because
              there are so many great waterfalls in this country.
            </Typography>

            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                color: '#222222',
              }}
            >
              <FaPlusSquare size={16} />
              <Typography sx={{ fontSize: 13, fontWeight: 600 }}>
                Read More
              </Typography>
            </Box>
          </Box>

          <img
            src="/images/blog-waterfalls.jpg"
            alt="17 Best Waterfalls in Indonesia"
            style={{
              width: '440px',
              maxWidth: '100%',
              height: '280px',
              objectFit: 'cover',
              borderRadius: '26px',
            }}
          />
        </Box>
      </Box>
    </Box>
  )
}

export default BlogSection
