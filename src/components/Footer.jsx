import { Link } from 'react-scroll';
import { GiTempleDoor } from 'react-icons/gi';
import { FiInstagram, FiFacebook, FiTwitter, FiYoutube } from 'react-icons/fi';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <GiTempleDoor className="logo-icon" />
                        <h3>Madurai Tourism</h3>
                        <p>
                            Your trusted partner for exploring the divine temples
                            and cultural treasures of Madurai and Tamil Nadu.
                            Creating unforgettable memories since 2015.
                        </p>
                        <div className="footer-social">
                            <a href="#" aria-label="Instagram"><FiInstagram /></a>
                            <a href="#" aria-label="Facebook"><FiFacebook /></a>
                            <a href="#" aria-label="Twitter"><FiTwitter /></a>
                            <a href="#" aria-label="YouTube"><FiYoutube /></a>
                        </div>
                    </div>

                    <div className="footer-column">
                        <h4>Quick Links</h4>
                        <ul>
                            <li><Link to="hero" smooth duration={600}>Home</Link></li>
                            <li><Link to="packages" smooth duration={600} offset={-70}>Tour Packages</Link></li>
                            <li><Link to="about" smooth duration={600} offset={-70}>About Us</Link></li>
                            <li><Link to="contact" smooth duration={600} offset={-70}>Contact Us</Link></li>
                        </ul>
                    </div>

                    <div className="footer-column">
                        <h4>Popular Places</h4>
                        <ul>
                            <li><a>Meenakshi Temple</a></li>
                            <li><a>Thirumalai Palace</a></li>
                            <li><a>Gandhi Museum</a></li>
                            <li><a>Alagar Kovil</a></li>
                            <li><a>Rameswaram</a></li>
                        </ul>
                    </div>

                    <div className="footer-column">
                        <h4>Contact Info</h4>
                        <ul>
                            <li><a>📍 123 Temple Street, Madurai</a></li>
                            <li><a>📧 info@maduraitourism.com</a></li>
                            <li><a>📞 +91 98765 43210</a></li>
                            <li><a>🕐 Mon - Sat: 9 AM - 6 PM</a></li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>
                        © {currentYear} Madurai Tourism. Made with <span className="heart">❤</span> in Madurai, India.
                    </p>
                </div>
            </div>
        </footer>
    );
}
