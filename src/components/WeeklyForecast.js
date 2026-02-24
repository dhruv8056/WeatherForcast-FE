import React from 'react';
import styled from 'styled-components';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCloudSun, faCloudRain, faSun, faSnowflake, faCloud } from '@fortawesome/free-solid-svg-icons';

const WeeklyForecastContainer = styled.div`
  background: #1e2a47;
  padding: 20px;
  border-radius: 8px;
  margin-bottom: 20px;
  width: 100%;
  max-width: 800px;
  margin-top: 20px;
`;

const ForecastTitle = styled.h2`
  margin-bottom: 10px;
  text-align: left;
`;

const ForecastHeader = styled.div`
  display: grid;
  grid-template-columns: 1.6fr 1fr 1fr 2fr 1fr 1fr;
  width: 100%;
  padding: 8px 12px;
  margin-bottom: 8px;
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #9ca3af;
`;

const HeaderCell = styled.div`
  text-align: center;

  &:first-child {
    text-align: left;
  }
`;

const ForecastList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
`;

const ForecastItem = styled.div`
  display: grid;
  grid-template-columns: 1.6fr 1fr 1fr 2fr 1fr 1fr;
  align-items: center;
  background: #273b6b;
  padding: 10px 12px;
  border-radius: 4px;
  width: 100%;
  column-gap: 8px;
`;

const WeatherIcon = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
`;

const DetailText = styled.p`
  margin: 0;
  font-size: 0.9rem;
  text-align: center;

  &:first-child {
    text-align: left;
    font-weight: 500;
  }
`;

const WeeklyForecast = ({ weatherData }) => {
  const filteredData = weatherData.filter((_, index) => index % 8 === 0).slice(0, 5);

  return (
    <WeeklyForecastContainer>
      <ForecastTitle>WEEKLY FORECAST</ForecastTitle>
      <ForecastHeader>
        <HeaderCell>Day</HeaderCell>
        <HeaderCell></HeaderCell>
        <HeaderCell>Temp</HeaderCell>
        <HeaderCell>Condition</HeaderCell>
        <HeaderCell>Wind</HeaderCell>
        <HeaderCell>Humidity</HeaderCell>
      </ForecastHeader>
      <ForecastList>
        {filteredData.map((weather, index) => {
          const { main, weather: weatherInfo, wind, dt_txt } = weather;
          const icon = getWeatherIcon(weatherInfo[0].main);
          const date = new Date(dt_txt).toLocaleDateString('en-US', {
            weekday: 'long',
          });

          return (
            <ForecastItem key={index}>
              <DetailText>{date}</DetailText>
              <WeatherIcon>
                <FontAwesomeIcon icon={icon} size="2x" />
              </WeatherIcon>
              <DetailText>{main.temp} °C</DetailText>
              <DetailText>{weatherInfo[0].description}</DetailText>
              <DetailText>{wind.speed} m/s</DetailText>
              <DetailText>{main.humidity} %</DetailText>
            </ForecastItem>
          );
        })}
      </ForecastList>
    </WeeklyForecastContainer>
  );
};

const getWeatherIcon = (main) => {
  switch (main) {
    case 'Clouds':
      return faCloud;
    case 'Rain':
      return faCloudRain;
    case 'Clear':
      return faSun;
    case 'Snow':
      return faSnowflake;
    default:
      return faCloudSun;
  }
};

export default WeeklyForecast;
