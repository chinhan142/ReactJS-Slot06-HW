import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { WeatherWidget } from './WeatherWidget';

describe('WeatherWidget Component - Mocking Network Environment', () => {
  let fetchSpy: any;

  beforeEach(() => {
    // Ghi đè (spy) hàm fetch toàn cục
    fetchSpy = vi.spyOn(globalThis, 'fetch');
  });

  afterEach(() => {
    // Khôi phục lại hàm fetch gốc sau khi test xong
    vi.restoreAllMocks();
  });

  it('nên render trạng thái tải dữ liệu ban đầu', () => {
    // Thiết lập mock fetch trả về promise chưa resolve ngay để chụp được loading state
    fetchSpy.mockImplementation(() => new Promise(() => {}));

    render(<WeatherWidget />);
    
    expect(screen.getByText(/Đang tải dữ liệu thời tiết/i)).toBeInTheDocument();
  });

  it('nên render dữ liệu thời tiết tĩnh "Nắng đẹp" sau khi fetch thành công mà không gọi mạng thật', async () => {
    // Cấu hình mock fetch trả về dữ liệu tĩnh
    fetchSpy.mockResolvedValue({
      ok: true,
      json: async () => ({
        current_weather: {
          temperature: 28,
          windspeed: 10,
          weathercode: 1, // Mã thời tiết tương ứng với "Nắng đẹp"
          time: '2026-07-16T20:00',
        },
      }),
    } as Response);

    render(<WeatherWidget />);

    // Đợi cho đến khi loading biến mất và dữ liệu thời tiết được hiển thị
    await waitFor(() => {
      expect(screen.queryByText(/Đang tải dữ liệu thời tiết/i)).not.toBeInTheDocument();
    });

    // Xác nhận giao diện hiển thị đúng "Nắng đẹp" được mock từ API giả lập
    const conditionElement = screen.getByTestId('weather-condition');
    expect(conditionElement).toBeInTheDocument();
    expect(conditionElement).toHaveTextContent('Nắng đẹp');

    // Xác nhận hiển thị nhiệt độ mock 28°C
    expect(screen.getByText('28°C')).toBeInTheDocument();

    // Xác nhận hàm fetch đã được gọi để lấy dữ liệu
    expect(fetchSpy).toHaveBeenCalledTimes(1);

    // Xác nhận endpoint được gọi chứa URL của open-meteo (không gọi mạng thật vì đã mock)
    expect(fetchSpy.mock.calls[0][0]).toContain('https://api.open-meteo.com/v1/forecast');
  });

  it('nên xử lý lỗi hiển thị trạng thái lỗi khi fetch thất bại', async () => {
    // Cấu hình mock fetch thất bại
    fetchSpy.mockResolvedValue({
      ok: false,
      status: 500,
    } as Response);

    render(<WeatherWidget />);

    await waitFor(() => {
      expect(screen.getByTestId('error-state')).toBeInTheDocument();
    });

    expect(screen.getByText(/Không thể kết nối đến máy chủ thời tiết/i)).toBeInTheDocument();
    expect(fetchSpy).toHaveBeenCalledTimes(1);
  });
});
