import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Alert } from 'react-bootstrap';
import { useAuth } from '../contexts/AuthContext';

function Login() {
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signInWithGoogle } = useAuth();

  async function handleLogin() {
    try {
      setError('');
      setLoading(true);
      await signInWithGoogle();
    } catch (error) {
      setError('Failed to sign in: ' + error.message);
    }
    setLoading(false);
  }

  return (
    <Container className="d-flex align-items-center justify-content-center" style={{ minHeight: '100vh' }}>
      <div className="w-100" style={{ maxWidth: '400px' }}>
        <Card className="shadow">
          <Card.Header className="text-center bg-primary text-white">
            <h3>Login to Access Dashboard</h3>
          </Card.Header>
          <Card.Body className="text-center">
            {error && <Alert variant="danger">{error}</Alert>}
            <Button
              disabled={loading}
              className="w-100 btn-lg"
              variant="danger"
              onClick={handleLogin}
            >
              <i className="fab fa-google me-2"></i>
              Sign in with Google
            </Button>
          </Card.Body>
        </Card>
      </div>
    </Container>
  );
}

export default Login;
