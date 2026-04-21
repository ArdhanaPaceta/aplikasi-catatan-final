import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import useInput from '../hooks/useInput';
import { register } from '../api';
import { useLanguage } from '../contexts/LanguageContext';

function RegisterPage() {
  const [name, onNameChange] = useInput('');
  const [email, onEmailChange] = useInput('');
  const [password, onPasswordChange] = useInput('');
  const [confirmPassword, onConfirmPasswordChange] = useInput('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { t } = useLanguage();
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (password !== confirmPassword) {
      setError('Password tidak cocok');
      return;
    }
    
    setLoading(true);
    
    try {
      await register({ name, email, password });
      navigate('/login');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className="auth-page">
      <div className="auth-container">
        <h1>{t.register}</h1>
        {error && <div className="error-message">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>{t.name}</label>
            <input
              type="text"
              value={name}
              onChange={onNameChange}
              required
            />
          </div>
          <div className="form-group">
            <label>{t.email}</label>
            <input
              type="email"
              value={email}
              onChange={onEmailChange}
              required
            />
          </div>
          <div className="form-group">
            <label>{t.password}</label>
            <input
              type="password"
              value={password}
              onChange={onPasswordChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Confirm {t.password}</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={onConfirmPasswordChange}
              required
            />
          </div>
          <button type="submit" disabled={loading}>
            {loading ? t.loading : t.register}
          </button>
        </form>
        <p>
          {t.haveAccount} <Link to="/login">{t.login}</Link>
        </p>
      </div>
    </div>
  );
}

export default RegisterPage;