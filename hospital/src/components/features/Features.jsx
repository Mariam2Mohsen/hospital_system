import { Shield, Clock, Award, HeartPulse } from "lucide-react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./features.css";

const featuresData = [
  {
    icon: Shield,
    title: "Certified Care",
    description: "Accredited healthcare services with international standards.",
    gradClass: "grad-1-bg",
    accentClass: "grad-1-accent",
  },
  {
    icon: Clock,
    title: "24/7 Available",
    description: "Round-the-clock medical assistance and emergency services.",
    gradClass: "grad-2-bg",
    accentClass: "grad-2-accent",
  },
  {
    icon: Award,
    title: "Expert Team",
    description: "Highly qualified doctors and medical professionals.",
    gradClass: "grad-3-bg",
    accentClass: "grad-3-accent",
  },
  {
    icon: HeartPulse,
    title: "Modern Tech",
    description: "Advanced medical equipment and diagnostic tools.",
    gradClass: "grad-4-bg",
    accentClass: "grad-4-accent",
  },
];

function Features() {
  return (
    <section
      id="features"
      className="py-5 position-relative overflow-hidden bg-white"
    >
      <div className="container px-4 px-sm-5">
        <h2 className="text-center mb-5 fw-bold display-6">
          Why Choose HealthFlow?
        </h2>
        <div className="row g-4 justify-content-center">
          {featuresData.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div key={index} className="col-12 col-md-6 col-lg-3">
                <div
                  className={`card h-100 p-4 shadow feature-card rounded-4 bg-white`}
                >
                  <div
                    className={`position-absolute inset-0 ${feature.accentClass} opacity-0 transition-opacity`}
                  ></div>

                  <div className="card-body p-0 position-relative">
                    <div className="mb-4">
                      {/* Icon */}
                      <div className={`feature-icon-box ${feature.gradClass}`}>
                        <IconComponent size={32} className="text-white" />
                      </div>
                    </div>

                    <h3 className="h5 text-dark fw-bold mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-secondary small m-0">
                      {feature.description}
                    </p>
                  </div>
                  <div
                    className={`card-accent-hover ${feature.gradClass}`}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Features;
