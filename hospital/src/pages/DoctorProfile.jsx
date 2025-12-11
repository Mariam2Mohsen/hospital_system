
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import client from "../utils/strapi";
import { useAuth } from "../AuthContext";

const DoctorDashboard = () => {
  const navigate = useNavigate();
  const { logout, user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [doctorInfo, setDoctorInfo] = useState({ name: user?.username || 'Doctor' });
  const doctorId = localStorage.getItem('doctorId') || user?.doctorId;

  const fetchDashboardData = async () => {
    if (!doctorId) {
      setLoading(false);
      return;
    }
    setLoading(true);

    try {
      // 1. Fetch Doctor Info
      const infoRes = await client.collection('doctors').findOne(doctorId);
      const docData = infoRes.data?.attributes || infoRes.data || infoRes.attributes || infoRes;
      setDoctorInfo(docData || { name: 'Doctor' });

      // 2. Fetch Appointments for this doctor
      const apptRes = await client.collection('appointments').find({
        filters: { doctors: { id: { $eq: doctorId } } },
        populate: 'patient',
        sort: 'appointmentDate:asc'
      });

      if (apptRes.data) {
        const mapped = apptRes.data.map(item => {
          const attrs = item.attributes || item;
          // Patient relation might be singular or plural depending on schema, usually one patient per appt
          // Helper to extract patient info safely
          let patientInfo = {};
          if (attrs.patient?.data) {
            const pData = Array.isArray(attrs.patient.data) ? attrs.patient.data[0] : attrs.patient.data;
            patientInfo = pData?.attributes || pData || {};
          } else if (attrs.patient) {
            patientInfo = attrs.patient.attributes || attrs.patient;
          }

          return {
            id: item.id || attrs.id,
            patientName: patientInfo?.name || 'Unknown',
            date: new Date(attrs.appointmentDate).toLocaleDateString(),
            time: new Date(attrs.appointmentDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            reason: attrs.ReasonForVisit || 'No reason provided',
            status: attrs.statusStatement || 'Pending',
          };
        });
        setAppointments(mapped);
      }
    } catch (err) {
      const is404 = err.status === 404 || (err.response && err.response.status === 404);

      if (!is404) {
        console.error("Error fetching dashboard data:", err);
      }

      // Handle 404 specifically
      if (err.status === 404 || (err.response && err.response.status === 404)) {
        console.warn("Doctor profile not found, using user account details.");
        setDoctorInfo({ name: user?.username || 'Doctor (Profile Pending)' });
      }
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (appointmentId, newStatus) => {
    try {
      // Update Logic
      await client.collection('appointments').update(appointmentId, {
        statusStatement: newStatus
      });
      // Optimistic update
      setAppointments(prev => prev.map(app =>
        app.id === appointmentId ? { ...app, status: newStatus } : app
      ));
    } catch (error) {
      console.error('Failed to update status:', error);
      alert("Failed to update status");
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  useEffect(() => {
    fetchDashboardData();
  }, [doctorId]);

  const totalConfirmed = appointments.filter(a => a.status === 'Confirmed').length;
  const totalPending = appointments.filter(a => a.status === 'Pending').length;

  const getStatusBadge = (status) => {
    let color = 'bg-secondary';
    if (status === 'Confirmed') color = 'bg-success';
    else if (status === 'Pending') color = 'bg-warning text-dark';
    else if (status === 'Canceled') color = 'bg-danger';

    return <span className={`badge ${color} p-2`}>{status}</span>;
  };

  if (loading) return <div className="p-5 text-center"><div className="spinner-border text-primary"></div></div>;
  if (!doctorId) return (
    <div className="container p-5 text-center">
      <div className="alert alert-warning">
        You are logged in, but no Doctor ID is linked. <br />
        Please ensure your email matches a doctor profile.
      </div>
      <button onClick={handleLogout} className="btn btn-outline-danger">Back to Login</button>
    </div>
  );

  return (
    <div className="container-fluid">
      <div className="row">
        {/* Sidebar */}
        <div className="col-md-3 bg-dark text-white p-4" style={{ minHeight: '100vh' }}>
          <h4 className="mb-4 border-bottom pb-2">Doctor Panel</h4>
          <ul className="nav nav-pills flex-column">
            <li className="nav-item"><a href="#" className="nav-link active">Dashboard</a></li>
            <li className="nav-item"><a href="#" className="nav-link text-white">Profile</a></li>
          </ul>
        </div>

        {/* Main Content */}
        <div className="col-md-9 p-4">
          <div className="d-flex justify-content-between align-items-center mb-4 border-bottom pb-3">
            <h1 className="h3">Welcome, Dr. {doctorInfo.name}</h1>
            <button onClick={handleLogout} className="btn btn-outline-danger btn-sm">Logout</button>
          </div>

          {/* Stats */}
          <div className="row mb-4">
            <div className="col-md-4">
              <div className="card text-center bg-primary text-white shadow-sm">
                <div className="card-body">
                  <h5 className="card-title">Total</h5>
                  <p className="fs-2 fw-bold">{appointments.length}</p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card text-center bg-success text-white shadow-sm">
                <div className="card-body">
                  <h5 className="card-title">Confirmed</h5>
                  <p className="fs-2 fw-bold">{totalConfirmed}</p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card text-center bg-warning text-dark shadow-sm">
                <div className="card-body">
                  <h5 className="card-title">Pending</h5>
                  <p className="fs-2 fw-bold">{totalPending}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Table */}
          <h2 className="mb-3">Upcoming Patients</h2>
          <div className="card shadow-sm">
            <div className="card-body">
              {appointments.length === 0 ? (
                <p className="text-muted">No appointments found.</p>
              ) : (
                <div className="table-responsive">
                  <table className="table table-striped table-hover align-middle">
                    <thead className="table-dark">
                      <tr>
                        <th>Patient</th>
                        <th>Date & Time</th>
                        <th>Reason</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {appointments.map(app => (
                        <tr key={app.id}>
                          <td>{app.patientName}</td>
                          <td>{app.date} @ {app.time}</td>
                          <td>{app.reason}</td>
                          <td>{getStatusBadge(app.status)}</td>
                          <td>
                            {app.status === 'Pending' && (
                              <button onClick={() => handleUpdateStatus(app.id, 'Confirmed')} className="btn btn-success btn-sm me-2">Confirm</button>
                            )}
                            {app.status !== 'Canceled' && (
                              <button onClick={() => handleUpdateStatus(app.id, 'Canceled')} className="btn btn-danger btn-sm">Cancel</button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;