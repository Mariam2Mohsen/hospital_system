import { Fragment, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { Container, Row, Col, Form, Button, Card, Alert } from "react-bootstrap";
import { FaLock, FaUser } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../AuthContext";
import { loginUser } from "../../api/auth";
import "./Login.css";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [credentials, setCredentials] = useState({
    identifier: "",
    password: "",
  });
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setCredentials({
      ...credentials,
      [e.target.id]: e.target.value,
    });
    // Clear error when user types
    if (error) setError(null);
  };

  const validateLogin = () => {
    // Validate email/username is not empty
    if (credentials.identifier.trim().length === 0) {
      setError('Email or username is required');
      return false;
    }

    // Validate password is not empty
    if (credentials.password.trim().length === 0) {
      setError('Password is required');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    // Validate form before submission
    if (!validateLogin()) {
      return;
    }

    setIsLoading(true);

    try {
      // Use the auth API to login
      const { user, jwt, role, doctorId } = await loginUser(
        credentials.identifier.trim(),
        credentials.password
      );

      console.log("Login successful:", { role, userId: user.id });

      // Update auth context with complete user data
      login(jwt, role, user, doctorId);

      // Redirect based on role
      if (role === 'doctor') {
        navigate('/doctor/dashboard');
      } else {
        navigate('/');
      }
    } catch (err) {
      console.error("Login failed:", err);

      let errMsg = "Login failed. Please check your credentials.";

      if (err.response && err.response.data && err.response.data.error) {
        errMsg = err.response.data.error.message || errMsg;
      }

      setError(errMsg);
      // Clear password on failure
      setCredentials(prev => ({ ...prev, password: '' }));
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegisterClick = (e) => {
    e.preventDefault();
    navigate("/register");
  };

  return (
    <Fragment>
      <div className="auth-page">
        <Container>
          <Row className="justify-content-center">
            <Col md={6} lg={4}>
              <Card className="shadow-lg auth-card border-0">
                <Card.Body>
                  <h2 className="text-center mb-4 auth-title">
                    Sign In to HealthFlow
                  </h2>

                  {/* Error Alert */}
                  {error && <Alert variant="danger">{error}</Alert>}

                  <Form onSubmit={handleSubmit}>
                    <Form.Group className="mb-3" controlId="identifier">
                      <Form.Label className="text-muted">
                        <FaUser className="me-2" /> Email or Username
                      </Form.Label>
                      <Form.Control
                        type="text"
                        placeholder="Enter your email or username"
                        className="form-control-lg auth-input"
                        value={credentials.identifier}
                        onChange={handleChange}
                        required
                        disabled={isLoading}
                      />
                    </Form.Group>

                    <Form.Group className="mb-4" controlId="password">
                      <Form.Label className="text-muted">
                        <FaLock className="me-2" /> Password
                      </Form.Label>
                      <Form.Control
                        type="password"
                        placeholder="Password"
                        className="form-control-lg auth-input"
                        value={credentials.password}
                        onChange={handleChange}
                        required
                        disabled={isLoading}
                      />
                    </Form.Group>

                    <Button
                      variant="primary"
                      type="submit"
                      className="w-100 btn-lg auth-btn"
                      disabled={isLoading}
                    >
                      {isLoading ? 'Signing In...' : 'Login'}
                    </Button>

                    <div className="text-center mt-3">
                      <a
                        href="/forgot-password"
                        className="text-decoration-none forgot-link"
                      >
                        Forgot Password?
                      </a>
                    </div>
                    <div className="text-center mt-2">
                      <p className="mb-0 text-muted">
                        Don't have an account?{" "}
                        <a
                          href="/register"
                          onClick={handleRegisterClick}
                          className="text-decoration-none register-link"
                        >
                          Register Now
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
    </Fragment>
  );
};

export default Login;