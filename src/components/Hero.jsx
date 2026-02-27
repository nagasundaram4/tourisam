import { Link } from 'react-scroll';
import { useMemo } from 'react';

export default function Hero() {
    const particles = useMemo(() => {
        return Array.from({ length: 20 }, (_, i) => ({
            id: i,
            left: `${Math.random() * 100}%`,
            top: `${60 + Math.random() * 40}%`,
            delay: `${Math.random() * 6}s`,
            size: `${2 + Math.random() * 4}px`,
        }));
    }, []);

    return (
        <section className="hero" id="hero">
            <div className="hero-bg">
                <img
                    src="/images/hero-banner.png"
                    alt="Madurai Meenakshi Amman Temple"
                    loading="eager"
                />
            </div>
            <div className="hero-overlay" />

            <div className="hero-particles">
                {particles.map((p) => (
                    <span
                        key={p.id}
                        className="particle"
                        style={{
                            left: p.left,
                            top: p.top,
                            animationDelay: p.delay,
                            width: p.size,
                            height: p.size,
                        }}
                    />
                ))}
            </div>

            <div className="hero-content">
                <div className="hero-badge">
                    🛕 Discover the Temple City of India
                </div>
                <h1>
                    Explore the Divine<br />
                    <span className="gold-text">Madurai & Beyond</span>
                </h1>
                <p>
                    Immerse yourself in 2,500 years of history, magnificent temples,
                    vibrant culture, and unforgettable experiences in the Athens of the East.
                </p>
                <div className="hero-buttons">
                    <Link to="packages" smooth duration={600} offset={-70}>
                        <button className="btn btn-primary">
                            View Tour Packages
                        </button>
                    </Link>
                    <Link to="contact" smooth duration={600} offset={-70}>
                        <button className="btn btn-outline">
                            Contact Us
                        </button>
                    </Link>
                </div>
            </div>
        </section>
    );
}
