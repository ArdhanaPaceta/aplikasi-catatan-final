import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import useInput from '../hooks/useInput';
import { login } from '../api';
import { AuthContext } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';

function LoginPage() {
  const [email, onEmailChange] = useInput('');
  const [password, onPasswordChange] = useInput('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { setUser } = useContext(AuthContext);
  const { t } = useLanguage();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const result = await login({ email, password });

      // 🔥 Ambil user langsung dari API
      const userData = {
        name: result.data.name,
        email: result.data.email,
      };

      // 🔥 Simpan ke context (localStorage sudah di-handle di api)
      setUser(userData);

      navigate('/notes');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <h1>{t.login}</h1>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">{t.email}</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={onEmailChange}
              placeholder={t.email}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">{t.password}</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={onPasswordChange}
              placeholder={t.password}
              required
            />
          </div>

          <button type="submit" 
          disabled={loading} 
          className="btn-login">
          {loading ? t.loading : t.login}
          </button>
          
        </form>

        <p>
          {t.noAccount}{' '}
          <Link to="/register">{t.register}</Link>
        </p>
      </div>
    </div>
  );
}

export default LoginPage;