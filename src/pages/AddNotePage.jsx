import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addNote } from '../api';
import { useLanguage } from '../contexts/LanguageContext';
import useInput from '../hooks/useInput';

function AddNotePage() {
  const [title, onTitleChange] = useInput('');
  const [body, onBodyChange] = useInput('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { t } = useLanguage();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await addNote({ title, body });
      navigate('/notes');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-note-page">
      <div className="add-note-container">
        <div className="add-note-header">
          <button onClick={() => navigate('/notes')} className="btn-back">
            ← Kembali
          </button>
          <h1>{t.addNote}</h1>
        </div>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="add-note-form">
          <div className="form-group">
            <label htmlFor="title">Judul</label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={onTitleChange}
              placeholder="Masukkan judul catatan..."
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="body">Isi Catatan</label>
            <textarea
              id="body"
              value={body}
              onChange={onBodyChange}
              placeholder="Tulis catatan Anda di sini..."
              rows={10}
              required
            />
          </div>

          <div className="form-actions">
            <button type="button" onClick={() => navigate('/notes')} className="btn-secondary">
              Batal
            </button>
            <button type="submit" disabled={loading} className="btn-primary">
              {loading ? t.loading : 'Simpan Catatan'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddNotePage;