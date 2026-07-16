import React, { useMemo } from 'react';

interface ComplexChartProps {
  title: string;
  type: 'bar' | 'line' | 'pie' | 'area';
  color: string;
}

export const ComplexChart: React.FC<ComplexChartProps> = ({ title, type, color }) => {
  // Heavy computation simulation
  const heavyData = useMemo(() => {
    let result = 0;
    for (let i = 0; i < 50000; i++) {
      result += Math.sin(i) * Math.cos(i);
    }
    const points: { x: number; y: number }[] = [];
    for (let i = 0; i < 15; i++) {
      points.push({
        x: i * 25 + 15,
        y: 120 - Math.abs(Math.sin(i + result) * 90) - 10,
      });
    }
    return points;
  }, [type]);

  const renderChart = () => {
    if (type === 'line' || type === 'area') {
      const pathD = heavyData.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
      const areaD = `${pathD} L ${heavyData[heavyData.length - 1].x} 120 L ${heavyData[0].x} 120 Z`;
      return (
        <svg width="100%" height="120" viewBox="0 0 400 130" className="chart-svg">
          {type === 'area' && <path d={areaD} fill={color} fillOpacity="0.2" />}
          <path d={pathD} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          {heavyData.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r="3.5" fill="#fff" stroke={color} strokeWidth="2" />
          ))}
        </svg>
      );
    }

    if (type === 'pie') {
      return (
        <svg width="100%" height="120" viewBox="0 0 400 130" className="chart-svg">
          <circle cx="200" cy="65" r="50" fill="none" stroke="#e2e8f0" strokeWidth="20" />
          <circle cx="200" cy="65" r="50" fill="none" stroke={color} strokeWidth="20" strokeDasharray="180 314" strokeDashoffset="40" />
          <circle cx="200" cy="65" r="50" fill="none" stroke="#f59e0b" strokeWidth="20" strokeDasharray="80 314" strokeDashoffset="220" />
          <text x="200" y="70" textAnchor="middle" className="chart-pie-text" fill="#475569">
            75%
          </text>
        </svg>
      );
    }

    // Default 'bar'
    return (
      <svg width="100%" height="120" viewBox="0 0 400 130" className="chart-svg">
        {heavyData.map((p, i) => {
          const barHeight = 120 - p.y;
          return (
            <g key={i}>
              <rect
                x={p.x}
                y={p.y}
                width="14"
                height={barHeight}
                fill={color}
                rx="3"
                className="chart-bar"
              />
              <text x={p.x + 7} y={p.y - 4} textAnchor="middle" fontSize="8" fill="#64748b">
                {Math.round(barHeight)}
              </text>
            </g>
          );
        })}
      </svg>
    );
  };

  return (
    <div className="chart-card">
      <div className="chart-header">
        <h4 className="chart-title">{title}</h4>
        <span className="chart-badge" style={{ backgroundColor: color + '15', color: color }}>
          {type.toUpperCase()}
        </span>
      </div>
      <div className="chart-body">
        {renderChart()}
      </div>
      <div className="chart-footer">
        <span className="text-muted">Độ sâu DOM Tree: 4 tầng</span>
        <span className="text-success">Hoạt động bình thường</span>
      </div>
    </div>
  );
};
