import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getNoteDetail, deleteNote, archiveNote, unarchiveNote } from '../api';
import { useLanguage } from '../contexts/LanguageContext';
import LoadingSpinner from '../components/LoadingSpinner';

function NoteDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { t } = useLanguage();

  useEffect(() => {
    fetchNoteDetail();
  }, [id]);

  const fetchNoteDetail = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getNoteDetail(id);
      setNote(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm(t.confirmDelete)) {
      try {
        await deleteNote(id);
        navigate('/notes');
      } catch (err) {
        setError(err.message);
      }
    }
  };

  const handleArchiveToggle = async () => {
    try {
      if (note.archived) {
        await unarchiveNote(id);
      } else {
        await archiveNote(id);
      }
      await fetchNoteDetail();
    } catch (err) {
      setError(err.message);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(
      t.locale || 'id-ID', // 🔥 biar ikut bahasa
      {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }
    );
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <div className="error-message">{error}</div>;
  if (!note) return <div className="error-message">{t.notFound}</div>;

  return (
    <div className="note-detail-page">
      <div className="note-detail-container">

        {/* HEADER */}
        <div className="note-detail-header">
          <button
            onClick={() => navigate('/notes')}
            className="btn-back"
          >
            ← {t.back}
          </button>

          <div className="note-detail-actions">
            <button
              onClick={handleArchiveToggle}
              className="btn-archive"
            >
              {note.archived
                ? `📂 ${t.unarchive}`
                : `📦 ${t.archive}`}
            </button>

            <button onClick={handleDelete} className="btn-delete">
              🗑️ {t.delete}
            </button>
          </div>
        </div>

        {/* TITLE */}
        <h1 className="note-detail-title">
          {note.title || t.noTitle}
        </h1>

        {/* META */}
        <div className="note-detail-meta">
          <span>
            {t.createdAt}: {formatDate(note.createdAt)}
          </span>

          {note.updatedAt !== note.createdAt && (
            <span>
              {t.updatedAt}: {formatDate(note.updatedAt)}
            </span>
          )}
        </div>

        {/* BODY */}
        <div className="note-detail-body">
          {note.body?.split('\n').map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

      </div>
    </div>
  );
}

export default NoteDetailPage;