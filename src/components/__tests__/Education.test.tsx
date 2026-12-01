import React from 'react';
import { render, screen } from '@testing-library/react';
import Education from '../Education';

// Mock IntersectionObserver for framer-motion whileInView
class MockIntersectionObserver {
  observe = jest.fn();
  disconnect = jest.fn();
  unobserve = jest.fn();
}

Object.defineProperty(window, 'IntersectionObserver', {
  writable: true,
  configurable: true,
  value: MockIntersectionObserver,
});

describe('Education Component', () => {
  it('renders Universitas Jember Information Systems details and GPA', () => {
    render(<Education />);

    expect(screen.getByText(/Bachelor of Information Systems/i)).toBeInTheDocument();
    expect(screen.getByText(/Universitas Jember/i)).toBeInTheDocument();
    expect(screen.getByText(/Aug 2023 – Present · Semester 7/i)).toBeInTheDocument();
    expect(screen.getByText(/3.89 \/ 4.00/i)).toBeInTheDocument();
  });

  it('renders National Abdidaya Ormawa achievement and language proficiency', () => {
    render(<Education />);

    expect(screen.getByText(/National Abdidaya Ormawa/i)).toBeInTheDocument();
    expect(screen.getByText(/TOEFL: 500/i)).toBeInTheDocument();
  });
});
