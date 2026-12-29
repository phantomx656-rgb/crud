import { Box } from '@mui/material'
import Hero from './components/Hero'
import MenuStrip from './components/MenuStrip'
import OffersSection from './components/OffersSection'
import MobileAppBanner from './components/MobileAppBanner'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'

const App = () => {
  return (
    <Box sx={{ bgcolor: '#fdf3ee', minHeight: '100vh' }}>
      <Hero />
      <MenuStrip />
      <OffersSection />
      <MobileAppBanner />
      <Testimonials />
      <Footer />
    </Box>
  )
}

export default App
