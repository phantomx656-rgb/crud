import { Box, Typography } from '@mui/material'
import img from '../assets/image 19.png'

const OffersSection = () => {
  return (
    <Box sx={{ bgcolor: '#fdf3ee', py: 7, px: 3 }}>
      <Box sx={{ maxWidth: 1180, mx: 'auto' }}>
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: 3,
            mb: 3,
          }}
        >
          <Box
            sx={{
              width: 355,
              maxWidth: '100%',
              bgcolor: '#ffffff',
              border: '1px solid #f0e4dd',
              borderRadius: '12px',
              p: 3,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <Box>
              <Typography
                sx={{
                  fontSize: 20,
                  fontWeight: 800,
                  color: '#18191f',
                }}
              >
                ANY DAY
                <br />
                OFFERS
              </Typography>
              <Typography
                sx={{
                  fontSize: 11,
                  color: '#777777',
                  mt: 0.8,
                  mb: 2,
                }}
              >
                KRISPY BURGER
              </Typography>
              <Box
                sx={{
                  bgcolor: '#ef2323',
                  color: '#ffffff',
                  px: 2.2,
                  py: 0.6,
                  borderRadius: '20px',
                  fontSize: 12,
                  fontWeight: 700,
                  width: 'fit-content',
                }}
              >
                Rp. 20,999
              </Box>
            </Box>

            <img
              src={img}
              alt=""
              style={{ width: '145px', height: '135px' }}
            />

          
          </Box>

          <Box
            sx={{
              width: 355,
              maxWidth: '100%',
              bgcolor: '#ef2323',
              borderRadius: '12px',
              p: 3,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Box>
              <Typography
                sx={{
                  fontSize: 20,
                  fontWeight: 800,
                  color: '#ffffff',
                }}
              >
                ALA KARTE
                <br />
                SPECIAL
              </Typography>
              <Typography
                sx={{
                  fontSize: 11,
                  color: '#ffffff',
                  mt: 0.8,
                  mb: 2,
                }}
              >
                KOLONEL YAKINIKU
              </Typography>
              <Box
                sx={{
                  bgcolor: '#ffcb05',
                  color: '#18191f',
                  px: 2.2,
                  py: 0.6,
                  borderRadius: '20px',
                  fontSize: 12,
                  fontWeight: 700,
                  width: 'fit-content',
                }}
              >
                Rp. 35,999
              </Box>
            </Box>

            <img
              src={img}
              alt=""
              style={{
                width: '145px',
                height: '135px',
                borderRadius: '8px',
              }}
            />
          </Box>

          <Box
            sx={{
              width: 355,
              maxWidth: '100%',
              bgcolor: '#ffffff',
              border: '1px solid #f0e4dd',
              borderRadius: '12px',
              p: 3,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <Box>
              <Typography
                sx={{
                  fontSize: 20,
                  fontWeight: 800,
                  color: '#18191f',
                }}
              >
                SPECIAL
                <br />
                COMBO BOX
              </Typography>
              <Typography
                sx={{
                  fontSize: 11,
                  color: '#777777',
                  mt: 0.8,
                  mb: 2,
                }}
              >
                KRISPY BURGER
              </Typography>
              <Box
                sx={{
                  bgcolor: '#ef2323',
                  color: '#ffffff',
                  px: 2.2,
                  py: 0.6,
                  borderRadius: '20px',
                  fontSize: 12,
                  fontWeight: 700,
                  width: 'fit-content',
                }}
              >
                Rp.55,999
              </Box>
            </Box>

            <img
              src={img}
              alt=""
              style={{ width: '150px', height: '135px' }}
            />

           
          </Box>
        </Box>

        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: 3,
          }}
        >
          <Box
            sx={{
              width: 550,
              maxWidth: '100%',
              bgcolor: '#ffffff',
              border: '1px solid #f0e4dd',
              borderRadius: '12px',
              p: 3.5,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 2,
            }}
          >
            <Box>
              <Typography
                sx={{
                  fontSize: 20,
                  fontWeight: 800,
                  color: '#18191f',
                }}
              >
                SPECIAL COMBO
                <br />
                DUOS
              </Typography>
              <Typography
                sx={{
                  fontSize: 11,
                  color: '#777777',
                  mt: 0.8,
                  mb: 1.5,
                }}
              >
                MAKAN BARENG SAMA SI DIA CUMAN
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 0.5 }}>
                <Typography
                  sx={{ fontSize: 12, fontWeight: 700, color: '#ef2323' }}
                >
                  Rp.
                </Typography>
                <Typography
                  sx={{
                    fontSize: 30,
                    fontWeight: 800,
                    color: '#ef2323',
                  }}
                >
                  50,999
                </Typography>
              </Box>
            </Box>

            <img
              src={img}
              alt=""
              style={{ width: '215px', height: '155px' }}
            />
          </Box>

          <Box
            sx={{
              width: 550,
              maxWidth: '100%',
              bgcolor: '#ffffff',
              border: '1px solid #f0e4dd',
              borderRadius: '12px',
              p: 3.5,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 2,
            }}
          >
            <Box>
              <Typography
                sx={{
                  fontSize: 20,
                  fontWeight: 800,
                  color: '#18191f',
                }}
              >
                SPECIAL COMBO
                <br />
                FAMILY
              </Typography>
              <Typography
                sx={{
                  fontSize: 11,
                  color: '#777777',
                  mt: 0.8,
                  mb: 1.5,
                }}
              >
                MAKAN BARENG KELUARGA
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 0.5 }}>
                <Typography
                  sx={{ fontSize: 12, fontWeight: 700, color: '#ef2323' }}
                >
                  Rp.
                </Typography>
                <Typography
                  sx={{
                    fontSize: 30,
                    fontWeight: 800,
                    color: '#ef2323',
                  }}
                >
                  190,999
                </Typography>
              </Box>
            </Box>

            <img
              src={img}
              alt=""
              style={{ width: '225px', height: '155px' }}
            />
          </Box>
        </Box>
      </Box>
    </Box>
  )
}

export default OffersSection
