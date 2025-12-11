import React, { useState } from "react";
import {
  Calendar, Clock, User, Mail, Phone, FileText, Sparkles, CheckCircle, AlertCircle, Loader, BriefcaseMedical, Check
} from "lucide-react";
import { useSearchParams, useNavigate } from 'react-router-dom';
import client from "../../utils/strapi";

export default function AppointmentForm() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const preSelectedDoctor = searchParams.get('doctor');
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    department: "",
    message: "",
  });

  const [status, setStatus] = useState({ type: '', message: '' });
  const [isLoading, setIsLoading] = useState(false);


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', message: '' });
    setIsLoading(true);

    try {
      let patientId = null;
      // Use collection find with filter
      const patientRes = await client.collection('patients').find({
        filters: { mail: { $eq: formData.email } }
      });

      if (patientRes.data && patientRes.data.length > 0) {
        patientId = patientRes.data[0].id; // @strapi/client returns data array directly in .data
      } else {
        const newPatientPayload = {
          name: formData.fullName,
          mail: formData.email,
          password: "PatientPass123!",
          publishedAt: new Date(),
        };
        const createRes = await client.collection('patients').create(newPatientPayload);
        patientId = createRes.data.id || createRes.id;
      }

      const combinedDateTime = new Date(`${formData.date}T${formData.time}`).toISOString();
      const appointmentPayload = {
        appointmentDate: combinedDateTime,
        ReasonForVisit: formData.message || "General Checkup",
        statusStatement: "Pending",
        patient: patientId,
        doctors: preSelectedDoctor ? [preSelectedDoctor] : [],
      };

      await client.collection('appointments').create(appointmentPayload);
      setStatus({ type: 'success', message: 'Your appointment request has been sent! Waiting for doctor confirmation.' });
      setTimeout(() => {
        navigate('/patient/profile');
      }, 3000);

    } catch (error) {
      console.error("Booking Error:", error);
      let msg = "Failed to book appointment.";

      if (error.response) {
        const status = error.response.status;
        const errorData = error.response.data?.error;

        if (status === 403) {
          const token = localStorage.getItem('authToken');
          if (!token) {
            msg = "⚠️ You need to be logged in to book an appointment. Please login first.";
          } else {
            msg = "⚠️ Permission denied. Please ensure you're logged in and Strapi permissions are configured correctly. Check the 'Patient' and 'Appointment' create permissions in Settings → Roles → Authenticated.";
          }
        } else if (status === 404) {
          msg = "❌ Resource not found. The doctor or endpoint may not exist.";
        } else if (status === 400) {
          msg = errorData?.message || "❌ Invalid data. Please check all required fields.";
        } else if (status === 401) {
          msg = "🔒 Authentication required. Please login again.";
        } else if (status === 500) {
          msg = "🔧 Server error. Please contact support or try again later.";
        } else {
          msg = errorData?.message || `Server error (${status}). Please try again.`;
        }
      } else if (error.request) {
        msg = "🌐 Cannot connect to server. Please check if the backend is running at http://127.0.0.1:1337";
      } else {
        msg = error.message || "An unexpected error occurred.";
      }

      setStatus({ type: 'error', message: msg });
    } finally {
      setIsLoading(false);
    }
  };
  if (status.type === 'success') {
    return (
      <section className="py-5 py-lg-6 bg-light">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-7 col-xl-6">
              <div className="p-5 p-lg-6 bg-white shadow-2xl rounded-5 border-0 text-center">
                <div className="mb-4">
                  <Check size={80} className="text-success mb-3" style={{ strokeWidth: 2 }} />
                </div>
                <h2 className="fw-bolder text-dark mb-3" style={{ fontSize: '2.5rem' }}>
                  Appointment Confirmed!
                </h2>
                <p className="lead text-muted mb-4">
                  {status.message} We look forward to seeing you.
                </p>
                <div className="bg-light p-3 rounded-4 mx-auto" style={{ maxWidth: '300px' }}>
                  <p className="mb-1 fw-bold text-start">Date & Time:</p>
                  <p className="fs-5 text-primary fw-bolder mb-0 text-start">
                    {new Date(`${formData.date}T${formData.time}`).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}
                  </p>
                </div>
                <p className="text-secondary mt-4">
                  Redirecting you to your profile in 3 seconds...
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-5 py-lg-6 bg-light">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-7 col-xl-6">
            <div className="p-5 p-lg-6 bg-white shadow-2xl rounded-5 border-0">

              <div className="text-center mb-5">
                <h2 className="fw-bolder text-dark mb-2" style={{ fontSize: '2.5rem', lineHeight: '1.2' }}>Book Your Consultation</h2>

                <p className="text-muted mt-2 fs-6">
                  Please fill in the details below to schedule your appointment.
                </p>

                {preSelectedDoctor && (
                  <span className="badge bg-secondary-subtle text-secondary rounded-pill mt-3 px-3 py-2 fw-normal">
                    <BriefcaseMedical size={16} className="me-2" />
                    Doctor ID: {preSelectedDoctor} (Pre-selected)
                  </span>
                )}
              </div>
              {status.message && status.type === 'error' && (
                <div
                  className={`alert alert-danger border-danger d-flex align-items-center gap-2 rounded-4 py-3`}
                  role="alert"
                >
                  <AlertCircle size={22} className="flex-shrink-0" />
                  <div className="fw-medium">{status.message}</div>
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="row g-4">
                  <div className="col-12">
                    <label className="form-label fw-bold text-dark mb-1">Full Name <span className="text-danger">*</span></label>
                    <div className="input-group input-group-lg border border-secondary-subtle rounded-3 bg-light-subtle">
                      <span className="input-group-text bg-transparent border-0 ps-3">
                        <User size={20} className="text-muted" />
                      </span>
                      <input
                        type="text"
                        name="fullName"
                        className="form-control border-0 bg-transparent"
                        required
                        placeholder="Enter your full name"
                        value={formData.fullName}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-bold text-dark mb-1">Email <span className="text-danger">*</span></label>
                    <div className="input-group input-group-lg border border-secondary-subtle rounded-3 bg-light-subtle">
                      <span className="input-group-text bg-transparent border-0 ps-3">
                        <Mail size={20} className="text-muted" />
                      </span>
                      <input
                        type="email"
                        name="email"
                        className="form-control border-0 bg-transparent"
                        required
                        placeholder="Your email address"
                        value={formData.email}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-bold text-dark mb-1">Phone Number</label>
                    <div className="input-group input-group-lg border border-secondary-subtle rounded-3 bg-light-subtle">
                      <span className="input-group-text bg-transparent border-0 ps-3">
                        <Phone size={20} className="text-muted" />
                      </span>
                      <input
                        type="tel"
                        name="phone"
                        className="form-control border-0 bg-transparent"
                        placeholder="Your phone number"
                        value={formData.phone}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-bold text-dark mb-1">Preferred Date <span className="text-danger">*</span></label>
                    <div className="input-group input-group-lg border border-secondary-subtle rounded-3 bg-light-subtle">
                      <span className="input-group-text bg-transparent border-0 ps-3">
                        <Calendar size={20} className="text-muted" />
                      </span>
                      <input
                        type="date"
                        name="date"
                        className="form-control border-0 bg-transparent"
                        required
                        value={formData.date}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-bold text-dark mb-1">Preferred Time <span className="text-danger">*</span></label>
                    <div className="input-group input-group-lg border border-secondary-subtle rounded-3 bg-light-subtle">
                      <span className="input-group-text bg-transparent border-0 ps-3">
                        <Clock size={20} className="text-muted" />
                      </span>
                      <input
                        type="time"
                        name="time"
                        className="form-control border-0 bg-transparent"
                        required
                        value={formData.time}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                  <div className="col-12">
                    <label className="form-label fw-bold text-dark mb-1">Reason for Visit</label>
                    <div className="input-group input-group-lg border border-secondary-subtle rounded-3 bg-light-subtle">
                      <span className="input-group-text bg-transparent border-0 ps-3 align-items-start pt-3">
                        <FileText size={20} className="text-muted" />
                      </span>
                      <textarea
                        name="message"
                        className="form-control border-0 bg-transparent"
                        rows="3"
                        placeholder="Briefly describe your symptoms..."
                        value={formData.message}
                        onChange={handleChange}
                      ></textarea>
                    </div>
                  </div>

                  <div className="col-12 mt-4">
                    <button
                      type="submit"
                      className="btn btn-primary w-100 py-3 fw-bolder rounded-3 shadow-lg text-uppercase"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <span className="d-flex align-items-center justify-content-center">
                          <Loader size={20} className="me-2 animate-spin" />
                          Processing...
                        </span>
                      ) : (
                        <span className="d-flex align-items-center justify-content-center">
                          <Calendar size={20} className="me-2" />
                          Confirm Booking
                        </span>
                      )}
                    </button>
                  </div>

                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}










