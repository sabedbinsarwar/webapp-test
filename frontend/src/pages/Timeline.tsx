import { useEffect, useState } from 'react';
import api from '../api';
import { Murmur } from '../types';
import { Link } from 'react-router-dom';

export default function Timeline() {
  const [murmurs, setMurmurs] = useState<Murmur[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [newMurmur, setNewMurmur] = useState('');
  const [posting, setPosting] = useState(false);

  useEffect(() => {
    setLoading(true);
    api.get(`/murmurs?page=${page}`)
      .then(res => setMurmurs(res.data))
      .finally(() => setLoading(false));
  }, [page]);

  const like = async (id: number) => {
    await api.post(`/murmurs/${id}/like`);
    setMurmurs(prev => prev.map(m => m.id === id ? { ...m, likeCount: m.likeCount + 1 } : m));
  };

const postMurmur = async () => {
  if (!newMurmur.trim()) return;

  setPosting(true);
  try {
    // ✅ CORRECT BACKEND ENDPOINT
    const res = await api.post('/murmurs/me', {
      text: newMurmur,
    });

    setMurmurs(prev => [res.data, ...prev]);
    setNewMurmur('');
  } catch (err) {
    console.error(err);
    alert('Failed to post murmur.');
  } finally {
    setPosting(false);
  }
};


  return (
    <div>
      <h2>Timeline</h2>

   
      <div style={{ marginBottom: 16 }}>
        <textarea
          value={newMurmur}
          onChange={(e) => setNewMurmur(e.target.value)}
          placeholder="What's on your mind?"
          rows={3}
          style={{ width: '100%', padding: 8 }}
        />
        <button onClick={postMurmur} disabled={posting || !newMurmur.trim()} style={{ marginTop: 8 }}>
          {posting ? 'Posting...' : 'Post'}
        </button>
      </div>

      {loading && <p>Loading murmurs...</p>}
      {murmurs.length === 0 && !loading && <p>No murmurs available.</p>}

      {murmurs.map(m => (
        <div key={m.id} style={{ borderBottom: '1px solid #ccc', padding: 8, marginBottom: 8 }}>
          <Link to={`/users/${m.userId}`} style={{ fontWeight: 'bold', marginRight: 8 }}>
            {m.userName}
          </Link>
          <Link to={`/murmurs/${m.id}`}>{m.text}</Link>
          <div>
            <span>Likes: {m.likeCount}</span>
            <button onClick={() => like(m.id)} style={{ marginLeft: 8 }}>LIKE</button>
          </div>
          <small>{new Date(m.createdAt).toLocaleString()}</small>
        </div>
      ))}

      {/* Pagination */}
      <div style={{ marginTop: 8 }}>
        <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>Prev</button>
        <button onClick={() => setPage(p => p + 1)} style={{ marginLeft: 8 }}>Next</button>
      </div>
    </div>
  );
}
