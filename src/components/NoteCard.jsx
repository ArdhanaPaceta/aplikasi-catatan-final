import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

function NoteCard({ note, onDelete, onArchive, isArchived }) {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const handleCardClick = () => {
    navigate(`/notes/${note.id}`);
  };

  const handleDeleteClick = (e) => {
    e.stopPropagation();
    onDelete(note.id);
  };

  const handleArchiveClick = (e) => {
    e.stopPropagation();
    onArchive(note.id);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  return (
    <div className="note-card" onClick={handleCardClick}>
      <div className="note-card-header">
        <h3>{note.title || 'Tanpa Judul'}</h3>
        <span className="note-date">{formatDate(note.createdAt)}</span>
      </div>
      <p className="note-body-preview">
        {note.body?.substring(0, 100)}
        {note.body?.length > 100 ? '...' : ''}
      </p>
      <div className="note-card-actions">
        <button onClick={handleArchiveClick} className="btn-archive">
          {isArchived ? '📂 ' + t.unarchive : '📦 ' + t.archive}
        </button>
        <button onClick={handleDeleteClick} className="btn-delete">
          🗑️ {t.delete}
        </button>
      </div>
    </div>
  );
}

export default NoteCard;