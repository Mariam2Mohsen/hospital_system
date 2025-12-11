
import { useState } from 'react';
import SideNav from '../../components/sideNav/SideNav';
import AppointmentSidebar from '../../components/AppointmentSidebar/AppointmentSidebar';
import DoctorList from '../../components/DoctorList/DoctorList';
import DoctorDetail from '../../components/doctorDetails/DoctorDetail';
const AppLayout = () => {
  const [selectedDoctor, setSelectedDoctor] = useState(null);



  return (
    <div className="d-flex bg-light min-vh-100">

      <SideNav />

      <div className="container-fluid py-3 px-4 flex-grow-1">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="mb-0">Appointment</h2>
          {/* Header Icons/Profile (right side) */}
          <div className="d-flex align-items-center">
            <i className="bi bi-bell me-3 fs-5 text-muted"></i>
            <i className="bi bi-moon me-3 fs-5 text-muted"></i>
            <img src="path/to/avatar.jpg" alt="User" className="rounded-circle" style={{ width: '35px', height: '35px' }} />
            <span className="ms-2 fw-bold">Razaa</span>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-3">
            <AppointmentSidebar />
          </div>
          <div className="col-lg-5">
            <DoctorList onSelectDoctor={setSelectedDoctor} />
          </div>

          <div className="col-lg-4">
            <DoctorDetail doctorId={selectedDoctor?.id} />
          </div>

        </div>
      </div>
    </div>
  );
};








// import React from 'react';
// import { Navigate } from 'react-router-dom';
//  import SideNav from '../../components/sideNav/SideNav';
// import { Bell, Moon } from 'lucide-react'; 

// const AppLayout = ({ contentComponent: ContentComponent, role }) => {
//     // Authentication Check: Requires JWT and the corresponding role ID
//     const isLoggedIn = localStorage.getItem('jwt');
//     const roleIdKey = role === 'doctor' ? 'doctorId' : 'patientId';
//     const roleId = localStorage.getItem(roleIdKey);

//     if (!isLoggedIn || !roleId) {
//         // Redirects unauthenticated users
//         return <Navigate to="/login" replace />;
//     }

//     const dashboardTitle = role === 'doctor' ? 'Doctor Dashboard' : 'Patient Profile';

//     return (
//         <div className="d-flex bg-light min-vh-100">
//             <SideNav role={role} /> 

//             <div className="container-fluid py-3 px-4 flex-grow-1">
//                 {/* Header/Title Bar (Content from your original AppLayout.jsx snippet) */}
//                 <div className="d-flex justify-content-between align-items-center mb-3 pt-4">
//                     <h2 className="mb-0">{dashboardTitle}</h2>
//                     <div className="d-flex align-items-center">
//                          <i className="bi bi-bell me-3 fs-5 text-muted"></i>
//                          <i className="bi bi-moon me-3 fs-5 text-muted"></i>
//                          <img src="path/to/avatar.jpg" alt="User" className="rounded-circle" style={{width: '35px', height: '35px'}} />
//                          <span className="ms-2 fw-bold">User Name</span> {/* Replace with actual user name */}
//                     </div>
//                 </div>

//                 {/* Main Content Area */}
//                 <div className="row">
//                     <div className="col-12">
//                         {/* Renders DoctorProfile or Patient component based on role prop */}
//                         <ContentComponent /> 
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };

export default AppLayout;