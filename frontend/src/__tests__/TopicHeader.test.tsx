import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import TopicHeader from '../components/common/TopicHeader';

describe('TopicHeader', () => {
  it('renders title correctly', () => {
    render(<TopicHeader title="Test Title" description="Test Description" />);
    expect(screen.getByText('Test Title')).toBeDefined();
  });

  it('renders description correctly', () => {
    render(<TopicHeader title="Test Title" description="Test Description" />);
    expect(screen.getByText('Test Description')).toBeDefined();
  });

  it('renders without crashing', () => {
    const { container } = render(<TopicHeader title="Arrays" description="A linear data structure" />);
    expect(container).toBeDefined();
  });
});