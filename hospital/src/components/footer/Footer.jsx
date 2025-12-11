import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, ArrowRight, Heart, HeartPulse } from 'lucide-react';
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./footer.css"

 function Footer() {
    const quickLinks = ['Home', 'Services', 'Doctors', 'Contact'];
    const services = ['Cardiology', 'Neurology', 'Orthopedics', 'Emergency Care'];
    const legalLinks = ['Privacy Policy', 'Terms of Service', 'Cookie Policy'];
    const socialIcons = [Facebook, Twitter, Instagram, Linkedin];

    const FooterLink = ({ item, href }) => (
        <li className="mb-2">
            <a 
                href={href}
                className="text-white text-opacity-75 link-hover d-flex align-items-center link-hover-arrow"
            >
                <ArrowRight size={18} className="me-2 arrow-icon" style={{ transition: 'transform 0.3s' }} />
                {item}
            </a>
        </li>
    );

    const ContactItem = ({ Icon, text }) => (
        <li className="d-flex align-items-start mb-3">
            <div className="icon-box me-3">
                <Icon size={20} className="text-white" />
            </div>
            <span className="text-white text-opacity-75 pt-1">{text}</span>
        </li>
    );

    return (
        <footer className="bg-deep-blue text-white pt-5 mt-5">
            <div className="container px-4 px-lg-5">
                <div className="row g-5 pb-5">
                    <div className="col-lg-4 col-md-6 col-12">
                        <div className="mb-4 d-flex align-items-center">
                            <HeartPulse size={32} className="me-2 text-hf-turquoise" strokeWidth={2.5} />
                            <h3 className="fs-3 fw-bold mb-0">HealthFlow</h3>
                        </div>
                        <p className="text-white text-opacity-50 mb-4">
                            Delivering modern healthcare solutions with compassion, 
                            expertise, and cutting-edge technology for a healthier tomorrow.
                        </p>
                        <div className="d-flex gap-2">
                            {socialIcons.map((Icon, index) => (
                                <a 
                                    key={index}
                                    href="#" 
                                    className="icon-box text-white" 
                                    aria-label={Icon.name}
                                >
                                    <Icon size={20} />
                                </a>
                            ))}
                        </div>
                    </div>
                    <div className="col-lg-2 col-md-6 col-12">
                        <h4 className="text-white fs-5 mb-4">Quick Links</h4>
                        <ul className="list-unstyled">
                            {quickLinks.map((item) => (
                                <FooterLink key={item} item={item} href={`#${item.toLowerCase()}`} />
                            ))}
                        </ul>
                    </div>
                    <div className="col-lg-3 col-md-6 col-12">
                        <h4 className="text-white fs-5 mb-4">Our Services</h4>
                        <ul className="list-unstyled">
                            {services.map((item) => (
                                <FooterLink key={item} item={item} href="#" />
                            ))}
                        </ul>
                    </div>
                
                    <div className="col-lg-3 col-md-6 col-12">
                        <h4 className="text-white fs-5 mb-4">Contact Us</h4>
                        <ul className="list-unstyled">
                            <ContactItem 
                                Icon={MapPin} 
                                text="123 Medical Plaza, Healthcare City, HC 12345" 
                            />
                            <ContactItem 
                                Icon={Phone} 
                                text="(555) 123-4567" 
                            />
                            <ContactItem 
                                Icon={Mail} 
                                text="info@healthflow.com" 
                            />
                        </ul>
                    </div>
                </div>
               
                <div className="border-top border-secondary border-opacity-25 pt-4 pb-4">
                    <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
                       
                        <p className="text-white text-opacity-50 mb-0 d-flex align-items-center">
                            &copy; 2025 HealthFlow. Made with 
                            <Heart size={16} className="heart-icon ms-2 me-1" style={{ fontSize: '1rem', fill: 'red' }} /> 
                            for better healthcare.
                        </p>
                     
                        <div className="d-flex flex-wrap gap-4 small">
                            {legalLinks.map((item) => (
                                <a 
                                    key={item}
                                    href="#" 
                                    className="text-white text-opacity-50 link-hover"
                                >
                                    {item}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;