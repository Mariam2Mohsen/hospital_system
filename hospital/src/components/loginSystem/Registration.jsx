import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Card, Alert } from 'react-bootstrap';
import { FaUser, FaLock, FaEnvelope, FaStethoscope } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { registerUser } from '../../api/auth';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Login.css';
import { useAuth } from "../../AuthContext";

const departments = [
  { value: 'Cardiology', label: 'Cardiology' },
  { value: 'Pediatrics', label: 'Pediatrics' },
  { value: 'Neurology', label: 'Neurology' },
  { value: 'General Medicine', label: 'General Practice' },
  { value: 'Ophthalmology', label: 'Ophthalmology' },
  { value: 'Dermatology', label: 'Dermatology' },
  { value: 'Orthopedics', label: 'Orthopedics' },
];

const Registration = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [userRole, setUserRole] = useState('patient');
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    department: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevData => ({
      ...prevData,
      [name]: value
    }));
  };

  const handleRoleChange = (e) => {
    setUserRole(e.target.value);
    setFormData(prevData => ({
      ...prevData,
      department: '',
    }));
  };

  const validateForm = () => {
    // Validate username
    if (formData.username.trim().length < 3) {
      setError('Username must be at least 3 characters long');
      return false;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Please enter a valid email address');
      return false;
    }

    // Validate password strength
    if (formData.password.length < 8) {
      setError('Password must be at least 8 characters long');
      return false;
    }

    const hasUpperCase = /[A-Z]/.test(formData.password);
    const hasLowerCase = /[a-z]/.test(formData.password);
    const hasNumber = /[0-9]/.test(formData.password);

    if (!hasUpperCase || !hasLowerCase || !hasNumber) {
      setError('Password must contain at least one uppercase letter, one lowercase letter, and one number');
      return false;
    }

    // Validate doctor specialty selection
    if (userRole === 'doctor' && !formData.department) {
      setError('Please select a specialty for doctor registration');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    // Validate form before submission
    if (!validateForm()) {
      setIsLoading(false);
      return;
    }

    try {
      // Use the auth API to register
      const { user, jwt, role, doctorId } = await registerUser({
        username: formData.username.trim(),
        email: formData.email.trim(),
        password: formData.password,
        role: userRole,
        department: formData.department,
      });

      console.log("Registration successful:", { role, userId: user.id });

      // Update auth context
      login(jwt, role, user, doctorId);

      // Redirect based on role
      if (role === 'doctor') {
        navigate('/doctor/dashboard');
      } else {
        navigate('/appointments');
      }

    } catch (err) {
      console.error("Registration failed:", err);
      // Since auth.js now parses the error, err.message should be the clean message
      setError(err.message || "Registration failed. Please check network or server status.");

      setFormData(prev => ({ ...prev, password: '' }));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <Container>
        <Row className="justify-content-center">
          <Col md={6} lg={5}>
            <Card className="shadow-lg auth-card border-0">
              <Card.Body>
                <h2 className="text-center mb-4 auth-title">
                  Join HealthFlow
                </h2>

                {/* Error Alert */}
                {error && <Alert variant="danger">{error}</Alert>}

                <Form onSubmit={handleSubmit}>
                  {/* Role Selection */}
                  <Form.Group className="mb-4">
                    <Form.Label className="text-muted">
                      I am registering as:
                    </Form.Label>
                    <div className="d-flex gap-4">
                      <Form.Check
                        type="radio"
                        label="Patient"
                        name="role"
                        id="rolePatient"
                        value="patient"
                        checked={userRole === 'patient'}
                        onChange={handleRoleChange}
                        className="text-muted"
                      />
                      <Form.Check
                        type="radio"
                        label="Doctor"
                        name="role"
                        id="roleDoctor"
                        value="doctor"
                        checked={userRole === 'doctor'}
                        onChange={handleRoleChange}
                        className="text-muted"
                      />
                    </div>
                  </Form.Group>

                  {/* Username Field */}
                  <Form.Group className="mb-3" controlId="username">
                    <Form.Label className="text-muted">
                      <FaUser className="me-2" /> Username
                    </Form.Label>
                    <Form.Control
                      type="text"
                      name="username"
                      placeholder="Choose a username"
                      className="form-control-lg auth-input"
                      value={formData.username}
                      onChange={handleChange}
                      required
                      disabled={isLoading}
                    />
                  </Form.Group>

                  {/* Email Field */}
                  <Form.Group className="mb-3" controlId="email">
                    <Form.Label className="text-muted">
                      <FaEnvelope className="me-2" /> Email Address
                    </Form.Label>
                    <Form.Control
                      type="email"
                      name="email"
                      placeholder="Enter your email"
                      className="form-control-lg auth-input"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      disabled={isLoading}
                    />
                  </Form.Group>

                  {/* Password Field */}
                  <Form.Group className="mb-4" controlId="password">
                    <Form.Label className="text-muted">
                      <FaLock className="me-2" /> Password
                    </Form.Label>
                    <Form.Control
                      type="password"
                      name="password"
                      placeholder="Choose a password (min 8 chars)"
                      className="form-control-lg auth-input"
                      value={formData.password}
                      onChange={handleChange}
                      required
                      disabled={isLoading}
                    />
                  </Form.Group>

                  {/* Doctor Specialty Field (Conditional) */}
                  {userRole === 'doctor' && (
                    <Form.Group className="mb-4" controlId="department">
                      <Form.Label className="text-muted">
                        <FaStethoscope className="me-2" /> Doctor's Specialty
                      </Form.Label>
                      <Form.Control
                        as="select"
                        name="department"
                        value={formData.department}
                        onChange={handleChange}
                        className="form-control-lg auth-input"
                        required
                        disabled={isLoading}
                      >
                        <option value="">Select Department</option>
                        {departments.map((dept) => (
                          <option key={dept.value} value={dept.value}>
                            {dept.label}
                          </option>
                        ))}
                      </Form.Control>
                    </Form.Group>
                  )}

                  {/* Submit Button */}
                  <Button
                    variant="primary"
                    type="submit"
                    className="w-100 btn-lg auth-btn"
                    disabled={isLoading}
                  >
                    {isLoading ? 'Registering...' : 'Register Account'}
                  </Button>

                  {/* Login Link */}
                  <div className="text-center mt-3">
                    <p className="mb-0 text-muted">
                      Already have an account?{' '}
                      <a
                        href="/login"
                        className="text-decoration-none register-link"
                      >
                        Sign In
                      </a>
                    </p>
                  </div>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Registration;