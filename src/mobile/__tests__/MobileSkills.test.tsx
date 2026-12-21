import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { MobileSkills } from '../MobileSkills';

describe('MobileSkills', () => {
  it('renders heading with total count (45) and all category groups with zero-padded counts', () => {
    render(<MobileSkills />);

    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Skills(45)');
    expect(screen.getByText('Frontend')).toBeInTheDocument();
    expect(screen.getByText('Backend')).toBeInTheDocument();
    expect(screen.getByText('DevOps')).toBeInTheDocument();
    expect(screen.getByText('Tools')).toBeInTheDocument();
    expect(screen.getByText('Security')).toBeInTheDocument();
    expect(screen.getAllByText('09')).toHaveLength(3);
    expect(screen.getByText('15')).toBeInTheDocument();
    expect(screen.getByText('03')).toBeInTheDocument();
  });

  it('starts with no skill selected by default and opens details only when tapped', () => {
    render(<MobileSkills />);

    const tsBtn = screen.getByRole('button', { name: 'TypeScript' });
    expect(tsBtn).toHaveAttribute('aria-pressed', 'false');
    expect(screen.queryByRole('link', { name: /read the docs/i })).not.toBeInTheDocument();

    fireEvent.click(tsBtn);
    expect(tsBtn).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('Used in 4 of my projects')).toBeInTheDocument();
    expect(
      screen.getByText('TrafficSense, Walrus, CodeSentinel, CHC Secure Files'),
    ).toBeInTheDocument();

    const docsLink = screen.getByRole('link', { name: /read the docs/i });
    expect(docsLink).toHaveAttribute('href', 'https://www.typescriptlang.org/');
  });

  it('toggles selection off when tapping the active skill and switches when tapping another', () => {
    render(<MobileSkills />);

    const tsBtn = screen.getByRole('button', { name: 'TypeScript' });
    fireEvent.click(tsBtn);
    expect(tsBtn).toHaveAttribute('aria-pressed', 'true');

    fireEvent.click(tsBtn);
    expect(tsBtn).toHaveAttribute('aria-pressed', 'false');
    expect(screen.queryByRole('link', { name: /read the docs/i })).not.toBeInTheDocument();

    const dockerBtn = screen.getByRole('button', { name: 'Docker' });
    fireEvent.click(dockerBtn);
    expect(dockerBtn).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('Used in 3 of my projects')).toBeInTheDocument();
    expect(screen.getByText('ProMarket, CodeSentinel, GitPulse')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /read the docs/i })).toHaveAttribute(
      'href',
      'https://www.docker.com/',
    );
  });

  it('omits project usage text for skills not listed in project technologies', () => {
    render(<MobileSkills />);

    const htmlBtn = screen.getByRole('button', { name: 'HTML5' });
    fireEvent.click(htmlBtn);
    expect(htmlBtn).toHaveAttribute('aria-pressed', 'true');
    expect(screen.queryByText(/used in \d+ of my projects/i)).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: /read the docs/i })).toHaveAttribute(
      'href',
      'https://developer.mozilla.org/en-US/docs/Web/HTML',
    );
  });

  it('includes resume skills and matches project usage for newly added skills', () => {
    render(<MobileSkills />);

    fireEvent.click(screen.getByRole('button', { name: 'Prometheus' }));
    expect(screen.getByText('Used in 2 of my projects')).toBeInTheDocument();
    expect(screen.getByText('ProMarket, DropLink')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Spring Boot' }));
    expect(screen.getByText('Used in 1 of my projects')).toBeInTheDocument();
    expect(screen.getByText('GitPulse')).toBeInTheDocument();
  });
});
