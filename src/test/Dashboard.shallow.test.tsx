import React from 'react';
import { Dashboard } from '../components/Dashboard';
import { shallow } from './enzyme-light';

describe('Dashboard shallow testing', () => {
  it('should find <h1> tag containing Title using shallow render', () => {
    const start = performance.now();
    const wrapper = shallow(<Dashboard />);
    const exists = wrapper.find('h1').exists();
    const text = wrapper.find('h1').text();
    const end = performance.now();
    
    console.log(`[SHALLOW TIME] Execution time: ${(end - start).toFixed(4)} ms`);
    expect(exists).toBe(true);
    expect(text).toBe('Dashboard Phân tích');
  });
});
