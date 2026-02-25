import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import {
  createWeatherRequest,
  getWeatherRequests,
  deleteWeatherRequest,
  updateWeatherRequest,
} from './api/weather';
import SearchBar from './components/SearchBar';
import CurrentWeather from './components/CurrentWeather';
import AirConditions from './components/AirConditions';
import WeatherList from './components/WeatherList';
import WeeklyForecast from './components/WeeklyForecast';
import WeatherDetails from './components/WeatherDetails';
import Modal from './components/Modal';
import RequestsHistory from './components/RequestsHistory';

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px;
  background: linear-gradient(135deg, #020617 0%, #1e3a8a 50%, #020617 100%);
  min-height: 100vh;
  font-family: Arial, Helvetica, sans-serif;
  color: white;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 16px;
`;

const AuthorName = styled.p`
  margin: 0;
  font-size: 0.9rem;
  font-weight: 600;
  letter-spacing: 0.04em;
`;

const AuthorTagline = styled.p`
  margin: 4px 0 0;
  font-size: 0.85rem;
  opacity: 0.85;
`;

const Title = styled.h1`
  margin-bottom: 20px;
`;

const WeatherApp = () => {
  const [weatherData, setWeatherData] = useState([]);
  const [currentWeather, setCurrentWeather] = useState(null);
  const [selectedWeather, setSelectedWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [requests, setRequests] = useState([]);

  const loadRequests = async () => {
    try {
      const data = await getWeatherRequests();
      setRequests(data || []);
    } catch (err) {
      // Do not block main flow if history fails, but log in console
      // eslint-disable-next-line no-console
      console.error('Failed to load saved requests', err);
    }
  };

  useEffect(() => {
    loadRequests();
  }, []);

  const handleSearch = async ({ location, startDate, endDate }) => {
    setLoading(true);
    setError('');
    try {
      const data = await createWeatherRequest({ location, startDate, endDate });
      setWeatherData(data.forecastEntries || []);
      setCurrentWeather(data.currentWeather || null);
      setSelectedWeather(null);
      loadRequests();
    } catch (error) {
      setError(error?.response?.data?.message || 'Failed to fetch weather data');
    }
    setLoading(false);
  };

  const handleCardClick = (weather) => {
    setSelectedWeather(weather);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const handleLoadFromRequest = (request) => {
    setCurrentWeather(request.currentWeather || null);
    setWeatherData(request.forecastEntries || []);
    setSelectedWeather(null);
    setError('');
  };

  const handleDeleteRequest = async (id) => {
    try {
      await deleteWeatherRequest(id);
      loadRequests();
    } catch (err) {
      setError('Failed to delete saved request');
    }
  };

  const handleUpdateRequest = async (id, { location, startDate, endDate }) => {
    try {
      const data = await updateWeatherRequest(id, { location, startDate, endDate });
      setCurrentWeather(data.currentWeather || null);
      setWeatherData(data.forecastEntries || []);
      setSelectedWeather(null);
      setError('');
      loadRequests();
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to update saved request');
    }
  };

  return (
    <Container>
      <Header>
        <AuthorName>Built by Dhruv Mangukiya</AuthorName>
        <AuthorTagline>
          Senior Full-Stack Engineer | React • Node.js • MongoDB • Modern Web Expert | Upwork Top-Rated Freelancer
        </AuthorTagline>
      </Header>
      <Title>Weather App</Title>
      <SearchBar onSearch={handleSearch} />
      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}
      {!loading && !error && (
        <>
          {currentWeather && <CurrentWeather weather={currentWeather} />}
          {currentWeather && <AirConditions weather={currentWeather} />}
          <WeatherList weatherData={weatherData.slice(0, 5)} onCardClick={handleCardClick} />
          {currentWeather && <WeeklyForecast weatherData={weatherData} />}
          <Modal isOpen={isModalOpen} onClose={closeModal}>
            {selectedWeather && <WeatherDetails weather={selectedWeather} />}
          </Modal>
          <RequestsHistory
            requests={requests}
            onLoadRequest={handleLoadFromRequest}
            onDeleteRequest={handleDeleteRequest}
            onUpdateRequest={handleUpdateRequest}
          />
        </>
      )}
    </Container>
  );
};

export default WeatherApp;
