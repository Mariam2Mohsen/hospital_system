import React from "react";
import { ArrowRight, Play, Clock, Zap, Heart } from "lucide-react";
import "./header.css";

function Header() {
  const stats = [
    {
      value: "15+",
      label: "Years Experience",
      color: "#20c997",
      shadow: "rgba(32, 201, 151, 0.4)",
    },
    {
      value: "50+",
      label: "Expert Doctors",
      color: "#0dcaf0",
      shadow: "rgba(13, 202, 240, 0.4)",
    },
    {
      value: "10k+",
      label: "Happy Patients",
      color: "#0d6efd",
      shadow: "rgba(13, 110, 253, 0.4)",
    },
  ];

  return (
    <section id="home" className="hero-section position-relative">
      <div className="blur-dot dot-tl"></div>
      <div className="blur-dot dot-br"></div>
      <div className="container position-relative">
        <div className="row g-5 align-items-center">
          <div className="col-lg-6">
            <div className="d-flex flex-column gap-4">
              {/* Tag Line */}
              <div className="d-inline-flex align-items-center gap-2 tag-pill w-auto">
                <Zap className="w-4 h-4 text-teal" />
                <span>Welcome to HealthFlow</span>
              </div>
              <h1 className="display-3 fw-bold text-dark lh-sm">
                Modern
                <span className="d-block mt-2 title-gradient-text">
                  Healthcare
                </span>
                <span className="d-block mt-2">For Better Living</span>
              </h1>
              <p className="lead text-secondary max-w-lg">
                Experience revolutionary healthcare with cutting-edge
                technology, world-class medical experts, and personalized
                treatment plans designed just for you.
              </p>

              <div className="row row-cols-3 g-4 pt-4">
                {stats.map((stat, index) => (
                  <div key={index} className="col">
                    <div className="p-2">
                      <div
                        className="text-4xl fw-bold mb-1"
                        style={{
                          background: `linear-gradient(90deg, ${stat.color}, ${stat.shadow})`,
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                        }}
                      >
                        {stat.value}
                      </div>
                      <div className="small text-secondary">{stat.label}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="col-lg-6 position-relative order-first order-lg-last">
            <div className="position-relative z-10 p-2 card-floating">
              <div className="overflow-hidden rounded-5 shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1758691463610-3c2ecf5fb3fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBkb2N0b3IlMjBzbWlsaW5nfGVufDF8fHx8MTc2NDkzMTgwN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Healthcare Professional"
                  className="w-100 object-fit-cover hero-image transition-transform duration-700 hover:scale-105"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src =
                      "https://placehold.co/1080x600/f8f9fa/343a40?text=Modern+Doctor";
                  }}
                />
              </div>

             
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Header;
