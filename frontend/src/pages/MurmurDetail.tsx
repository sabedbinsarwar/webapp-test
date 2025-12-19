import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api';
import { Murmur } from '../types';

export default function MurmurDetail() {
  const { id } = useParams();
  const [murmur, setMurmur] = useState<Murmur | null>(null);

  useEffect(() => {
    api.get(`/murmurs/${id}`).then(res => setMurmur(res.data));
  }, [id]);

  if (!murmur) return <div>Loading...</div>;

  return (
    <div>
      <h2>Murmur Detail</h2>
      <Link to={`/users/${murmur.userId}`} style={{ fontWeight: 'bold' }}>{murmur.userName}</Link>
      <p>{murmur.text}</p>
      <div>Likes: {murmur.likeCount}</div>
      <small>{new Date(murmur.createdAt).toLocaleString()}</small>
    </div>
  );
}
