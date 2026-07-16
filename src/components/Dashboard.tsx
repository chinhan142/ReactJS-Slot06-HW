import React from 'react';
import { ComplexChart } from './ComplexChart';

export const Dashboard: React.FC = () => {
  const chartsData = [
    { title: 'Tốc độ CPU', type: 'line' as const, color: '#3b82f6' },
    { title: 'Sử dụng RAM', type: 'area' as const, color: '#10b981' },
    { title: 'Lưu lượng Network', type: 'line' as const, color: '#ec4899' },
    { title: 'Dung lượng Disk', type: 'pie' as const, color: '#8b5cf6' },
    { title: 'Request rate', type: 'bar' as const, color: '#f59e0b' },
    { title: 'Database IOPS', type: 'area' as const, color: '#06b6d4' },
    { title: 'Active Connections', type: 'line' as const, color: '#ef4444' },
    { title: 'Cache Hit Rate', type: 'pie' as const, color: '#10b981' },
    { title: 'API Response Time', type: 'bar' as const, color: '#f59e0b' },
    { title: 'Error Rate', type: 'line' as const, color: '#ef4444' },
  ];

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Dashboard Phân tích</h1>
        <p className="dashboard-subtitle">
          Bảng điều khiển hệ thống thời gian thực với 10 biểu đồ hiệu suất cao
        </p>
      </div>

      <div className="dashboard-grid">
        {chartsData.map((chart, index) => (
          <ComplexChart
            key={index}
            title={chart.title}
            type={chart.type}
            color={chart.color}
          />
        ))}
      </div>
    </div>
  );
};
