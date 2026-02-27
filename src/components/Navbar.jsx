import { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { HiMenu, HiX } from 'react-icons/hi';
import { GiTempleDoor } from 'react-icons/gi';

const navLinks = [
    { to: 'hero', label: 'Home' },
    { to: 'packages', label: 'Tour Packages' },
    { to: 'about', label: 'About Us' },
    { to: 'contact', label: 'Contact' },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="container">
                <Link to="hero" smooth duration={600} className="navbar-logo">
                    <GiTempleDoor className="logo-icon" />
                    <span>Madurai Tourism</span>
                </Link>

                <ul className={`navbar-links ${mobileOpen ? 'open' : ''}`}>
                    {/* <button className="mobile-close-btn" onClick={() => setMobileOpen(false)}>
                        <HiX />
                    </button> */}
                    {navLinks.map((link) => (
                        <li key={link.to}>
                            <Link
                                to={link.to}
                                spy
                                smooth
                                offset={-70}
                                duration={600}
                                activeClass="active"
                                onClick={() => setMobileOpen(false)}
                            >
                                {link.label}
                            </Link>
                        </li>
                    ))}
                </ul>

                <button className="navbar-mobile-toggle" onClick={() => setMobileOpen(true)}>
                    <HiMenu />
                </button>
            </div>
        </nav>
    );
}
