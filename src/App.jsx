import React, { useState, useEffect, useCallback } from 'react';
import List from './components/List';
import Details from './components/Details';
import { fetchUsers } from './utils/api';
import './App.css';

function App() {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadUsers = async () => {
      try {
        setLoading(true);
        const data = await fetchUsers();
        setUsers(data);
        setError(null);
      } catch (err) {
        setError('Не удалось загрузить список пользователей');
        console.error('Error loading users:', err);
      } finally {
        setLoading(false);
      }
    };

    loadUsers();
  }, []);

  const handleSelectUser = useCallback((user) => {
    setSelectedUser(user);
  }, []);

  return (
    <div className="app">
      <div className="container">
        <div className="left-column">
          <List 
            users={users} 
            selectedUser={selectedUser}
            onSelectUser={handleSelectUser}
            loading={loading}
            error={error}
          />
        </div>
        <div className="right-column">
          <Details user={selectedUser} />
        </div>
      </div>
    </div>
  );
}

export default App;