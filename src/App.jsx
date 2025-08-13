import { useEffect, useState, useCallback } from 'react';
import Spinner from './component/Spinner';
import SearchInput from './component/SearchInput';
import UserList from './component/UserList';

const API_URL = 'http://localhost:3000/users';

export default function App() {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
      const data = await response.json();
      setUsers(data.data);
      setFilteredUsers(data.data);
    } catch (err) {
      setError('Error fetching data' , err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const handleSearch = (term) => {
    setSearchTerm(term);
    if (!term) {
      setFilteredUsers(users);
      return;
    }
    const filtered = users.filter(user =>
      user.name.toLowerCase().includes(term.toLowerCase()) ||
      user.username.toLowerCase().includes(term.toLowerCase()) ||
      user.email.toLowerCase().includes(term.toLowerCase())
    );
    setFilteredUsers(filtered);
  };

  if (loading) return <Spinner />;
  if (error) return <div style={{ color: 'white', backgroundColor: 'red' ,padding: '10px', borderRadius: '5px', textAlign: 'center' }}>{error}</div>;

  return (
    <div style={{ maxWidth: 800, margin: 'auto', padding: 20, fontFamily: 'Arial, sans-serif', textAlign: 'center', justifyContent: 'center', alignItems: 'center', display: 'block', flexDirection: 'column' }}>
      <SearchInput value={searchTerm} onChange={handleSearch} />
      <UserList users={filteredUsers} />
    </div>
  );
}