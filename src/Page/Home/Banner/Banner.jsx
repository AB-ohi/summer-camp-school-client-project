import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "./Banner.css";

const slides = [
  { image: "https://i.ibb.co/VtQNjHz/Mesa-de-trabajo-1-2x.png", alt: "Explore music at Melody Music Academy" },
  { image: "https://i.ibb.co/FzTGd9H/Artboard-1-2x.png", alt: "Find a music class that inspires you" },
  { image: "https://i.ibb.co/3fF6Jtn/Artboardx.png", alt: "Learn and play with Melody" },
  { image: "https://i.ibb.co/B4nH1tk/Mesa.png", alt: "Make music with us" },
];

const Banner = () => (
  <section className="home-banner" aria-label="Featured music academy highlights">
    <Swiper
      pagination={{ clickable: true }}
      navigation
      autoplay={{ delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true }}
      loop
      modules={[Autoplay, Pagination, Navigation]}
      className="home-banner-swiper"
    >
      {slides.map((slide) => (
        <SwiperSlide key={slide.image}>
          <img src={slide.image} alt={slide.alt} />
        </SwiperSlide>
      ))}
    </Swiper>
  </section>
);

export default Banner;
