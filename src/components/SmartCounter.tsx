import React, { useState } from 'react';

const SmartCounter: React.FC = () => {
  const [count, setCount] = useState<number>(0);

  const handleIncrement = () => {
    setCount(prev => prev + 1);
  };

  const handleDecrement = () => {
    // Ngăn chặn bẫy dữ liệu số âm
    setCount(prev => (prev > 0 ? prev - 1 : 0));
  };

  const handleReset = () => {
    setCount(0);
  };

  return (
    <div className="counter-container">
      <h2 className="counter-title">Bộ Đếm Thông Minh</h2>
      
      <div className="count-display" data-testid="count-value">
        {count}
      </div>
      
      <div className="button-group">
        <button 
          onClick={handleDecrement} 
          className="btn btn-decrement"
          aria-label="giảm"
        >
          Giảm
        </button>
        <button 
          onClick={handleReset} 
          className="btn btn-reset"
          aria-label="reset"
        >
          Reset
        </button>
        <button 
          onClick={handleIncrement} 
          className="btn btn-increment"
          aria-label="tăng"
        >
          Tăng
        </button>
      </div>
    </div>
  );
};

export default SmartCounter;
