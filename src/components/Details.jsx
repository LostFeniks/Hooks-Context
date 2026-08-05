import React, { useState, useEffect } from 'react';
import { fetchUserDetails } from '../utils/api';
import './Details.css';

function Details({ user }) {
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [lastFetchedId, setLastFetchedId] = useState(null);

  useEffect(() => {
    if (!user) {
      setDetails(null);
      setError(null);
      setLoading(false);
      return;
    }

    // Проверяем, не загружали ли мы уже этого пользователя
    if (lastFetchedId === user.id) {
      return;
    }

    const loadDetails = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchUserDetails(user.id);
        setDetails(data);
        setLastFetchedId(user.id);
      } catch (err) {
        setError('Не удалось загрузить данные пользователя');
        console.error('Error loading user details:', err);
        setDetails(null);
      } finally {
        setLoading(false);
      }
    };

    loadDetails();
  }, [user, lastFetchedId]);

  if (!user) {
    return (
      <div className="details-container">
        <div className="empty-state">
          <p>Выберите пользователя</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="details-container">
        <div className="loading">Загрузка данных...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="details-container">
        <div className="error">{error}</div>
      </div>
    );
  }

  if (!details) {
    return (
      <div className="details-container">
        <div className="empty-state">
          <p>Данные не найдены</p>
        </div>
      </div>
    );
  }

  return (
    <div className="details-container">
      <h2 className="details-name">{details.name}</h2>
      <div className="details-info">
        <p><strong>ID:</strong> {details.id}</p>
        <p><strong>Имя:</strong> {details.name}</p>
        {details.email && <p><strong>Email:</strong> {details.email}</p>}
        {details.phone && <p><strong>Телефон:</strong> {details.phone}</p>}
        {details.website && <p><strong>Веб-сайт:</strong> {details.website}</p>}
        {details.company && (
          <div className="details-section">
            <h3>Компания</h3>
            <p><strong>Название:</strong> {details.company.name}</p>
            {details.company.catchPhrase && (
              <p><strong>Слоган:</strong> {details.company.catchPhrase}</p>
            )}
          </div>
        )}
        {details.address && (
          <div className="details-section">
            <h3>Адрес</h3>
            <p>
              {details.address.street}, {details.address.suite}, {details.address.city}, {details.address.zipcode}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Details;