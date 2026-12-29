import { Box, TextField, Typography } from '@mui/material'
import {
  FaFacebookSquare,
  FaInstagram,
  FaPhoneAlt,
  FaTwitter,
  FaWhatsapp,
} from 'react-icons/fa'
import { FiSend } from 'react-icons/fi'

import fil from '../assets/image 32 (2).png'

const Footer = () => {
  return (
    <Box>
      <Box sx={{ bgcolor: '#ee2225', py: 2.5, px: 3 }}>
        <Box
          sx={{
            maxWidth: 1180,
            mx: 'auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 3,
          }}
        >
          <Typography
            sx={{
              fontSize: 32,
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
              gap: 1.2,
              color: '#ffffff',
            }}
          >
            <FaWhatsapp size={24} />
            <Typography sx={{ fontWeight: 700, fontSize: 16 }}>
              0823 -1267 - 7711
            </Typography>
          </Box>

          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.2,
              color: '#ffffff',
            }}
          >
            <FaPhoneAlt size={20} />
            <Typography sx={{ fontWeight: 700, fontSize: 16 }}>
              (021) 889 - 0011
            </Typography>
          </Box>

          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 2.5,
              color: '#ffffff',
            }}
          >
            <FaFacebookSquare size={22} />
            <FaTwitter size={22} />
            <FaInstagram size={22} />
          </Box>
        </Box>
      </Box>

      <Box
        sx={{
          bgcolor: '#222629',
          color: '#ffffff',
          pt: 6,
          pb: 3,
          px: 3,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            right: 20,
            bottom: 0,
            zIndex: 0,
          }}
        >
          <img
            src={fil}
            alt=""
            style={{ width: '340px', height: 'auto' }}
          />
        </Box>

        <Box sx={{ maxWidth: 1180, mx: 'auto', position: 'relative', zIndex: 1 }}>
          <Box
            sx={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 10,
              mb: 7,
            }}
          >
            <Box>
              <Typography sx={{ fontWeight: 600, fontSize: 16, mb: 2 }}>
                Company
              </Typography>
              <Typography sx={{ color: '#b5b8bc', fontSize: 13, mb: 1.2 }}>
                About us
              </Typography>
              <Typography sx={{ color: '#b5b8bc', fontSize: 13, mb: 1.2 }}>
                Blog
              </Typography>
              <Typography sx={{ color: '#b5b8bc', fontSize: 13, mb: 1.2 }}>
                Contact us
              </Typography>
              <Typography sx={{ color: '#b5b8bc', fontSize: 13, mb: 1.2 }}>
                Pricing
              </Typography>
              <Typography sx={{ color: '#b5b8bc', fontSize: 13, mb: 1.2 }}>
                Testimonials
              </Typography>
            </Box>

            <Box>
              <Typography sx={{ fontWeight: 600, fontSize: 16, mb: 2 }}>
                Support
              </Typography>
              <Typography sx={{ color: '#b5b8bc', fontSize: 13, mb: 1.2 }}>
                Help center
              </Typography>
              <Typography sx={{ color: '#b5b8bc', fontSize: 13, mb: 1.2 }}>
                Terms of service
              </Typography>
              <Typography sx={{ color: '#b5b8bc', fontSize: 13, mb: 1.2 }}>
                Legal
              </Typography>
              <Typography sx={{ color: '#b5b8bc', fontSize: 13, mb: 1.2 }}>
                Privacy policy
              </Typography>
              <Typography sx={{ color: '#b5b8bc', fontSize: 13, mb: 1.2 }}>
                Status
              </Typography>
            </Box>

            <Box>
              <Typography sx={{ fontWeight: 600, fontSize: 16, mb: 2 }}>
                Stay up to date
              </Typography>
              <Box
                sx={{
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  width: 250,
                }}
              >
                <TextField
                  placeholder="Your email address"
                  size="small"
                  fullWidth
                  sx={{
                    bgcolor: '#ffffff',
                    borderRadius: '8px',
                  }}
                />
                <Box
                  sx={{
                    position: 'absolute',
                    right: 12,
                    color: '#222629',
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  <FiSend size={16} />
                </Box>
              </Box>
            </Box>
          </Box>

          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 2,
            }}
          >
            <Typography sx={{ color: '#a0a4a8', fontSize: 12 }}>
              © 2021 KFCKU. All rights reserved
            </Typography>
            <Typography sx={{ color: '#a0a4a8', fontSize: 12 }}>
              Terms &amp; Conditions &nbsp;|&nbsp; Privacy Policy &nbsp;|&nbsp;
              Sitemap &nbsp;|&nbsp; Disclaimer
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  )
}

export default Footer
