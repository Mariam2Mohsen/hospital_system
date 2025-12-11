import React from 'react';
import { Users, Building2, Award, TrendingUp } from 'lucide-react';
import './states.css'

export function States() {
  const stats = [
    { icon: Users, value: '50,000+', label: 'Patients Served', gradClass: 'grad-1-bg' },
    { icon: Building2, value: '12', label: 'Departments', gradClass: 'grad-2-bg' },
    { icon: Award, value: '25+', label: 'Awards Won', gradClass: 'grad-3-bg' },
    { icon: TrendingUp, value: '98%', label: 'Success Rate', gradClass: 'grad-4-bg' },
  ];

  return (
    <section className="py-5 position-relative overflow-hidden">
     

      
      <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" xintegrity="sha384-QWTKZyjpPEjISv5WaRU9OFeRpok6YctnYmDr5pNlyT2bRjXh0JMhjY6hW+ALEwIH" crossOrigin="anonymous"/>

      {/* Background Image with Overlay */}
      <div className="position-absolute inset-0 stats-background" aria-hidden="true">
        <div className="position-absolute inset-0 stats-overlay"></div>
        <div className="position-absolute inset-0 stats-pattern"></div>
      </div>

      <div className="container px-4 px-sm-5 position-relative">
        {/* Header Content */}
        <div className="text-center mb-5">
          <h2 className="display-4 fw-bolder text-white mb-3">
            Trusted by Thousands
          </h2>
          <p className="text-white-50 lead mx-auto" style={{ maxWidth: '600px' }}>
            Making a difference in healthcare every single day with dedication and excellence
          </p>
        </div>

        {/* Stats Grid */}
        <div className="row justify-content-center g-4">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div 
                key={index}
                className="col-6 col-lg-3 stat-item text-center"
              >
                <div className="position-relative d-inline-block mb-4">
                  {/* Glow Effect */}
                  <div className={`stat-icon-glow ${stat.gradClass}`}></div>
                  
                  {/* Icon Container (Glassmorphism Effect) */}
                  <div className="stat-icon-container d-flex align-items-center justify-content-center position-relative">
                    <IconComponent size={40} className="text-white" />
                  </div>
                </div>
                
                {/* Value Text with Gradient */}
                <div className="h1 mb-2">
                  <span className={`stat-value ${stat.gradClass} fw-bolder`}>
                    {stat.value}
                  </span>
                </div>
                
                {/* Label */}
                <div className="text-white-75 fw-medium fs-5">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default States;