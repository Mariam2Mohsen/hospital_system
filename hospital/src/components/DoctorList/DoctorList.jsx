import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import client from "../../utils/strapi";

import { getDoctorImageUrl } from "../../utils/doctorImages";


const DoctorList = ({ onSelectDoctor }) => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const departmentFilter = searchParams.get('department');

  useEffect(() => {
    const fetchDoctors = async () => {
      setLoading(true);
      try {
        const params = { populate: '*' };
        if (departmentFilter) {
          params.filters = { specialty: { $eq: departmentFilter } };
        }

        const response = await client.collection('doctors').find(params);

        if (response.data) {
          const mappedDocs = response.data.map(item => {
            const attrs = item.attributes || item;
            return {
              id: item.id || attrs.id,
              name: attrs.name,
              specialty: attrs.specialty,
              price: attrs.price || 150,
              imageUrl: getDoctorImageUrl(item)
            };
          });
          setDoctors(mappedDocs);
        } else {
          console.warn("Unexpected API response structure:", response);
          setDoctors([]);
        }
      } catch (err) {
        console.error("Failed to fetch doctors:", err);
        const detailedError = err.response
          ? `${err.response.status} ${err.response.statusText}: ${JSON.stringify(err.response.data)}`
          : err.message;
        setError(`Unable to load doctors. Error: ${detailedError}`);
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, [departmentFilter]);

  const departments = [
    { name: 'Cardiology' },
    { name: 'Neurology' },
    { name: 'Orthopedics' },
    { name: 'Pediatrics' },
    { name: 'General Medicine' },
    { name: 'Dermatology' },
    { name: 'Ophthalmology' }
  ];

  const handleCategoryClick = (name) => setSearchParams({ department: name });
  const clearFilters = () => setSearchParams({});

  if (loading) return (
    <div className="d-flex justify-content-center align-items-center p-5 min-vh-100">
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>
  );

  if (error) return (
    <div className="p-5 text-center bg-danger-subtle border border-danger rounded shadow-lg mx-auto" style={{ maxWidth: '600px' }}>
      <h4 className="text-danger mb-3">⚠️ Error Loading Doctors</h4>
      <pre className="text-start bg-light p-3 rounded" style={{ whiteSpace: 'pre-wrap', fontSize: '0.8rem', color: '#6c757d' }}>{error}</pre>
      <button className="btn btn-danger mt-4" onClick={() => window.location.reload()}>Retry</button>
    </div>
  );

  return (
    <div className="p-4 p-md-5 bg-white rounded-4 shadow-lg mx-auto" style={{ maxWidth: '1000px' }}>
      <header className="mb-5 border-bottom pb-3">
        {/* Modern, bold title and count */}
        <div className="d-flex justify-content-between align-items-center">
          <h1 className="fw-bold mb-0 text-dark">
            {departmentFilter ? `${departmentFilter} Specialists` : 'Our Doctors'}
            <span className="badge bg-primary-subtle text-primary ms-3 fs-6 fw-normal rounded-pill">
              {doctors.length}
            </span>
          </h1>
          {departmentFilter && (
            <button className="btn btn-link btn-sm text-decoration-none" onClick={clearFilters}>
              <i className="bi bi-x-circle me-1"></i> Clear Filter
            </button>
          )}
        </div>
      </header>
      <div className="d-flex gap-2 mb-5 overflow-auto pb-2 flex-nowrap" style={{ WebkitOverflowScrolling: 'touch' }}>
        <button
          className={`btn btn-sm rounded-pill flex-shrink-0 ${!departmentFilter ? 'btn-primary shadow' : 'btn-outline-secondary'}`}
          onClick={clearFilters}
        >
          All Departments
        </button>
        {departments.map((d, i) => (
          <button
            key={i}
            className={`btn btn-sm rounded-pill flex-shrink-0 ${departmentFilter === d.name ? 'btn-primary shadow' : 'btn-outline-secondary'}`}
            onClick={() => handleCategoryClick(d.name)}
          >
            {d.name}
          </button>
        ))}
      </div>

      <div className="row g-4">
        {doctors.map(doctor => (
          <div key={doctor.id} className="col-12 col-md-6 col-lg-4"
            onClick={() => onSelectDoctor && onSelectDoctor(doctor)}>
            <div className="card h-100 border-0 rounded-4 shadow-sm hover-shadow-lg transition-all"
              style={{ transition: 'box-shadow 0.3s ease-in-out', cursor: 'pointer' }}>

              <div className="card-body d-flex flex-column align-items-center text-center p-4">
                <img
                  src={doctor.imageUrl}
                  alt={doctor.name}
                  className="rounded-circle mb-3 border border-4 border-light-subtle"
                  style={{ width: 90, height: 90, objectFit: 'cover' }}
                />

                <h5 className="mb-1 fw-bold text-dark">{doctor.name}</h5>
                <p className="text-primary fw-medium mb-3">{doctor.specialty}</p>
                <span className="badge bg-secondary-subtle text-dark-emphasis mb-3 py-2 px-3">
                  ${doctor.price} / consultation
                </span>

                <div className="mt-auto d-grid gap-2 col-12">
                  <Link
                    to={`/book?doctor=${doctor.id}`}  // ← Passes doctor ID via URL
                    className="btn btn-primary fw-bold rounded-pill"
                  >
                    Book Now
                  </Link>
                  {/* <Link
                    to={`/doctors/${doctor.id}`}
                    className="btn btn-outline-secondary rounded-pill"
                  >
                    View Profile
                  </Link> */}
                </div>
              </div>
            </div>
          </div>
        ))}
        {doctors.length === 0 && (
          <div className="col-12 p-5 text-center text-muted bg-light rounded-3">
            <i className="bi bi-person-slash fs-2 mb-2"></i>
            <p className="lead">No doctors found matching your selection.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DoctorList;