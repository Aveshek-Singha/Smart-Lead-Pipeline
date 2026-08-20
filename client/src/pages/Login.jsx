import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { login, resendConfirmation } from '../store/authSlice.js';

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const status = useSelector((state) => state.auth.status);
  const [form, setForm] = useState({ email: 'admin@example.com', password: 'Password123!' });

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      await dispatch(login(form)).unwrap();
      toast.success('Logged in successfully.');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.message);
    }
  }

  async function handleResend() {
    try {
      const result = await dispatch(resendConfirmation(form.email)).unwrap();
      toast.info(result.message);
      if (result.confirmationUrl) console.info('Confirmation URL:', result.confirmationUrl);
    } catch (error) {
      toast.error(error.message);
    }
  }

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>Smart Lead Pipeline</h1>
        <p className="muted">Demo admin: admin@example.com / Password123!</p>
        <label>Email<input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
        <label>Password<input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></label>
        <button disabled={status === 'loading'}>{status === 'loading' ? 'Logging in...' : 'Login'}</button>
        <button type="button" className="ghost-button" onClick={handleResend}>Resend confirmation</button>
        <p className="muted">Need an account? <Link to="/register">Register as sales</Link></p>
      </form>
    </div>
  );
}
