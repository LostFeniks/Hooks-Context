import React from 'react';
import './List.css';

function List({ users, selectedUser, onSelectUser, loading, error }) {
  if (loading) {
    return (
      <div className="list-container">
        <div className="loading">Загрузка списка...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="list-container">
        <div className="error">{error}</div>
      </div>
    );
  }

  return (
    <div className="list-container">
      <h2 className="list-title">Пользователи</h2>
      <ul className="user-list">
        {users.map((user) => (
          <li
            key={user.id}
            className={`user-item ${selectedUser?.id === user.id ? 'active' : ''}`}
            onClick={() => onSelectUser(user)}
          >
            {user.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default List;