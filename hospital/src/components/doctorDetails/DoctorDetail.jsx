// src/components/DoctorDetail.js

import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import client from '../../utils/strapi';
import { Calendar, Mail, Phone, Award, Briefcase, Star, Clock } from 'lucide-react';

const DoctorDetail = ({ doctorId }) => {
    const params = useParams();
    const id = doctorId || params.id;
    const navigate = useNavigate();
    const [doctor, setDoctor] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchDoctor = async () => {
            try {
                // Use client.collection for fetching one item.
                // Note: The new Strapi client library's findOne usually takes (id, params)
                const response = await client.collection('doctors').findOne(id, {
                    populate: '*'
                });

                // Response is usually { data: { ... }, meta: {} } or if findOne may return the object directly?
                // Strapi Client findOne: `const entry = await client.collection('api::article.article').findOne('1');` returns the entity directly for v5 or the response for v4?
                // The provided docs say: `const singleArticle = await articles.findOne('article-document-id');` returns "singleArticle".
                // I'll assume it returns the data object directly if the lib handles envelope, OR it returns the full response.
                // Let's inspect response structure safely.

                const doctorData = response.data || response; // fallback
                const attrs = doctorData.attributes || doctorData;

                // Get image URL
                let imageUrl = 'https://placehold.co/200x200/e0e7ff/6366f1?text=Dr';
                if (attrs.image?.data) {
                    const imgData = attrs.image.data.attributes || attrs.image.data;
                    imageUrl = `http://127.0.0.1:1337${imgData.url}`;
                }

                setDoctor({
                    id: doctorData.id || id,
                    name: attrs.name,
                    specialty: attrs.specialty,
                    credential: attrs.credential || 'MBBS',
                    price: attrs.price || 150,
                    mail: attrs.mail,
                    phone: attrs.phone || '+1 (555) 123-4567',
                    imageUrl: imageUrl,
                    experience: attrs.experience || '10+ years',
                    education: attrs.education || 'Medical School, University',
                    languages: attrs.languages || ['English', 'Arabic'],
                    aboutMe: attrs.aboutMe || `I'm dedicated to providing comprehensive healthcare with a focus on ${attrs.specialty}. My approach combines evidence-based medicine with personalized patient care.`,
                });
            } catch (err) {
                console.error("Error fetching doctor:", err);

                // Enhanced error handling with specific cases
                let errorMsg = "Could not load doctor details. Please try again later.";

                if (err.response) {
                    // Server responded with error
                    const status = err.response.status;
                    const errorData = err.response.data?.error;

                    if (status === 404) {
                        errorMsg = `❌ Doctor not found. This doctor (ID: ${id}) doesn't exist in the database.`;
                    } else if (status === 403) {
                        // 403 Forbidden - Permission issue
                        const token = localStorage.getItem('authToken');
                        if (!token) {
                            errorMsg = "🔒 You need to be logged in to view doctor details. Please login first.";
                        } else {
                            errorMsg = "⚠️ Permission denied. Please make sure the 'Doctor' find and findOne permissions are enabled in Strapi Settings → Roles → Public (or Authenticated if logged in).";
                        }
                    } else if (status === 401) {
                        errorMsg = "🔒 Authentication required. Please login again.";
                    } else if (status === 500) {
                        errorMsg = "🔧 Server error. Please contact support or try again later.";
                    } else {
                        errorMsg = errorData?.message || `Server error (${status}). Please try again.`;
                    }
                } else if (err.code === 'ERR_NETWORK' || !err.response) {
                    errorMsg = "🌐 Network error. Please check if the backend server is running at http://127.0.0.1:1337";
                } else {
                    errorMsg = err.message || "An unexpected error occurred.";
                }

                setError(errorMsg);
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchDoctor();
        }
    }, [id]);

    // Mock reviews (in production, these would come from the database)
    const reviews = [
        {
            user: 'Sarah M.',
            rating: 5,
            comment: 'Excellent doctor! Very professional and caring. Explained everything clearly and made me feel comfortable throughout my treatment.',
            date: '2 weeks ago'
        },
        {
            user: 'John D.',
            rating: 5,
            comment: 'Highly recommend! Great expertise and very friendly staff. The appointment was on time and the treatment was effective.',
            date: '1 month ago'
        },
        {
            user: 'Emily R.',
            rating: 4,
            comment: 'Good experience overall. Doctor was knowledgeable and thorough. Wait time was a bit long but worth it.',
            date: '2 months ago'
        },
    ];

    const handleBookAppointment = () => {
        navigate(`/book?doctor=${id}`);
    };

    if (loading) {
        return (
            <div className="container py-5">
                <div className="p-5 bg-white rounded-4 shadow text-center">
                    <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                    <p className="mt-3 text-muted">Loading doctor details...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container py-5">
                <div className="alert alert-danger rounded-4" role="alert">
                    <h4 className="alert-heading">Error</h4>
                    <p>{error}</p>
                    <Link to="/doctors" className="btn btn-primary mt-3">Back to Doctors</Link>
                </div>
            </div>
        );
    }

    if (!id) {
        return (
            <div className="container py-5 text-center">
                <div className="alert alert-info rounded-4" role="alert">
                    <h4 className="alert-heading">Select a Doctor</h4>
                    <p>Please select a doctor from the list to view their details.</p>
                </div>
            </div>
        );
    }

    if (!doctor) {
        return (
            <div className="container py-5">
                <div className="alert alert-warning rounded-4" role="alert">
                    <h4 className="alert-heading">Not Found</h4>
                    <p>Doctor not found.</p>
                    <Link to="/doctors" className="btn btn-primary mt-3">Back to Doctors</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="container py-5">
            {/* Back Button */}
            <Link to="/doctors" className="btn btn-link text-decoration-none mb-3">
                ← Back to Doctors
            </Link>

            <div className="row g-4">
                {/* Left Column - Doctor Info Card */}
                <div className="col-lg-4">
                    <div className="card border-0 shadow-lg rounded-4 sticky-top" style={{ top: '100px' }}>
                        <div className="card-body p-4 text-center">
                            {/* Doctor Image */}
                            <img
                                src={doctor.imageUrl}
                                alt={doctor.name}
                                className="rounded-circle mb-3 shadow border border-4 border-light"
                                style={{ width: '160px', height: '160px', objectFit: 'cover' }}
                            />

                            {/* Doctor Name & Title */}
                            <h3 className="fw-bold mb-1">{doctor.name}</h3>
                            <p className="text-primary fw-medium mb-0">{doctor.specialty}</p>
                            <p className="text-muted small mb-3">{doctor.credential}</p>

                            {/* Rating */}
                            <div className="d-flex align-items-center justify-content-center gap-1 mb-3">
                                <Star className="text-warning" fill="currentColor" size={18} />
                                <Star className="text-warning" fill="currentColor" size={18} />
                                <Star className="text-warning" fill="currentColor" size={18} />
                                <Star className="text-warning" fill="currentColor" size={18} />
                                <Star className="text-warning" fill="currentColor" size={18} />
                                <span className="ms-2 text-muted small">(4.9 / 5)</span>
                            </div>

                            {/* Price */}
                            <div className="bg-light rounded-3 p-3 mb-3">
                                <p className="text-muted small mb-1">Consultation Fee</p>
                                <h4 className="text-primary fw-bold mb-0">${doctor.price}</h4>
                            </div>

                            {/* Contact Info */}
                            <div className="text-start mb-3">
                                <div className="d-flex align-items-center gap-2 mb-2">
                                    <Mail size={18} className="text-muted" />
                                    <small className="text-muted">{doctor.mail}</small>
                                </div>
                                <div className="d-flex align-items-center gap-2">
                                    <Phone size={18} className="text-muted" />
                                    <small className="text-muted">{doctor.phone}</small>
                                </div>
                            </div>

                            {/* Book Button */}
                            <button
                                onClick={handleBookAppointment}
                                className="btn btn-primary btn-lg w-100 rounded-pill shadow"
                            >
                                <Calendar size={20} className="me-2" />
                                Book Appointment
                            </button>
                        </div>
                    </div>
                </div>

                {/* Right Column - Details */}
                <div className="col-lg-8">
                    {/* About Section */}
                    <div className="card border-0 shadow-sm rounded-4 mb-4">
                        <div className="card-body p-4">
                            <h5 className="fw-bold mb-3">
                                <Briefcase size={24} className="me-2 text-primary" />
                                About Me
                            </h5>
                            <p className="text-muted">{doctor.aboutMe}</p>
                        </div>
                    </div>

                    {/* Professional Info */}
                    <div className="card border-0 shadow-sm rounded-4 mb-4">
                        <div className="card-body p-4">
                            <h5 className="fw-bold mb-4">
                                <Award size={24} className="me-2 text-primary" />
                                Professional Information
                            </h5>

                            <div className="row g-3">
                                <div className="col-md-6">
                                    <div className="bg-light rounded-3 p-3">
                                        <small className="text-muted d-block mb-1">Experience</small>
                                        <p className="fw-bold mb-0">{doctor.experience}</p>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="bg-light rounded-3 p-3">
                                        <small className="text-muted d-block mb-1">Education</small>
                                        <p className="fw-bold mb-0">{doctor.education}</p>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="bg-light rounded-3 p-3">
                                        <small className="text-muted d-block mb-1">Specialty</small>
                                        <p className="fw-bold mb-0">{doctor.specialty}</p>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="bg-light rounded-3 p-3">
                                        <small className="text-muted d-block mb-1">Languages</small>
                                        <p className="fw-bold mb-0">{doctor.languages.join(', ')}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Reviews Section */}
                    <div className="card border-0 shadow-sm rounded-4">
                        <div className="card-body p-4">
                            <h5 className="fw-bold mb-4">
                                <Star size={24} className="me-2 text-primary" />
                                Patient Reviews ({reviews.length})
                            </h5>

                            <div className="row g-3">
                                {reviews.map((review, index) => (
                                    <div key={index} className="col-12">
                                        <div className="bg-light rounded-3 p-3">
                                            <div className="d-flex justify-content-between align-items-start mb-2">
                                                <div>
                                                    <h6 className="fw-bold mb-0">{review.user}</h6>
                                                    <div className="d-flex gap-1 mt-1">
                                                        {[...Array(5)].map((_, i) => (
                                                            <Star
                                                                key={i}
                                                                size={14}
                                                                className={i < review.rating ? 'text-warning' : 'text-muted'}
                                                                fill={i < review.rating ? 'currentColor' : 'none'}
                                                            />
                                                        ))}
                                                    </div>
                                                </div>
                                                <small className="text-muted">{review.date}</small>
                                            </div>
                                            <p className="text-muted mb-0 fst-italic">"{review.comment}"</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DoctorDetail;