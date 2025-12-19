import { Routes, Route, Link } from 'react-router-dom';
import Timeline from './pages/Timeline';
import MurmurDetail from './pages/MurmurDetail';
import MyProfile from './pages/MyProfile';
import UserProfile from './pages/UserProfile';

export default function App() {
  return (
    <div style={{ padding: 16, maxWidth: 600, margin: '0 auto', fontFamily: 'Arial, sans-serif' }}>
      <h1>Murmur App</h1>
      <nav style={{ marginBottom: 16 }}>
        <Link to="/">Timeline</Link> | <Link to="/me">My Profile</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Timeline />} />
        <Route path="/murmurs/:id" element={<MurmurDetail />} />
        <Route path="/me" element={<MyProfile />} />
        <Route path="/users/:id" element={<UserProfile />} />
      </Routes>
    </div>
  );
}
