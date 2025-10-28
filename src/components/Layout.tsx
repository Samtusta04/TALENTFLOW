import { NavLink } from 'react-router-dom';
import { ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <header style={{
        backgroundColor: '#0f172a',
        color: 'white',
        padding: '1rem 2rem',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
      }}>
        <nav style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginRight: '2rem' }}>
            TALENTFLOW
          </h1>
          <NavLink 
            to="/" 
            style={({ isActive }) => ({
              color: isActive ? '#60a5fa' : 'white',
              textDecoration: 'none',
              fontWeight: isActive ? 'bold' : 'normal',
              padding: '0.5rem',
            })}
          >
            Jobs
          </NavLink>
          <NavLink 
            to="/candidates"
            style={({ isActive }) => ({
              color: isActive ? '#60a5fa' : 'white',
              textDecoration: 'none',
              fontWeight: isActive ? 'bold' : 'normal',
              padding: '0.5rem',
            })}
          >
            Candidates
          </NavLink>
        </nav>
      </header>
      <main style={{ flex: 1, padding: '2rem' }}>
        {children}
      </main>
    </div>
  );
}
