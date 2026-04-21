import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { getNotes, getArchivedNotes, deleteNote, archiveNote, unarchiveNote } from '../api';
import { AuthContext } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import LoadingSpinner from '../components/LoadingSpinner';
import NoteCard from '../components/NoteCard';

function NotesPage() {
  const [notes, setNotes] = useState([]);
  const [archivedNotes, setArchivedNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('active');

  const { user, logout } = useContext(AuthContext);
  const { t } = useLanguage();
  const navigate = useNavigate();

  // 🔥 Ambil data aktif + arsip
  const fetchNotes = async () => {
    setLoading(true);
    try {
      const activeNotes = await getNotes();
      const archived = await getArchivedNotes();

      setNotes(activeNotes);
      setArchivedNotes(archived);
    } catch (error) {
      console.error('Error fetching notes:', error);

      if (error.message.includes('token')) {
        logout();
        navigate('/login');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  // 🗑️ Hapus
  const handleDelete = async (id) => {
    if (window.confirm(t.confirmDelete)) {
      try {
        await deleteNote(id);
        fetchNotes();
      } catch (error) {
        console.error(error);
      }
    }
  };

  // 📦 Arsip
  const handleArchive = async (id) => {
    try {
      await archiveNote(id);
      fetchNotes();
    } catch (error) {
      console.error(error);
    }
  };

  // 📂 Unarchive
  const handleUnarchive = async (id) => {
    try {
      await unarchiveNote(id);
      fetchNotes();
    } catch (error) {
      console.error(error);
    }
  };

  const currentNotes = activeTab === 'active' ? notes : archivedNotes;

  return (
    <div className="notes-page">
      
      <div className="notes-header">
        <div>
          <h1>{t.title}</h1>
         <p>{user?.name ? t.hello(user.name) : t.hello}</p>
        </div>

        <div className="header-buttons">
          <button
            onClick={() => navigate('/notes/add')}
            className="btn-primary"
          >
            + {t.addNote}
          </button>

          <button onClick={logout} className="btn-secondary">
            {t.logout}
          </button>
        </div>
      </div>

      {/* TABS */}
      <div className="tabs">
        <button
          className={activeTab === 'active' ? 'tab-active' : 'tab'}
          onClick={() => setActiveTab('active')}
        >
          {t.activeNotes} ({notes.length})
        </button>

        <button
          className={activeTab === 'archived' ? 'tab-active' : 'tab'}
          onClick={() => setActiveTab('archived')}
        >
          {t.archivedNotes} ({archivedNotes.length})
        </button>
      </div>

      {/* CONTENT */}
      {loading ? (
        <LoadingSpinner />
      ) : currentNotes.length === 0 ? (
        <div className="empty-state">
          <p>
            {activeTab === 'active'
              ? t.emptyActive
              : t.emptyArchived}
          </p>
        </div>
      ) : (
        <div className="notes-grid">
          {currentNotes.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              onDelete={handleDelete}
              onArchive={
                activeTab === 'active'
                  ? handleArchive
                  : handleUnarchive
              }
              isArchived={activeTab === 'archived'}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default NotesPage;