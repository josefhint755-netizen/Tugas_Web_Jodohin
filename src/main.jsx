import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const API = 'http://localhost:3000';
function App() {
  const [token, setToken] = useState(localStorage.getItem('jodohinToken') || '');
  const [mode, setMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [profiles, setProfiles] = useState([]);
  const [form, setForm] = useState({ nama: '', usia: 18, lokasi: '', hobi: '', bio: '' });
  const [editing, setEditing] = useState(null);
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  async function api(path, options = {}) {
    const response = await fetch(`${API}${path}`, {
      ...options,
      headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}), ...options.headers },
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(Array.isArray(data.message) ? data.message.join(', ') : data.message || 'Permintaan gagal');
    return data;
  }
  async function loadProfiles() {
    try { setProfiles(await api('/profil')); }
    catch (error) { if (/Token/.test(error.message)) logout(); else setMessage(error.message); }
  }
  useEffect(() => { if (token) loadProfiles(); }, [token]);
  function logout() { localStorage.removeItem('jodohinToken'); setToken(''); setProfiles([]); }
  async function submitAuth(event) {
    event.preventDefault(); setBusy(true); setMessage('');
    try {
      const result = await api(`/auth/${mode}`, { method: 'POST', body: JSON.stringify({ email, password }) });
      if (mode === 'register') { setMode('login'); setMessage('Akun berhasil dibuat. Silakan masuk.'); }
      else { localStorage.setItem('jodohinToken', result.accessToken); setToken(result.accessToken); }
    } catch (error) { setMessage(error.message); } finally { setBusy(false); }
  }
  async function saveProfile(event) {
    event.preventDefault(); setMessage('');
    try {
      await api(editing ? `/profil/${editing}` : '/profil', { method: editing ? 'PATCH' : 'POST', body: JSON.stringify({ ...form, usia: Number(form.usia) }) });
      setForm({ nama: '', usia: 18, lokasi: '', hobi: '', bio: '' }); setEditing(null); await loadProfiles(); setMessage('Profil tersimpan.');
    } catch (error) { setMessage(error.message); }
  }
  function editProfile(profile) { setEditing(profile.id); setForm({ nama: profile.nama, usia: profile.usia, lokasi: profile.lokasi, hobi: profile.hobi, bio: profile.bio }); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  async function deleteProfile(id) {
    if (!window.confirm('Hapus profil ini?')) return;
    try { await api(`/profil/${id}`, { method: 'DELETE' }); await loadProfiles(); setMessage('Profil dihapus.'); }
    catch (error) { setMessage(error.message); }
  }

  if (!token) return <main className="auth-page"><div className="auth-card"><a className="brand" href="#">jodohin<span>✳</span></a><div className="eyebrow">RUANG KONEKSI YANG LEBIH BERMAKNA</div><h1>{mode === 'login' ? 'Temukan cerita baru.' : 'Mulai ceritamu.'}</h1><p className="muted">{mode === 'login' ? 'Masuk untuk mengelola profil dan membuka peluang bertemu.' : 'Buat akun untuk bergabung dan berkenalan dengan orang baru.'}</p>
    {message && <div className="notice">{message}</div>}<form onSubmit={submitAuth} className="stack"><label>Email<input type="email" required maxLength="254" autoComplete="email" placeholder="kamu@email.com" value={email} onChange={e => setEmail(e.target.value)} /></label><label>Password<input type="password" required minLength="8" maxLength="72" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} placeholder="Minimal 8 karakter" value={password} onChange={e => setPassword(e.target.value)} /></label><button className="primary" disabled={busy}>{busy ? 'Memproses…' : mode === 'login' ? 'Masuk ke akun →' : 'Buat akun →'}</button></form><p className="switch">{mode === 'login' ? 'Belum bergabung?' : 'Sudah punya akun?'} <button onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setMessage(''); }}>{mode === 'login' ? 'Daftar' : 'Masuk'}</button></p><div className="privacy">🔒 Password disimpan dengan aman. Profil hanya terlihat oleh akunmu.</div></div><div className="auth-aside"><div className="sun">✳</div><p>Kenalan yang baik dimulai dengan menjadi diri sendiri.</p><small>JODOHIN · TEMUKAN KECocokanMU</small></div></main>;

  return <main className="dashboard"><header className="topbar"><a className="brand" href="#">jodohin<span>✳</span></a><div className="account"><span>{email || 'Akun kamu'}</span><button onClick={logout}>Keluar</button></div></header><section className="welcome"><div><div className="eyebrow">SENANG MELIHATMU DI SINI</div><h1>Ruang untuk jadi <em>dirimu.</em></h1><p>Buat profil yang menceritakan siapa kamu dan apa yang kamu sukai.</p></div><div className="welcome-mark">✳</div></section>
    {message && <div className="notice dashboard-notice">{message}</div>}<div className="columns"><section className="panel form-panel"><div className="panel-title"><div><div className="eyebrow">CERITAKAN TENTANGMU</div><h2>{editing ? 'Perbarui profil' : 'Buat profil'}</h2></div><span className="step">01 / PROFIL</span></div><form onSubmit={saveProfile} className="stack"><label>Nama<input required minLength="3" maxLength="50" placeholder="Nama panggilanmu" value={form.nama} onChange={e => setForm({ ...form, nama: e.target.value })} /></label><div className="form-row"><label>Usia<input type="number" required min="18" max="100" value={form.usia} onChange={e => setForm({ ...form, usia: e.target.value })} /></label><label>Kota<input required minLength="2" placeholder="Jakarta" value={form.lokasi} onChange={e => setForm({ ...form, lokasi: e.target.value })} /></label></div><label>Hal yang kamu suka<input required minLength="2" placeholder="Kopi, buku, jalan pagi…" value={form.hobi} onChange={e => setForm({ ...form, hobi: e.target.value })} /></label><label>Ceritamu<textarea required minLength="10" maxLength="300" rows="4" placeholder="Hal kecil apa yang membuat harimu menyenangkan?" value={form.bio} onChange={e => setForm({ ...form, bio: e.target.value })} /></label><div className="form-actions"><button className="primary">{editing ? 'Simpan perubahan →' : 'Simpan profil →'}</button>{editing && <button type="button" className="secondary" onClick={() => { setEditing(null); setForm({ nama: '', usia: 18, lokasi: '', hobi: '', bio: '' }); }}>Batal</button>}</div></form></section>
    <section className="profiles"><div className="list-heading"><div><div className="eyebrow">KUMPULAN CERITAMU</div><h2>Profil tersimpan <span>{profiles.length}</span></h2></div><span className="step">TERBARU</span></div>{profiles.length === 0 ? <div className="empty"><div>✳</div><h3>Cerita pertamamu dimulai di sini.</h3><p>Tambahkan profil lewat formulir. Data ini hanya dapat dilihat oleh akunmu.</p></div> : <div className="cards">{profiles.map((profile, i) => <article className="profile-card" key={profile.id}><div className={`avatar avatar-${i % 4}`}>{profile.nama.slice(0, 1).toUpperCase()}</div><div className="profile-info"><div className="profile-name">{profile.nama}<span>{profile.usia}</span></div><div className="profile-meta">⌖ {profile.lokasi} <span>·</span> ♡ {profile.hobi}</div><p>{profile.bio}</p><div className="card-actions"><button onClick={() => editProfile(profile)}>Edit profil</button><button className="delete" onClick={() => deleteProfile(profile.id)}>Hapus</button></div></div></article>)}</div>}</section></div><footer>JODOHIN <span>✳</span> · TEMUKAN KONEKSI YANG COCOK</footer></main>;
}
createRoot(document.getElementById('root')).render(<App />);
