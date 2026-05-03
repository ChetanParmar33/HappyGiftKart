import React from 'react';
import { Outlet, Link } from 'react-router-dom';

const AdminLayout: React.FC = () => {
  return (
    <div>
      <header style={{ padding: '1rem', background: '#222222', color: 'white' }}>
        <nav>
          <Link to="/dashboard" style={{ color: 'white', marginRight: '1rem' }}>Dashboard</Link>
          <Link to="/login" style={{ color: 'white' }}>Login</Link>
        </nav>
      </header>
      <main style={{ padding: '1rem' }}>
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
