import React from 'react';
import { Star, Quote } from 'lucide-react';
import './view.css'


const testimonials = [
  {
    name: 'Jennifer Williams',
    role: 'Patient',
    content: 'The care I received at HealthFlow was exceptional. The staff was professional, caring, and made me feel comfortable throughout my treatment.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    gradClass: 'grad-1-bg',
  },
  {
    name: 'Robert Taylor',
    role: 'Patient',
    content: 'Modern facilities, experienced doctors, and a patient-first approach. HealthFlow exceeded all my expectations for quality healthcare.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    gradClass: 'grad-2-bg',
  },
  {
    name: 'Maria Garcia',
    role: 'Patient',
    content: 'I am grateful for the excellent service and medical care. The doctors took time to explain everything and made sure I understood my treatment plan.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    gradClass: 'grad-3-bg',
  },
];

const getPlaceholder = (name) => `https://placehold.co/100x100/36B3A6/ffffff?text=${name.split(' ').map(n => n[0]).join('')}`;


export function Views() {
  return (
    <section className="py-5 bg-white position-relative overflow-hidden">
     
      {/* Include Bootstrap CSS for styling (essential when component is isolated) */}
      <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" xintegrity="sha384-QWTKZyjpPEjISv5WaRU9OFeRpok6YctnYmDr5pNlyT2bRjXh0JMhjY6hW+ALEwIH" crossOrigin="anonymous"/>

      {/* Background Pattern */}
      <div className="position-absolute inset-0 bg-pattern" aria-hidden="true"></div>

      <div className="container px-4 px-sm-5 position-relative">
        {/* Header Content */}
        <div className="text-center mb-5">
          {/* Tag Line */}
          <div className="d-inline-flex align-items-center gap-2 bg-info-subtle border border-info-subtle text-info px-4 py-2 rounded-pill mb-4">
            <span className="bg-info rounded-circle" style={{ width: '8px', height: '8px', animation: 'pulse 1.5s infinite' }}></span>
            <span className="small fw-medium">Testimonials</span>
          </div>
          
          <h2 className="display-4 fw-bold text-dark mb-4">
            What Our Patients
            <span className="d-block mt-2 title-gradient-text">
              Say About Us
            </span>
          </h2>
          <p className="text-secondary lead mx-auto" style={{ maxWidth: '600px' }}>
            Real stories from real people who experienced our exceptional care.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="row g-4 justify-content-center">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="col-12 col-md-6 col-lg-4"
            >
              <div 
                className="card bg-white p-4 shadow-lg testimonial-card h-100"
              >
                {/* Quote Icon */}
                <div className="mb-4 position-relative">
                  {/* Glow Effect */}
                  <div className={`position-absolute inset-0 ${testimonial.gradClass} rounded-4 opacity-0 transition-opacity`} style={{ filter: 'blur(10px)', transition: 'opacity 0.5s ease' }}></div>
                  
                  {/* Icon Container */}
                  <div className={`quote-icon-box ${testimonial.gradClass} position-relative`}>
                    <Quote size={28} className="text-white" />
                  </div>
                </div>
                
                {/* Rating */}
                <div className="d-flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star 
                      key={i} 
                      size={20}
                      className="text-warning fill-warning star-icon"
                      style={{ transitionDelay: `${i * 50}ms` }}
                    />
                  ))}
                </div>

                {/* Content */}
                <p className="text-dark fs-5 mb-5 fw-light">
                  "{testimonial.content}"
                </p>

                {/* Author */}
                <div className="d-flex align-items-center gap-3 pt-4 mt-auto border-top border-light-subtle">
                  <div className="position-relative">
                    {/* Image Fallback */}
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name}
                      className="rounded-circle object-fit-cover shadow-sm"
                      style={{ width: '56px', height: '56px', border: '2px solid white' }}
                      onError={(e) => { e.target.onerror = null; e.target.src = getPlaceholder(testimonial.name); }}
                    />
                  </div>
                  <div>
                    <div className="text-dark fw-bold">{testimonial.name}</div>
                    <div className={`small ${testimonial.gradClass}`} style={{ WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                      {testimonial.role}
                    </div>
                  </div>
                </div>
                
                {/* Gradient Overlay on Hover */}
                <div className={`position-absolute inset-0 ${testimonial.gradClass} opacity-0 transition-opacity rounded-4`} style={{ opacity: 0, transition: 'opacity 0.5s ease', pointerEvents: 'none' }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Views;