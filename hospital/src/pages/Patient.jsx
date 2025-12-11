
import React, { useState, useEffect } from 'react';
import { useAuth } from '../AuthContext';
import client from '../utils/strapi';
import { Calendar, Clock, User, Mail, Phone, MapPin, Cake } from 'lucide-react';

const PatientProfilePage = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('future');
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const patientData = {
    name: user?.username || 'Patient',
    email: user?.email || 'patient@example.com',
    phone: '+1 (555) 123-4567',
    dob: '01/01/1990',
    address: 'City, Street, 123',
    imageUrl: 'https://ui-avatars.com/api/?name=' + (user?.username || 'Patient') + '&background=6366f1&color=fff&size=200',
  };

  useEffect(() => {
    fetchAppointments();
  }, [user]);

  const fetchAppointments = async () => {
    if (!user?.email) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);

      // Fetch patient record first
      const patientRes = await client.collection('patients').find({
        filters: { mail: { $eq: user.email } },
        populate: '*'
      });

      if (!patientRes.data || patientRes.data.length === 0) {
        setAppointments([]);
        setLoading(false);
        return;
      }

      const patientId = patientRes.data[0].id;

      // Fetch appointments for this patient
      const apptRes = await client.collection('appointments').find({
        filters: { patient: { id: { $eq: patientId } } },
        populate: 'doctors',
        sort: 'appointmentDate:desc'
      });

      if (apptRes.data) {
        const mapped = apptRes.data.map(item => {
          // normalize attributes
          const attrs = item.attributes || item;

          // Helper to extract doctor info safely from various structures
          let docInfo = {};
          const docData = attrs.doctors?.data || attrs.doctors;

          if (Array.isArray(docData)) {
            // It's an array
            const firstDoc = docData[0];
            docInfo = firstDoc?.attributes || firstDoc || {};
          } else if (docData) {
            // It's a single object (manyToOne relation)
            docInfo = docData.attributes || docData || {};
          }

          const apptDate = new Date(attrs.appointmentDate);
          const now = new Date();

          return {
            id: item.id || attrs.id,
            date: apptDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
            time: apptDate.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
            service: attrs.ReasonForVisit || 'General Consultation',
            doctor: docInfo?.name || 'Dr. Unknown',
            status: attrs.statusStatement || 'Pending',
            type: apptDate > now ? 'future' : 'past',
            fullDate: apptDate
          };
        });

        setAppointments(mapped);
      }

    } catch (err) {
      console.error("Error fetching appointments:", err);
      setError("Could not load appointments");
    } finally {
      setLoading(false);
    }
  };

  const futureVisits = appointments.filter(v => v.type === 'future');
  const pastVisits = appointments.filter(v => v.type === 'past');


  return (
    <div className="container py-5">
      <div className="row g-4">

        {/* 1. Profile Card */}
        <div className="col-md-4">
          <div className="card shadow-sm border-0 rounded-4 p-4">
            <div className="text-center">
              <img
                src={patientData.imageUrl}
                alt="Profile"
                className="rounded-circle mx-auto mb-3 shadow"
                style={{ width: '120px', height: '120px', objectFit: 'cover' }}
              />
              <h4 className="fw-bold mb-1">{patientData.name}</h4>
              <p className="text-muted small mb-4">{patientData.email}</p>
            </div>

            <div className="text-start">
              <div className="d-flex align-items-center gap-2 mb-3 p-2 bg-light rounded-3">
                <Phone size={18} className="text-primary" />
                <div>
                  <small className="text-muted d-block">Phone</small>
                  <span className="fw-medium">{patientData.phone}</span>
                </div>
              </div>

              <div className="d-flex align-items-center gap-2 mb-3 p-2 bg-light rounded-3">
                <MapPin size={18} className="text-primary" />
                <div>
                  <small className="text-muted d-block">Address</small>
                  <span className="fw-medium">{patientData.address}</span>
                </div>
              </div>

              <div className="d-flex align-items-center gap-2 mb-3 p-2 bg-light rounded-3">
                <Cake size={18} className="text-primary" />
                <div>
                  <small className="text-muted d-block">Date of Birth</small>
                  <span className="fw-medium">{patientData.dob}</span>
                </div>
              </div>
            </div>

            <button className="btn btn-outline-primary w-100 mt-3 rounded-pill">
              Edit Profile
            </button>
          </div>
        </div>

        {/* 2. Appointments Section */}
        <div className="col-md-8">
          <div className="card shadow-sm border-0 rounded-4 p-4" style={{ minHeight: '400px' }}>
            <h4 className="mb-4 fw-bold">My Appointments</h4>

            {/* Tabs */}
            <ul className="nav nav-pills mb-4">
              <li className="nav-item">
                <button
                  className={`nav-link rounded-pill ${activeTab === 'future' ? 'active' : ''}`}
                  onClick={() => setActiveTab('future')}
                >
                  Upcoming ({futureVisits.length})
                </button>
              </li>
              <li className="nav-item">
                <button
                  className={`nav-link rounded-pill ${activeTab === 'past' ? 'active' : ''}`}
                  onClick={() => setActiveTab('past')}
                >
                  History ({pastVisits.length})
                </button>
              </li>
            </ul>

            {/* Loading State */}
            {loading && (
              <div className="text-center py-5">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-3 text-muted">Loading appointments...</p>
              </div>
            )}

            {/* Error State */}
            {error && !loading && (
              <div className="alert alert-warning rounded-3" role="alert">
                {error}
              </div>
            )}

            {/* List */}
            {!loading && !error && (
              <div className="list-group list-group-flush">
                {(activeTab === 'future' ? futureVisits : pastVisits).length === 0 && (
                  <div className="text-center py-5">
                    <Calendar size={48} className="text-muted mb-3" />
                    <p className="text-muted">No {activeTab === 'future' ? 'upcoming' : 'past'} appointments found.</p>
                  </div>
                )}

                {(activeTab === 'future' ? futureVisits : pastVisits).map(visit => (
                  <div key={visit.id} className="list-group-item border-0 border-bottom py-3 px-0">
                    <div className="d-flex justify-content-between align-items-start">
                      <div>
                        <h6 className="mb-2 text-primary fw-bold">{visit.service}</h6>
                        <div className="d-flex align-items-center gap-2 mb-1">
                          <User size={16} className="text-muted" />
                          <span className="text-dark fw-medium">{visit.doctor}</span>
                        </div>
                        <div className="d-flex align-items-center gap-3">
                          <div className="d-flex align-items-center gap-1">
                            <Calendar size={14} className="text-muted" />
                            <small className="text-muted">{visit.date}</small>
                          </div>
                          <div className="d-flex align-items-center gap-1">
                            <Clock size={14} className="text-muted" />
                            <small className="text-muted">{visit.time}</small>
                          </div>
                        </div>
                      </div>
                      <span className={`badge rounded-pill px-3 py-2 ${visit.status === 'Completed' ? 'bg-secondary' :
                        visit.status === 'Confirmed' ? 'bg-success' :
                          visit.status === 'Canceled' ? 'bg-danger' :
                            'bg-warning text-dark'
                        }`}>
                        {visit.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  );
};

export default PatientProfilePage;

