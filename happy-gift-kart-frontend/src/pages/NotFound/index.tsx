import React from 'react';
import { Result } from 'antd';
import { useNavigate } from 'react-router-dom';
import { Container, Row, Col } from 'react-bootstrap';
import { CButton } from '../../components/Cantdcomponent';

const NotFound: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: '60vh', padding: '80px 20px' }}>
      <Row className="w-100">
        <Col className="d-flex justify-content-center">
          <Result
            status="404"
            title="404"
            subTitle="Oops! The page you are looking for does not exist."
            extra={
              <CButton type="primary" size="large" onClick={() => navigate('/')} style={{ backgroundColor: '#F80A4A' }}>
                Back to Home
              </CButton>
            }
          />
        </Col>
      </Row>
    </Container>
  );
};

export default NotFound;
