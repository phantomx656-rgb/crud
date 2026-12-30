import { Box } from '@mui/material'
import Hero from './components/Hero'
import OffersSection from './components/OffersSection'
import DiscoverSection from './components/DiscoverSection'
import DestinationsSection from './components/DestinationsSection'
import BlogSection from './components/BlogSection'
import Testimonials from './components/Testimonials'
import PromoBanner from './components/PromoBanner'
import Footer from './components/Footer'

const App = () => {
  return (
    <Box sx={{ bgcolor: '#f7f8fa', minHeight: '100vh' }}>
      <Hero />
      <OffersSection />
      <DiscoverSection />
      <DestinationsSection />
      <BlogSection />
      <Testimonials />
      <PromoBanner />
      <Footer />
    </Box>
  )
}

export default App
