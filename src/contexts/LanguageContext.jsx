import React, { createContext, useContext } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';

const LanguageContext = createContext();

const translations = {
  en: {
    title: 'Notes App',
    login: 'Login',
    register: 'Register',
    logout: 'Logout',
    noAccount: "Don't have an account?",


    email: 'Email',
    password: 'Password',
    name: 'Name',

    addNote: 'Add Note',
    save: 'Save Note',
    cancel: 'Cancel',
    back: 'Back',

    dark: 'Dark',
    light: 'Light',

    delete: 'Delete',
    archive: 'Archive',
    unarchive: 'Unarchive',

    loading: 'Loading...',
    confirmDelete: 'Are you sure you want to delete this note?',

    activeNotes: 'Active Notes',
    archivedNotes: 'Archived Notes',

    emptyActive: 'No notes yet',
    emptyArchived: 'No archived notes',

    titleLabel: 'Title',
    bodyLabel: 'Content',

    titlePlaceholder: 'Enter note title...',
    bodyPlaceholder: 'Write your note here...',

    notFound: 'Note not found',
    noTitle: 'Untitled',

    createdAt: 'Created',
    updatedAt: 'Updated',

    hello: 'Hello',

    locale: 'en-US',
  },

  id: {
    title: 'Aplikasi Catatan',
    login: 'Masuk',
    register: 'Daftar',
    logout: 'Keluar',
    noAccount: 'Belum punya akun?',

    email: 'Email',
    password: 'Kata Sandi',
    name: 'Nama',

    addNote: 'Tambah Catatan',
    save: 'Simpan Catatan',
    cancel: 'Batal',
    back: 'Kembali',

    dark: 'Gelap',
    light: 'Terang',


    delete: 'Hapus',
    archive: 'Arsipkan',
    unarchive: 'Batal Arsip',

    loading: 'Memuat...',
    confirmDelete: 'Apakah yakin ingin menghapus?',

    activeNotes: 'Catatan Aktif',
    archivedNotes: 'Catatan Arsip',

    emptyActive: 'Belum ada catatan',
    emptyArchived: 'Tidak ada catatan arsip',

    titleLabel: 'Judul',
    bodyLabel: 'Isi Catatan',

    titlePlaceholder: 'Masukkan judul...',
    bodyPlaceholder: 'Tulis catatan...',

    notFound: 'Catatan tidak ditemukan',
    noTitle: 'Tanpa Judul',

    createdAt: 'Dibuat',
    updatedAt: 'Diperbarui',

    hello: 'Halo',

    locale: 'id-ID',
  },
};

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useLocalStorage('language', 'id');
  
  const toggleLanguage = () => {
    setLanguage(prev => prev === 'id' ? 'en' : 'id');
  };
  
  const t = translations[language];
  
  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}