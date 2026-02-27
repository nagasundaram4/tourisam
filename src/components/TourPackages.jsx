import { FiClock, FiMapPin } from 'react-icons/fi';

const packages = [
    {
        title: 'Meenakshi Amman Temple',
        description: 'Marvel at the iconic twin gopurams adorned with thousands of colorful sculptures. A masterpiece of Dravidian architecture and one of India\'s most sacred temples.',
        image: '/images/meenakshi-temple.png',
        price: '₹1,500',
        duration: '3 Hours',
        location: 'Madurai City',
        badge: 'Most Popular',
    },
    {
        title: 'Thirumalai Nayakkar Palace',
        description: 'Step into the 17th-century Indo-Saracenic palace with towering pillars and stunning stucco work. A testament to the grandeur of the Nayak dynasty.',
        image: '/images/thirumalai-palace.png',
        price: '₹1,200',
        duration: '2 Hours',
        location: 'Madurai City',
        badge: 'Heritage',
    },
    {
        title: 'Gandhi Memorial Museum',
        description: 'Explore the life and legacy of Mahatma Gandhi through rare photographs, letters, and the blood-stained garment he wore during his assassination.',
        image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=600&q=80',
        price: '₹800',
        duration: '2 Hours',
        location: 'Madurai City',
        badge: 'Historical',
    },
    {
        title: 'Alagar Kovil Temple',
        description: 'Visit the beautiful Vishnu temple nestled in the lush Alagar Hills. Surrounded by natural beauty, it\'s a perfect blend of devotion and nature.',
        image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=600&q=80',
        price: '₹2,000',
        duration: '5 Hours',
        location: '21 km from Madurai',
        badge: 'Nature & Temple',
    },
    {
        title: 'Rameswaram Day Trip',
        description: 'Journey to the sacred island of Rameswaram, home to the magnificent Ramanathaswamy Temple with the longest corridor of any Indian temple.',
        image: 'https://images.unsplash.com/photo-1621351183012-e2f9972dd9bf?w=600&q=80',
        price: '₹3,500',
        duration: 'Full Day',
        location: '170 km from Madurai',
        badge: 'Day Trip',
    },
    {
        title: 'Madurai Heritage Walk',
        description: 'Discover hidden gems through narrow lanes, bustling bazaars, ancient temples, and local food stalls. Experience the authentic soul of Madurai.',
        image: 'https://images.unsplash.com/photo-1590577976322-3f2a3e3c2ad4?w=600&q=80',
        price: '₹1,000',
        duration: '4 Hours',
        location: 'Madurai City',
        badge: 'Walking Tour',
    },
];

export default function TourPackages() {
    return (
        <section className="section tour-packages" id="packages">
            <div className="container">
                <div className="section-title">
                    <h2>Tour Packages</h2>
                    <p>
                        Handcrafted experiences to explore the best of Madurai and its
                        magnificent surroundings
                    </p>
                    <div className="decorative-line" />
                </div>

                <div className="packages-grid">
                    {packages.map((pkg, index) => (
                        <div className="package-card" key={index}>
                            <div className="package-card-image">
                                <img src={pkg.image} alt={pkg.title} loading="lazy" />
                                <span className="package-card-badge">{pkg.badge}</span>
                            </div>
                            <div className="package-card-content">
                                <h3>{pkg.title}</h3>
                                <p>{pkg.description}</p>
                                <div className="package-card-footer">
                                    <div className="package-price">
                                        {pkg.price} <span>/ person</span>
                                    </div>
                                    <div className="package-details">
                                        <span><FiClock /> {pkg.duration}</span>
                                        <span><FiMapPin /> {pkg.location}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
