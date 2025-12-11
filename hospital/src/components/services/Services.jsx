import { Heart, Brain, Bone, Eye, Stethoscope, Activity, Baby, Syringe } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import client from '../../utils/strapi';
import './services.css';

const iconMap = {
  cardiology: Heart,
  neurology: Brain,
  orthopedics: Bone,
  ophthalmology: Eye,
  general: Stethoscope,
  pediatrics: Baby,
};

export function Services() {
  const [services, setServices] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchServices = async () => {
      try {
        // Use client collection find
        const response = await client.collection('departments').find();

        // Response data is the array itself in new client usually
        const data = response.data || [];

        const fetchedServices = data.map((item, index) => {
          const colorIndex = (index % 8) + 1;
          const attrs = item.attributes || item;
          const iconKey = Object.keys(iconMap).find(key => attrs.name.toLowerCase().includes(key)) || 'general';

          return {
            id: item.id || attrs.id,
            title: attrs.name,
            description: attrs.description,
            icon: iconMap[iconKey],
            patients: '1k+',
            gradClass: `grad-${colorIndex}-bg`,
            lightClass: `bg-${colorIndex}-light`,
          };
        });

        setServices(fetchedServices);
      } catch (err) {
        console.warn("Backend unavailable, using mock data for Services:", err);
        // data fallback
        const mockServices = [
          { id: 1, title: 'Cardiology', description: 'Expert care for your heart health.', icon: Heart, patients: '1.2k+', gradClass: 'grad-1-bg', lightClass: 'bg-1-light' },
          { id: 2, title: 'Neurology', description: 'Advanced treatment for brain disorders.', icon: Brain, patients: '800+', gradClass: 'grad-2-bg', lightClass: 'bg-2-light' },
          { id: 3, title: 'Orthopedics', description: 'Restoring movement and bone health.', icon: Bone, patients: '2k+', gradClass: 'grad-3-bg', lightClass: 'bg-3-light' },
          { id: 4, title: 'Ophthalmology', description: 'Comprehensive eye care solutions.', icon: Eye, patients: '1.5k+', gradClass: 'grad-4-bg', lightClass: 'bg-4-light' },
          { id: 5, title: 'Pediatrics', description: 'Specialized care for children.', icon: Baby, patients: '3k+', gradClass: 'grad-5-bg', lightClass: 'bg-5-light' },
          { id: 6, title: 'General Medicine', description: 'Your first stop for healthcare.', icon: Stethoscope, patients: '5k+', gradClass: 'grad-6-bg', lightClass: 'bg-6-light' },
        ];
        setServices(mockServices);
      } finally {
        setIsLoading(false);
      }
    };

    fetchServices();
  }, []);

  if (isLoading) return <div className="text-center py-5">Loading Services...</div>;
  if (error) return <div className="text-center py-5 text-danger">{error}</div>;

  return (
    <section id="services" className="py-5 position-relative overflow-hidden bg-white">
      {/* Include Bootstrap CSS */}
      <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" crossOrigin="anonymous" />

      <div className="bg-blur-deco-1"></div>
      <div className="bg-blur-deco-2"></div>

      <div className="container px-4 px-sm-5 position-relative">
        <div className="text-center mb-5">
          <div className="d-inline-flex align-items-center gap-2 bg-info-subtle border border-info-subtle text-info px-4 py-2 rounded-pill mb-4">
            <span className="bg-info rounded-circle" style={{ width: '8px', height: '8px', animation: 'pulse 1.5s infinite' }}></span>
            <span className="small fw-medium">Our Services</span>
          </div>

          <h2 className="display-4 fw-bold text-dark mb-4">
            Comprehensive Medical
            <span className="d-block mt-2 service-title-gradient">
              Solutions
            </span>
          </h2>
          <p className="text-secondary lead mx-auto" style={{ maxWidth: '600px' }}>
            Providing world-class healthcare services across multiple specialties
            with advanced technology and expert care.
          </p>
        </div>

        <div className="row g-4 justify-content-center">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div
                key={index}
                className="col-12 col-sm-6 col-md-4 col-lg-3"
              >
                <div
                  className={`card bg-white h-100 p-4 service-card shadow-sm cursor-pointer`}
                  onClick={() => navigate(`/doctors?department=${service.title}`)}
                  style={{ cursor: 'pointer' }}
                >
                  <div className={`position-absolute inset-0 ${service.lightClass} opacity-0 transition-opacity`} style={{ transition: 'opacity 0.5s ease' }}></div>

                  <div className="card-body p-0 position-relative">
                    <div className="mb-4">
                      <div className={`position-relative`}>
                        <div className={`position-absolute inset-0 ${service.gradClass} rounded-4 opacity-0`} style={{ filter: 'blur(10px)', transition: 'opacity 0.5s ease' }}></div>

                        <div className={`service-icon-box ${service.gradClass} position-relative`}>
                          <IconComponent size={28} className="text-white" />
                        </div>
                      </div>
                    </div>

                    <h3 className="h5 text-dark fw-bold mb-3">
                      {service.title}
                    </h3>
                    <p className="text-secondary small mb-4">
                      {service.description}
                    </p>

                    <div className={`d-inline-flex align-items-center gap-2 ${service.gradClass} text-white px-3 py-1 rounded-pill small shadow-sm`}>
                      <span>{service.patients} patients</span>
                    </div>
                  </div>

                  <div className={`card-accent-hover ${service.gradClass}`}></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Services;


