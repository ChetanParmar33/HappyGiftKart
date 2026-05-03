import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const Login: React.FC = () => {
  return (
    <Container className="my-5">
      <Row className="justify-content-center">
        <Col md={6}>
          <div className="login-card p-4 shadow-sm border rounded bg-white">
            <h1 className="text-center mb-4">Login</h1>
            <p className="text-center text-muted">Please enter your credentials to continue.</p>
            {/* Form will go here */}
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default Login;
