const API_BASE_URL = 'https://notes-api.dicoding.dev/v1';

// 🔥 Helper fetch universal (auto token + error handling)
async function fetchJSON(endpoint, options = {}) {
  const token = localStorage.getItem('accessToken');

  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Terjadi kesalahan');
  }

  return data;
}

/* ================= AUTH ================= */

// ✅ Register
export async function register({ name, email, password }) {
  return fetchJSON('/register', {
    method: 'POST',
    body: JSON.stringify({ name, email, password }),
  });
}

// ✅ Login (🔥 simpan token + user)
export async function login({ email, password }) {
  const data = await fetchJSON('/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });

  localStorage.setItem('accessToken', data.data.accessToken);

  // 🔥 penting untuk tampilkan nama user
  localStorage.setItem('user', JSON.stringify(data.data));

  return data;
}

// ✅ Logout
export function logout() {
  localStorage.removeItem('accessToken');
  localStorage.removeItem('user');
}

/* ================= NOTES ================= */

// ✅ Get semua catatan aktif
export async function getNotes() {
  const data = await fetchJSON('/notes');
  return data.data;
}

// ✅ Get catatan arsip
export async function getArchivedNotes() {
  const data = await fetchJSON('/notes/archived');
  return data.data;
}

// ✅ Detail catatan
export async function getNoteDetail(id) {
  const data = await fetchJSON(`/notes/${id}`);
  return data.data;
}

// ✅ Tambah catatan
export async function addNote({ title, body }) {
  const data = await fetchJSON('/notes', {
    method: 'POST',
    body: JSON.stringify({ title, body }),
  });

  return data.data;
}

// ✅ Hapus catatan
export async function deleteNote(id) {
  return fetchJSON(`/notes/${id}`, {
    method: 'DELETE',
  });
}

// ✅ Arsipkan catatan
export async function archiveNote(id) {
  return fetchJSON(`/notes/${id}/archive`, {
    method: 'POST',
  });
}

// ✅ Batal arsip
export async function unarchiveNote(id) {
  return fetchJSON(`/notes/${id}/unarchive`, {
    method: 'POST',
  });
}