import axios from 'axios';

export const BACKEND_BASE_URL = 'http://localhost:4000/api';

export const createWeatherRequest = async ({ location, startDate, endDate }) => {
  const response = await axios.post(`${BACKEND_BASE_URL}/weather-requests`, {
    location,
    startDate,
    endDate,
  });

  return response.data; // { request, currentWeather, forecastEntries }
};

export const getWeatherRequests = async () => {
  const response = await axios.get(`${BACKEND_BASE_URL}/weather-requests`);
  return response.data;
};

export const deleteWeatherRequest = async (id) => {
  await axios.delete(`${BACKEND_BASE_URL}/weather-requests/${id}`);
};

export const updateWeatherRequest = async (id, { location, startDate, endDate }) => {
  const response = await axios.put(`${BACKEND_BASE_URL}/weather-requests/${id}`, {
    location,
    startDate,
    endDate,
  });
  return response.data; // { request, currentWeather, forecastEntries }
};

