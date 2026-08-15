//registeration is only available for students.
/**
* React: Required for creating React components.
* useState: Stores component state.
* Link: Creates navigation links without reloading the page.
* useNavigate: Redirects users programmatically.
* useAuth: Accesses authentication functions from AuthContext.
* toast: Displays popup notifications (success or error messages).
 */
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import toast from 'react-hot-toast';

//register component
export default function Register() {

  //set up state variables and functions from the AuthContext.
  const { register, loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const [faculties, setFaculties] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', password: '', faculty_id: '' });
  const [loading, setLoading] = useState(false);


  //fetches the list of faculties from the API when the component mounts and sets the faculties state.
  useEffect(() => {
    api.get('/users/faculties').then(res => setFaculties(res.data.faculties)).catch(() => {});
  }, []);


  //handles register form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      //calls the register function from AuthContext
      await register(form.name, form.email, form.password, form.faculty_id || null);
      toast.success('Account created! Welcome.');
      navigate('/student');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  //describes the structure and styling of the registration page
   return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo"> Hello College</div>
        <p className="auth-tagline">Create your student account</p>

        {/* Google button */}
        <button
          onClick={loginWithGoogle}
          style={{
            width: '100%', display: 'flex', alignItems: 'center',
            justifyContent: 'center', gap: '0.625rem',
            padding: '0.65rem', marginBottom: '1rem',
            border: '1px solid var(--border)', borderRadius: 6,
            background: '#fff', cursor: 'pointer',
            fontSize: '0.875rem', fontWeight: 500,
            fontFamily: 'inherit', color: 'var(--text)',
            transition: 'background 0.15s',
          }}
          onMouseEnter={e => e.currentTarget.style.background = 'var(--bg)'}
          onMouseLeave={e => e.currentTarget.style.background = '#fff'}
        >
          <svg width="18" height="18" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          Sign up with Google
        </button>

        {/* Divider */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
          <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>or register with email</span>
          <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input type="text" className="form-input" placeholder="Your full name"
              value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
          </div>
          <div className="form-group">
            <label className="form-label">College Email</label>
            <input type="email" className="form-input" placeholder="you@college.edu.np"
              value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} required />
          </div>
          <div className="form-group">
            <label className="form-label">Faculty / Department</label>
            <select className="form-select" value={form.faculty_id}
              onChange={e => setForm(f => ({ ...f, faculty_id: e.target.value }))}>
              <option value="">Select your faculty</option>
              {faculties.map(f => <option key={f.id} value={f.id}>{f.name}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input type="password" className="form-input" placeholder="Min. 8 characters"
              value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} minLength={8} required />
          </div>
          <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
            {loading ? 'Creating account…' : 'Create Account'}
          </button>
        </form>

        <p className="auth-footer">
          Already registered? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
