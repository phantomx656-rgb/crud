import { Box, Typography } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";
import swiper1 from '../assets/Rectangle 25.png'
import swiper2 from '../assets/Rectangle 26.png'
import swiper3 from '../assets/Rectangle 27.png'
import swiper4 from '../assets/Rectangle 28.png'
import swiper5 from '../assets/Rectangle 29.png'
import swiper6 from '../assets/Rectangle 30.png'
import swiper7 from '../assets/Rectangle 31.png'

export default function Collection() {
  return (
    <Box component="section" sx={{ py: "60px", textAlign: "center", color: "#fff", bgcolor: "#140c1f" }}>
      <Typography>
        Explore Our Newly Released <Box component="span" sx={{ color: "#f06ef0" }}>NFT Collection</Box>
      </Typography>
      <Typography component="h2" sx={{ fontSize: "clamp(36px, 5vw, 60px)", fontWeight: 700, mb: "50px" }}>
        Our Collection
      </Typography>

      <Box sx={{ maxWidth: "1100px", mx: "auto" }}>
        <Swiper
          modules={[EffectCoverflow]}
          effect="coverflow"
          slidesPerView="auto"
          centeredSlides
          loop
          grabCursor
          slideToClickedSlide
          coverflowEffect={{ rotate: 0, stretch: 40, depth: 160, modifier: 1, slideShadows: false }}
        >
          <SwiperSlide style={{ width: 260 }}><img src={swiper1} alt="NFT 1" width={260} /></SwiperSlide>
          <SwiperSlide style={{ width: 260 }}><img src={swiper2} alt="NFT 2" width={260} /></SwiperSlide>
          <SwiperSlide style={{ width: 260 }}><img src={swiper3} alt="NFT 3" width={260} /></SwiperSlide>
          <SwiperSlide style={{ width: 260 }}><img src={swiper4} alt="NFT 4" width={260} /></SwiperSlide>
          <SwiperSlide style={{ width: 260 }}><img src={swiper5} alt="NFT 5" width={260} /></SwiperSlide>
          <SwiperSlide style={{ width: 260 }}><img src={swiper6} alt="NFT 6" width={260} /></SwiperSlide>
          <SwiperSlide style={{ width: 260 }}><img src={swiper7} alt="NFT 7" width={260} /></SwiperSlide>
           
        </Swiper>
      </Box>
    </Box>
  );
}