import { FiShield, FiUsers, FiMap, FiHeart } from 'react-icons/fi';

const features = [
    {
        icon: <FiShield />,
        title: 'Trusted Guides',
        desc: 'Certified local experts',
    },
    {
        icon: <FiUsers />,
        title: 'Small Groups',
        desc: 'Personalized attention',
    },
    {
        icon: <FiMap />,
        title: 'Local Insights',
        desc: 'Hidden gems & stories',
    },
    {
        icon: <FiHeart />,
        title: 'Best Prices',
        desc: 'Value for every budget',
    },
];

export default function AboutUs() {
    return (
        <section className="section about-us" id="about">
            <div className="container">
                <div className="about-grid">
                    <div className="about-image">
                        <img
                            src="/images/meenakshi-temple.png"
                            alt="Madurai Temple Architecture"
                        />
                        <div className="about-image-overlay">
                            <h4>🛕 2,500+ Years of Heritage</h4>
                            <p>One of the oldest continuously inhabited cities in the world</p>
                        </div>
                    </div>

                    <div className="about-text">
                        <h2>
                            About <span className="gold-text">Madurai Tourism</span>
                        </h2>
                        <p>
                            Welcome to Madurai Tourism — your gateway to experiencing the
                            timeless beauty and spiritual grandeur of the Temple City. Known
                            as the <strong>Athens of the East</strong>, Madurai is a city where
                            ancient traditions seamlessly blend with vibrant modern life.
                        </p>
                        <p>
                            Our team of passionate local guides and travel experts has been
                            crafting unforgettable journeys through Madurai and its surrounding
                            treasures for over a decade. From the awe-inspiring Meenakshi Amman
                            Temple to the serene Alagar Hills, from bustling bazaars to the
                            sacred shores of Rameswaram — we bring you the authentic essence
                            of Tamil Nadu's cultural heartland.
                        </p>
                        <div className="about-features">
                            {features.map((feature, index) => (
                                <div className="about-feature-item" key={index}>
                                    <div className="about-feature-icon">{feature.icon}</div>
                                    <div>
                                        <h4>{feature.title}</h4>
                                        <p>{feature.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
