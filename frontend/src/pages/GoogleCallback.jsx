import React, { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function GoogleCallback() {
  const [params] = useSearchParams();
  const { loginWithToken } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const token = params.get('token');
    const role  = params.get('role');
    const error = params.get('error');

    if (error || !token) {
      navigate('/login?error=google_failed');
      return;
    }

    // Store token and redirect — loginWithToken fetches /auth/me to get full user
    loginWithToken(token).then(() => {
      navigate(`/${role}`);
    }).catch(() => {
      navigate('/login?error=google_failed');
    });
  }, []);

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center',
      justifyContent: 'center', background: 'var(--bg)',
      fontFamily: 'Inter, sans-serif', color: 'var(--text-muted)',
    }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>💬</div>
        <p>Signing you in with Google…</p>
      </div>
    </div>
  );
}
