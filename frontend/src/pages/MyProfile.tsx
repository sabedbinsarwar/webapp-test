import { useEffect, useState } from 'react';
import api from '../api';
import { Murmur, User } from '../types';
import { Link } from 'react-router-dom';

export default function MyProfile() {
  const [user, setUser] = useState<User | null>(null);
  const [murmurs, setMurmurs] = useState<Murmur[]>([]);
  const [loading, setLoading] = useState(true);

  const [newMurmur, setNewMurmur] = useState('');
  const [posting, setPosting] = useState(false);

  useEffect(() => {
    Promise.all([api.get('/me'), api.get('/me/murmurs')])
      .then(([userRes, murmurRes]) => {
        setUser(userRes.data);
        setMurmurs(murmurRes.data);
      })
      .finally(() => setLoading(false));
  }, []);

  const del = async (id: number) => {
    await api.delete(`/me/murmurs/${id}`);
    setMurmurs(prev => prev.filter(m => m.id !== id));
  };

  const postMurmur = async () => {
    if (!newMurmur.trim()) return;

    setPosting(true);
    try {
      const res = await api.post('/me/murmurs', { text: newMurmur });
      setMurmurs(prev => [res.data, ...prev]);
      setNewMurmur('');
    } catch (err) {
      console.error(err);
      alert('Failed to post murmur.');
    } finally {
      setPosting(false);
    }
  };

  if (loading) return <div>Loading profile...</div>;

  return (
    <div>
      <h2>My Profile</h2>
      <div>Name: {user?.name}</div>
      <div>Following: {user?.followCount}</div>
      <div>Followers: {user?.followerCount}</div>

      <h3>Post New Murmur</h3>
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

      <h3>My Murmurs</h3>
      {murmurs.map(m => (
        <div key={m.id} style={{ borderBottom: '1px solid #ccc', padding: 4 }}>
          <Link to={`/murmurs/${m.id}`}>{m.text}</Link>
          <button onClick={() => del(m.id)} style={{ marginLeft: 8 }}>Delete</button>
          <small style={{ marginLeft: 8 }}>{new Date(m.createdAt).toLocaleString()}</small>
        </div>
      ))}
    </div>
  );
}
