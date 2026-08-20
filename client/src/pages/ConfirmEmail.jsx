import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { confirmEmail } from '../store/authSlice.js';

export default function ConfirmEmail() {
  const dispatch = useDispatch();
  const [params] = useSearchParams();
  const [message, setMessage] = useState('Confirming email...');

  useEffect(() => {
    const token = params.get('token');
    if (!token) {
      setMessage('Confirmation token is missing.');
      return;
    }
    dispatch(confirmEmail(token))
      .unwrap()
      .then((result) => setMessage(result.message))
      .catch((error) => setMessage(error.message));
  }, [dispatch, params]);

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Email confirmation</h1>
        <p>{message}</p>
        <Link to="/login">Go to login</Link>
      </div>
    </div>
  );
}
