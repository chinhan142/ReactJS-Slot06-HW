import React from 'react';
import { Dashboard } from '../components/Dashboard';
import { mount } from './enzyme-light';

describe('Dashboard mount testing', () => {
  it('should find <h1> tag containing Title using mount render', () => {
    const start = performance.now();
    const wrapper = mount(<Dashboard />);
    const exists = wrapper.find('h1').exists();
    const text = wrapper.find('h1').text();
    const end = performance.now();
    
    console.log(`[MOUNT TIME] Execution time: ${(end - start).toFixed(4)} ms`);
    expect(exists).toBe(true);
    expect(text).toBe('Dashboard Phân tích');
  });
});
