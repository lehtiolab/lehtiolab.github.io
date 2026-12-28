import React, { useState } from 'react';
import { Carousel } from 'react-responsive-carousel';
import "react-responsive-carousel/lib/styles/carousel.min.css";
import './styles/carousel.scss';
import img1 from './assets/img/carousel/meeting-room.webp';
import img2 from './assets/img/carousel/christmas-pic.webp';
import img3 from './assets/img/carousel/team-pic.webp';
import img4 from './assets/img/carousel/travel-pic.webp';
import img6 from './assets/img/carousel/lab-pic-2.webp';
import Loader from './Loader';

const images = [
    { src: img2, alt: 'Lab members at Christmas' },
    { src: img6, alt: 'Working in the lab' },
    { src: img3, alt: 'The Lehtiö lab team' },
    { src: img1, alt: 'The team in a meeting room' },
    { src: img4, alt: 'Lab members on a trip' },
];

const prefersReducedMotion = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function MyCarousel() {
    const [loading, setLoading] = useState(true);
    const [playing, setPlaying] = useState(() => !prefersReducedMotion());

    // The first photo is enough to show the carousel; a failed one must not leave the loader running
    const handleImageReady = () => setLoading(false);

    return (
        <div className="carousel-frame">
            {loading && <div className="carousel-loader"><Loader /></div>}
            <Carousel
                showThumbs={true}
                showStatus={false}
                className="my-carousel"
                autoPlay={playing}
                interval={6000}
                infiniteLoop={true}
            >
                {images.map(({ src, alt }) => (
                    <div key={src} className="carousel-list" style={{ '--slide': `url("${src}")` }}>
                        <img
                            src={src}
                            alt={alt}
                            className="carousel-image"
                            onLoad={handleImageReady}
                            onError={handleImageReady}
                        />
                    </div>
                ))}
            </Carousel>
            <button
                type="button"
                className="carousel-toggle"
                onClick={() => setPlaying((prev) => !prev)}
                aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
            >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                    {playing
                        ? <path d="M6 5h4v14H6zM14 5h4v14h-4z" />
                        : <path d="M8 5v14l11-7z" />}
                </svg>
            </button>
        </div>
    );
}

export default MyCarousel;