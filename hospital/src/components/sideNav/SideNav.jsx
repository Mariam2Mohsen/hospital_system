
import React from 'react';

const SideNav = () => {
  return (
    <div className="side-nav d-flex flex-column align-items-center">
      
      <div className="p-3 mb-4">
        <div className="bg-primary rounded-circle text-white d-flex justify-content-center align-items-center"
             style={{ width: '35px', height: '35px', fontSize: '1.2rem' }}>
          <i className="bi bi-star"></i> 
        </div>
      </div>
      
      <div className="text-uppercase small fw-bold mb-5" style={{ transform: 'rotate(-90deg)', whiteSpace: 'nowrap' }}>
         Menu
      </div>

      <nav className="nav flex-column w-100">
        
        <a className="nav-link active" href="#" title="Dashboard">
          <i className="bi bi-grid-fill"></i> {/* Icon for Dashboard/Home */}
        </a>
        
        <a className="nav-link" href="#" title="Calendar">
          <i className="bi bi-calendar-event"></i>
        </a>
        
        <a className="nav-link" href="#" title="Messages">
          <i className="bi bi-chat-dots"></i>
        </a>
        
        <a className="nav-link" href="#" title="Patients">
          <i className="bi bi-people"></i>
        </a>
        
        <a className="nav-link" href="#" title="Reports">
          <i className="bi bi-graph-up"></i>
        </a>

        {/* The 'active' class on the link above (bi-calendar-event) corresponds to the selected icon in the image */}
      </nav>

      {/* Settings Icon (Bottom) */}
      <div className="mt-auto mb-3">
        <a className="nav-link" href="#" title="Settings">
          <i className="bi bi-gear"></i>
        </a>
      </div>
      
      {/* Help/Info Icon (Bottom) */}
      <div className="mb-3">
        <a className="nav-link" href="#" title="Info">
          <i className="bi bi-info-circle"></i>
        </a>
      </div>
      
    </div>
  );
};

export default SideNav;



// import React from 'react';
// import { NavLink, useNavigate } from 'react-router-dom';

// const SideNav = ({ role }) => {
//     const navigate = useNavigate();
    
//     // Links configured based on the user's role
//     const links = role === 'doctor'
//         ? [
//             { path: '/dashboard/doctor', icon: 'bi-grid-fill', title: 'Dashboard' },
//             { path: '/dashboard/doctor/appointments', icon: 'bi-calendar-event', title: 'Appointments' },
//             { path: '/dashboard/doctor/patients', icon: 'bi-people', title: 'Patients' },
//             { path: '/dashboard/doctor/reports', icon: 'bi-graph-up', title: 'Reports' },
//         ]
//         : [ // Patient Links
//             { path: '/dashboard/patient', icon: 'bi-person-badge', title: 'Profile' },
//             { path: '/dashboard/patient/appointments', icon: 'bi-calendar-check', title: 'My Bookings' },
//             { path: '/doctors', icon: 'bi-search', title: 'Find Doctor' },
//         ];

//     const handleLogout = () => {
//         localStorage.clear(); // Clear all user tokens and IDs
//         navigate('/login');
//     };

//     return (
//         <div className="side-nav d-flex flex-column align-items-center bg-white shadow" style={{ minWidth: '70px' }}>
            
//             {/* Top Logo/Star Icon */}
//             <div className="p-3 mb-4">
//                 <NavLink to="/" className="text-decoration-none">
//                     <div className="bg-primary rounded-circle text-white d-flex justify-content-center align-items-center"
//                          style={{ width: '35px', height: '35px', fontSize: '1.2rem' }}>
//                         <i className="bi bi-star"></i> 
//                     </div>
//                 </NavLink>
//             </div>
            
//             {/* Menu Label */}
//             <div className="text-uppercase small fw-bold mb-5 text-muted" style={{ transform: 'rotate(-90deg)', whiteSpace: 'nowrap' }}>
//                  Menu
//             </div>

//             {/* Navigation Icons */}
//             <nav className="nav flex-column w-100">
//                 {links.map((link) => (
//                     <NavLink 
//                         key={link.path}
//                         // We use partial matching for active state to highlight the dashboard link 
//                         // even on sub-pages (e.g., /dashboard/doctor/appointments)
//                         to={link.path} 
//                         title={link.title}
//                         className={({ isActive }) => 
//                             `nav-link text-center fs-5 py-3 ${isActive ? 'active text-primary' : 'text-muted'}`
//                         }
//                     >
//                       <i className={`bi ${link.icon}`}></i>
//                     </NavLink>
//                 ))}
//             </nav>

//             {/* Logout Icon (Bottom) */}
//             <div className="mt-auto mb-3">
//                 <a href="#" onClick={handleLogout} className="nav-link text-center text-danger" title="Logout">
//                   <i className="bi bi-box-arrow-right fs-5"></i>
//                 </a>
//             </div>
//         </div>
//     );
// };

// export default SideNav;