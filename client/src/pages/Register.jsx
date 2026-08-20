import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { register } from '../store/authSlice.js';

export default function Register() {
  const dispatch = useDispatch();
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    try {
      const result = await dispatch(register(form)).unwrap();
      toast.success(result.message);
      if (result.confirmationUrl) console.info('Confirmation URL:', result.confirmationUrl);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>Create sales account</h1>
        <label>Name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
        <label>Email<input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
        <label>Password<input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></label>
        <button disabled={saving}>{saving ? 'Creating...' : 'Register'}</button>
        <p className="muted">Already confirmed? <Link to="/login">Login</Link></p>
      </form>
    </div>
  );
}
