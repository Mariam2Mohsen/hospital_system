import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import Nav from './components/navbar/Nav';
import Footer from './components/footer/Footer';
import AppointmentSidebar from './components/AppointmentSidebar/AppointmentSidebar';
import AppLayout from './pages/doctorpage/AppLayout';
import Home from './pages/Home';
import ServicesPage from './components/services/Services';
import Login from './components/loginSystem/Login'
import Registration from './components/loginSystem/Registration';
import DoctorList from './components/DoctorList/DoctorList';
import DoctorDetail from './components/doctorDetails/DoctorDetail';
import Form from './components/booking-system/Form';
import DoctorProfile from './pages/DoctorProfile';
import PatientProfilePage from './pages/Patient';
import DoctorDashboard from './pages/DoctorProfile';
import About from './pages/About';
import Contact from './pages/Contact';
import { AuthProvider, useAuth } from './AuthContext';

const ProtectedRoute = ({ children, allowedRoles }) => {
    const { isAuthenticated, user } = useAuth();

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    if (allowedRoles && !allowedRoles.includes(user.role)) {
        return <Navigate to="/" replace />;
    }

    return children;
};

// Wrapper to handle root redirection
const HomeWrapper = () => {
    const { isAuthenticated } = useAuth();
    return isAuthenticated ? <Home /> : <Navigate to="/login" replace />;
};

const MainLayout = () => {
    return (
        <>
            <Nav />
            <main style={{ paddingTop: '80px', minHeight: '100vh', width: '100%' }}>
                <Outlet />
            </main>
        </>
    );
};

const App = () => {
    return (
        <Router>
            <Routes>
                {/* 1. Auth Routes (No Navbar) */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Registration />} />

                {/* 2. Main App Routes (With Navbar) */}
                <Route element={<MainLayout />}>
                    {/* Root redirection */}
                    <Route path="/" element={<HomeWrapper />} />

                    <Route path="/home" element={<Home />} />

                    {/* Patient Routes */}
                    <Route
                        path="/appointments"
                        element={<ProtectedRoute allowedRoles={['patient']}><AppLayout /></ProtectedRoute>}
                    />
                    <Route
                        path="/patient/profile"
                        element={<ProtectedRoute allowedRoles={['patient']}><PatientProfilePage /></ProtectedRoute>}
                    />

                    {/* Doctor Routes */}
                    <Route
                        path="/doctor/dashboard"
                        element={<ProtectedRoute allowedRoles={['doctor']}><DoctorDashboard /></ProtectedRoute>}
                    />

                    {/* Public Pages */}
                    <Route path="/services" element={<ServicesPage />} />
                    <Route path="/doctors" element={<DoctorList onSelectDoctor={(doc) => console.log('Selected:', doc)} />} />
                    <Route path="/doctors/:id" element={<DoctorDetail />} />
                    <Route path="/book" element={<Form />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />

                    <Route path="*" element={<h2>404 Not Found</h2>} />
                </Route>
            </Routes>
        </Router>
    );
};

export default App;