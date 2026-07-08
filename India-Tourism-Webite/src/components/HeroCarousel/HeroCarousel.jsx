import { Carousel } from 'react-bootstrap';
import './HeroCarousel.css';

const slides = [
  {
    image:
      'https://media.geeksforgeeks.org/wp-content/uploads/20240105125520/1st.jpg',
    alt: 'India travel destination one'
  },
  {
    image:
      'https://media.geeksforgeeks.org/wp-content/uploads/20240105125527/2nd.jpg',
    alt: 'India travel destination two'
  },
  {
    image:
      'https://media.geeksforgeeks.org/wp-content/uploads/20240105125534/3rd.jpg',
    alt: 'India travel destination three'
  },
  {
    image:
      'https://media.geeksforgeeks.org/wp-content/uploads/20240105125539/4th.jpg',
    alt: 'India travel destination four'
  }
];

function HeroCarousel() {
  return (
    <Carousel className="custom-carousel">
      {slides.map((slide) => (
        <Carousel.Item key={slide.image}>
          <img
            className="d-block w-100 carousel-image"
            src={slide.image}
            alt={slide.alt}
          />

          <Carousel.Caption>
            <h3>Explore Incredible India</h3>
            <p>Discover beautiful places and experiences.</p>
          </Carousel.Caption>
        </Carousel.Item>
      ))}
    </Carousel>
  );
}

export default HeroCarousel;    