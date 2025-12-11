import React from 'react';
import { ShieldCheck, HeartPulse, UserCheck } from 'lucide-react';

const About = () => {
    return (
        <section className="container py-5">
            <div className="row align-items-center mb-5">
                <div className="col-lg-6 mb-4 mb-lg-0">
                    <div className="d-inline-flex align-items-center gap-2 bg-primary-subtle border border-primary-subtle text-primary px-3 py-1 rounded-pill mb-3">
                        <span className="small fw-bold">About Us</span>
                    </div>
                    <h1 className="display-4 fw-bold text-dark mb-4">Dedicated to Your <span className="text-primary">Health</span> & Happiness</h1>
                    <p className="lead text-secondary mb-4">
                        Welcome to HealthFlow, your trusted partner in modern healthcare. We combine advanced medical technology with compassionate care to ensure the best outcomes for our patients.
                    </p>
                    <p className="text-muted">
                        Our specialized departments work together to provide comprehensive care. Whether it's a routine checkup or complex surgery, you are in safe hands.
                    </p>
                </div>
                <div className="col-lg-6">
                    <img src="https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&q=80&w=2000" alt="Hospital Team" className="img-fluid rounded-4 shadow-lg" />
                </div>
            </div>

            <div className="row g-4 mt-4">
                <div className="col-md-4">
                    <div className="card h-100 border-0 shadow-sm p-4 text-center">
                        <div className="mx-auto bg-primary bg-opacity-10 p-3 rounded-circle mb-3" style={{ width: 'fit-content' }}>
                            <ShieldCheck size={32} className="text-primary" />
                        </div>
                        <h4 className="fw-bold">Certified Doctors</h4>
                        <p className="text-muted small">Top-tier experts in every field.</p>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="card h-100 border-0 shadow-sm p-4 text-center">
                        <div className="mx-auto bg-primary bg-opacity-10 p-3 rounded-circle mb-3" style={{ width: 'fit-content' }}>
                            <HeartPulse size={32} className="text-primary" />
                        </div>
                        <h4 className="fw-bold">Emergency Care</h4>
                        <p className="text-muted small">24/7 support for critical needs.</p>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="card h-100 border-0 shadow-sm p-4 text-center">
                        <div className="mx-auto bg-primary bg-opacity-10 p-3 rounded-circle mb-3" style={{ width: 'fit-content' }}>
                            <UserCheck size={32} className="text-primary" />
                        </div>
                        <h4 className="fw-bold">Patient First</h4>
                        <p className="text-muted small">Your comfort is our priority.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
