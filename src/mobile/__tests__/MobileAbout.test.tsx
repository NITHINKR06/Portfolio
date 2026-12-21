import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MobileAbout } from '../MobileAbout';

describe('MobileAbout', () => {
  it('renders the clean editorial bio with highlighted skills and no cards, location tags, or Resume button', () => {
    render(<MobileAbout />);

    expect(screen.getByText("I'M YOUR")).toBeInTheDocument();
    expect(screen.getByText('ENGINEER TO')).toBeInTheDocument();
    expect(screen.getByText(/GET SH\*T DONE/i)).toBeInTheDocument();

    for (const skill of ['Next.js', 'FastAPI', 'Go', 'PostgreSQL', 'Redis', 'Docker', 'Terraform', 'WebSocket']) {
      expect(screen.getByText(skill)).toBeInTheDocument();
    }

    expect(screen.queryByText(/Karnataka/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/ML anomaly/i)).not.toBeInTheDocument();
    expect(screen.queryByRole('tablist')).not.toBeInTheDocument();
    expect(screen.queryByText('(02)')).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /resume/i })).not.toBeInTheDocument();
  });

  it('smooth-scrolls to #contact when clicking [ PUT ME TO WORK ]', () => {
    const contactEl = document.createElement('div');
    contactEl.id = 'contact';
    contactEl.scrollIntoView = vi.fn();
    document.body.appendChild(contactEl);

    render(<MobileAbout />);

    fireEvent.click(screen.getByRole('button', { name: /put me to work/i }));
    expect(contactEl.scrollIntoView).toHaveBeenCalledWith({
      behavior: 'smooth',
      block: 'start',
    });

    contactEl.remove();
  });
});
