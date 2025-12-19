import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api';
import { Murmur, User } from '../types';

export default function UserProfile() {
  const { id } = useParams();
  const [user, setUser] = useState<User | null>(null);
  const [murmurs, setMurmurs] = useState<Murmur[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get(`/users/${id}`),
      api.get(`/users/${id}/murmurs`)
    ]).then(([userRes, murmurRes]) => {
      setUser(userRes.data);
      setMurmurs(murmurRes.data);
    }).finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div>Loading user...</div>;

  return (
    <div>
      <h2>{user?.name}</h2>
      <div>Following: {user?.followCount}</div>
      <div>Followers: {user?.followerCount}</div>

      <h3>Murmurs</h3>
      {murmurs.length === 0 && <p>No murmurs posted.</p>}
      {murmurs.map(m => (
        <div key={m.id} style={{ borderBottom: '1px solid #ccc', padding: 4 }}>
          <Link to={`/murmurs/${m.id}`}>{m.text}</Link>
          <small style={{ marginLeft: 8 }}>{new Date(m.createdAt).toLocaleString()}</small>
        </div>
      ))}
    </div>
  );
}
