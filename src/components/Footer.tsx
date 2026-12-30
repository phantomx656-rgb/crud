import { Box, Button, TextField, Typography } from '@mui/material'
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaPinterestP,
  FaTwitter,
  FaYoutube,
} from 'react-icons/fa'

const Footer = () => {
  return (
    <Box>
      <Box sx={{ bgcolor: '#ffffff', py: 6, px: 3 }}>
        <Box
          sx={{
            maxWidth: 1080,
            mx: 'auto',
            display: 'flex',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 5,
          }}
        >
          {/* Column 1: Stay Connected */}
          <Box sx={{ maxWidth: 220 }}>
            <Typography sx={{ fontSize: 15, fontWeight: 700, mb: 2 }}>
              Stay Connected
            </Typography>
            <Typography sx={{ fontSize: 12, color: '#555555', mb: 1 }}>
              Address: Istanbul, Turkey
            </Typography>
            <Typography sx={{ fontSize: 12, color: '#555555', mb: 2.5 }}>
              Phone: (+90) 985 98 75
            </Typography>
            <Typography sx={{ fontSize: 12, fontWeight: 600, mb: 1.5 }}>
              Follow us on social media
            </Typography>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1.5,
                color: '#333333',
              }}
            >
              <FaTwitter size={16} />
              <FaFacebookF size={16} />
              <FaInstagram size={16} />
              <FaLinkedinIn size={16} />
              <FaPinterestP size={16} />
              <FaYoutube size={16} />
            </Box>
          </Box>

          {/* Column 2: Travello */}
          <Box>
            <Typography sx={{ fontSize: 15, fontWeight: 700, mb: 2 }}>
              Travello
            </Typography>
            <Typography sx={{ fontSize: 12, color: '#555555', mb: 1 }}>
              About Us
            </Typography>
            <Typography sx={{ fontSize: 12, color: '#555555', mb: 1 }}>
              Careers
            </Typography>
            <Typography sx={{ fontSize: 12, color: '#555555', mb: 1 }}>
              Collaboration
            </Typography>
            <Typography sx={{ fontSize: 12, color: '#555555', mb: 1 }}>
              Destinations
            </Typography>
            <Typography sx={{ fontSize: 12, color: '#555555' }}>
              Policies
            </Typography>
          </Box>

          {/* Column 3: On Instagram */}
          <Box sx={{ width: 192 }}>
            <Typography sx={{ fontSize: 15, fontWeight: 700, mb: 2 }}>
              On Instagram
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
              <img
                src="/images/offer-miami.jpg"
                alt="Instagram 1"
                style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '50%',
                  objectFit: 'cover',
                }}
              />
              <img
                src="/images/offer-japan.jpg"
                alt="Instagram 2"
                style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '50%',
                  objectFit: 'cover',
                }}
              />
              <img
                src="/images/offer-dubai.jpg"
                alt="Instagram 3"
                style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '50%',
                  objectFit: 'cover',
                }}
              />
              <img
                src="/images/offer-tajmahal.jpg"
                alt="Instagram 4"
                style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '50%',
                  objectFit: 'cover',
                }}
              />
              <img
                src="/images/offer-newyork.jpg"
                alt="Instagram 5"
                style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '50%',
                  objectFit: 'cover',
                }}
              />
              <img
                src="/images/offer-greece.jpg"
                alt="Instagram 6"
                style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '50%',
                  objectFit: 'cover',
                }}
              />
            </Box>
          </Box>

          {/* Column 4: Newsletter */}
          <Box sx={{ width: 240 }}>
            <Typography sx={{ fontSize: 15, fontWeight: 700, mb: 2 }}>
              Newsletter
            </Typography>
            <Typography sx={{ fontSize: 12, color: '#555555', mb: 1.5 }}>
              Get Updated News And Offers!
            </Typography>
            <TextField
              placeholder="Enter Your Email Address"
              size="small"
              fullWidth
              sx={{
                mb: 1.5,
                '& .MuiOutlinedInput-root': {
                  borderRadius: '24px',
                  fontSize: 12,
                },
              }}
            />
            <Button
              fullWidth
              sx={{
                bgcolor: '#2482ab',
                color: '#ffffff',
                borderRadius: '24px',
                py: 1,
                fontSize: 12,
                textTransform: 'none',
              }}
            >
              Get The Hottest Offers
            </Button>
          </Box>
        </Box>
      </Box>

      <Box sx={{ bgcolor: '#1f2933', py: 2, textAlign: 'center' }}>
        <Typography sx={{ color: '#e0e0e0', fontSize: 12 }}>
          All Rights Reserved for Travello
        </Typography>
      </Box>
    </Box>
  )
}

export default Footer
