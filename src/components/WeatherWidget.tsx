import React, { useState, useEffect } from 'react';

interface WeatherData {
  city: string;
  temperature: number;
  condition: string;
  windSpeed: number;
  time: string;
}

const CITY_COORDINATES: Record<string, { lat: number; lon: number; name: string }> = {
  hanoi: { lat: 21.0285, lon: 105.8542, name: 'Hà Nội' },
  danang: { lat: 16.0544, lon: 108.2022, name: 'Đà Nẵng' },
  hcm: { lat: 10.8231, lon: 106.6297, name: 'TP. Hồ Chí Minh' },
};

const mapWeatherCode = (code: number): string => {
  if (code === 0) return 'Trời trong xanh';
  if (code >= 1 && code <= 3) return 'Nắng đẹp';
  if (code >= 45 && code <= 48) return 'Có sương mù';
  if (code >= 51 && code <= 67) return 'Mưa rào';
  if (code >= 71 && code <= 77) return 'Tuyết rơi';
  if (code >= 80 && code <= 82) return 'Mưa phùn';
  if (code >= 95) return 'Có dông sét';
  return 'Thời tiết ôn hòa';
};

export const WeatherWidget: React.FC = () => {
  const [selectedCity, setSelectedCity] = useState<string>('hanoi');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchWeather = async (cityKey: string) => {
    setLoading(true);
    setError(null);
    try {
      const cityInfo = CITY_COORDINATES[cityKey];
      if (!cityInfo) throw new Error('Thành phố không hợp lệ');

      const url = `https://api.open-meteo.com/v1/forecast?latitude=${cityInfo.lat}&longitude=${cityInfo.lon}&current_weather=true`;
      
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error('Không thể kết nối đến máy chủ thời tiết');
      }

      const data = await response.json();
      
      if (!data || !data.current_weather) {
        throw new Error('Dữ liệu thời tiết không hợp lệ');
      }

      const current = data.current_weather;
      setWeather({
        city: cityInfo.name,
        temperature: Math.round(current.temperature),
        condition: mapWeatherCode(current.weathercode),
        windSpeed: current.windspeed,
        time: new Date(current.time).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
      });
    } catch (err: any) {
      setError(err.message || 'Đã xảy ra lỗi khi tải dữ liệu thời tiết');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather(selectedCity);
  }, [selectedCity]);

  return (
    <div className="weather-card">
      <h2 className="weather-title">Dự Báo Thời Tiết</h2>
      
      <div className="city-selector">
        {Object.entries(CITY_COORDINATES).map(([key, value]) => (
          <button
            key={key}
            onClick={() => setSelectedCity(key)}
            className={`city-btn ${selectedCity === key ? 'active' : ''}`}
            type="button"
          >
            {value.name}
          </button>
        ))}
      </div>

      {loading && (
        <div className="weather-info loading" data-testid="loading-state">
          <p>Đang tải dữ liệu thời tiết...</p>
        </div>
      )}

      {error && !loading && (
        <div className="weather-info error" data-testid="error-state">
          <p>{error}</p>
          <button onClick={() => fetchWeather(selectedCity)} className="retry-btn" type="button">
            Thử lại
          </button>
        </div>
      )}

      {weather && !loading && !error && (
        <div className="weather-info" data-testid="weather-display">
          <div className="weather-main">
            <span className="temp">{weather.temperature}°C</span>
            <span className="condition" data-testid="weather-condition">{weather.condition}</span>
          </div>
          <div className="weather-details">
            <div className="detail-item">
              <span className="detail-label">Thành phố:</span>
              <span className="detail-value">{weather.city}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Tốc độ gió:</span>
              <span className="detail-value">{weather.windSpeed} km/h</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Cập nhật lúc:</span>
              <span className="detail-value">{weather.time}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
