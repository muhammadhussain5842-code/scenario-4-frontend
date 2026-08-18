import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';

export default function Dashboard() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();


  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    fetchNotes();
  }, [navigate]);

  const fetchNotes = async () => {
    try {
      const response = await API.get('/notes');
      setNotes(response.data);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching notes:', err);
      // Agar token expire ho jaye toh automatic logout karwa dein
      if (err.response?.status === 401) {
        handleLogout();
      }
      setLoading(false);
    }
  };

  const handleCreateNote = async (e) => {
    e.preventDefault();
    if (!title || !content) return;

    try {
      const response = await API.post('/notes', { title, content });
      // UI state ko bina page reload kiye update karna
      setNotes([response.data, ...notes]);
      setTitle('');
      setContent('');
    } catch (err) {
      console.error('Error creating note:', err);
    }
  };

  const handleDeleteNote = async (id) => {
    try {
      await API.delete(`/notes/${id}`);
      // Filter out deleted note from state
      setNotes(notes.filter(note => note._id !== id));
    } catch (err) {
      console.error('Error deleting note:', err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  if (loading) return <div style={{ textAlign: 'center', marginTop: '50px' }}>Loading Notes...</div>;

  return (
    <div style={{ maxWidth: '800px', margin: '30px auto', padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>My Dashboard</h2>
        <button onClick={handleLogout} style={{ padding: '8px 15px', backgroundColor: '#dc3545', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Logout</button>
      </div>

      {/* Note Form */}
      <form onSubmit={handleCreateNote} style={{ background: '#f8f9fa', padding: '15px', borderRadius: '8px', marginBottom: '30px', border: '1px solid #ddd' }}>
        <h3>Add New Note</h3>
        <div style={{ marginBottom: '10px' }}>
          <input type="text" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }} />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <textarea placeholder="Content..." value={content} onChange={(e) => setContent(e.target.value)} rows="4" style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}></textarea>
        </div>
        <button type="submit" style={{ padding: '10px 20px', backgroundColor: '#007bff', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Add Note</button>
      </form>

      {/* Notes List */}
      <h3>My Notes</h3>
      {notes.length === 0 ? (
        <p>No notes found. Create your first note above!</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
          {notes.map((note) => (
            <div key={note._id} style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '6px', backgroundColor: '#fff', position: 'relative' }}>
              <h4>{note.title}</h4>
              <p>{note.content}</p>
              <button onClick={() => handleDeleteNote(note._id)} style={{ position: 'absolute', bottom: '15px', right: '15px', backgroundColor: 'transparent', color: '#dc3545', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>Delete</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
