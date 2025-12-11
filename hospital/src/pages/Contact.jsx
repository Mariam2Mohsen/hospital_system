import React, { useState } from 'react';
import { MapPin, Phone, Mail, Send, CheckCircle, Loader } from 'lucide-react';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [status, setStatus] = useState('idle'); // idle, loading, success

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus('loading');

        // Simulate network request
        setTimeout(() => {
            setStatus('success');
            setFormData({ name: '', email: '', subject: '', message: '' });
        }, 1500);
    };

    return (
        <section className="container py-5">
            <div className="text-center mb-5">
                <div className="d-inline-flex align-items-center gap-2 bg-info-subtle border border-info-subtle text-info px-3 py-1 rounded-pill mb-3">
                    <span className="small fw-bold">Get In Touch</span>
                </div>
                <h1 className="display-4 fw-bold">Contact Us</h1>
                <p className="text-muted lead">We are here to answer any questions you may have.</p>
            </div>

            <div className="row g-5">
                {/* Contact Info */}
                <div className="col-lg-5">
                    <div className="card bg-primary text-white border-0 shadow-lg h-100 rounded-4 overflow-hidden position-relative">
                        {/* Decorative circle */}
                        <div className="position-absolute top-0 end-0 bg-white opacity-10 rounded-circle" style={{ width: '200px', height: '200px', transform: 'translate(30%, -30%)' }}></div>

                        <div className="card-body p-5 d-flex flex-column justify-content-center">
                            <h3 className="fw-bold mb-4">Contact Information</h3>
                            <p className="mb-5 opacity-75">Fill up the form and our team will get back to you within 24 hours.</p>

                            <div className="d-flex align-items-center mb-4">
                                <Phone className="me-3" size={24} />
                                <span className="fs-5">+1 (555) 123-4567</span>
                            </div>
                            <div className="d-flex align-items-center mb-4">
                                <Mail className="me-3" size={24} />
                                <span className="fs-5">support@healthflow.com</span>
                            </div>
                            <div className="d-flex align-items-center">
                                <MapPin className="me-3" size={24} />
                                <span className="fs-5">123 Health Ave, Medical City</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Form */}
                <div className="col-lg-7">
                    <div className="card border-0 shadow-sm rounded-4 p-4 p-md-5">
                        {status === 'success' ? (
                            <div className="text-center py-5">
                                <div className="mb-4">
                                    <CheckCircle size={80} className="text-success" />
                                </div>
                                <h3 className="fw-bold text-dark mb-3">Message Sent Successfully!</h3>
                                <p className="text-muted mb-4 lead">
                                    Thank you for contacting us. We will get back to you shortly.
                                </p>
                                <button
                                    onClick={() => setStatus('idle')}
                                    className="btn btn-primary px-5 rounded-pill"
                                >
                                    Send Another Message
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit}>
                                <div className="row g-3">
                                    <div className="col-md-6">
                                        <label className="form-label fw-medium">Your Name</label>
                                        <input
                                            type="text"
                                            name="name"
                                            className="form-control form-control-lg bg-light border-0"
                                            placeholder="John Doe"
                                            required
                                            value={formData.name}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label fw-medium">Email Address</label>
                                        <input
                                            type="email"
                                            name="email"
                                            className="form-control form-control-lg bg-light border-0"
                                            placeholder="john@example.com"
                                            required
                                            value={formData.email}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className="col-12">
                                        <label className="form-label fw-medium">Subject</label>
                                        <input
                                            type="text"
                                            name="subject"
                                            className="form-control form-control-lg bg-light border-0"
                                            placeholder="Appointment Inquiry"
                                            required
                                            value={formData.subject}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className="col-12">
                                        <label className="form-label fw-medium">Message</label>
                                        <textarea
                                            name="message"
                                            className="form-control form-control-lg bg-light border-0"
                                            rows="5"
                                            placeholder="How can we help you?"
                                            required
                                            value={formData.message}
                                            onChange={handleChange}
                                        ></textarea>
                                    </div>
                                    <div className="col-12">
                                        <button
                                            type="submit"
                                            disabled={status === 'loading'}
                                            className="btn btn-primary btn-lg w-100 fw-bold d-flex align-items-center justify-content-center gap-2"
                                        >
                                            {status === 'loading' ? (
                                                <>Sending... <Loader size={20} className="animate-spin" /></>
                                            ) : (
                                                <>Send Message <Send size={20} /></>
                                            )}
                                        </button>
                                    </div>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
