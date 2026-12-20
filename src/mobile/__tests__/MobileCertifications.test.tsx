import { render, screen, fireEvent, within } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { MobileCertifications } from '../MobileCertifications';

describe('MobileCertifications', () => {
  it('renders header count (14), filter counts, and year groups sorted newest-first', () => {
    render(<MobileCertifications />);

    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Certificates(14)');

    const filterGroup = screen.getByRole('group', { name: 'Filter certificates' });
    expect(within(filterGroup).getByRole('button', { name: /all\s*14/i })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(within(filterGroup).getByRole('button', { name: /competitions\s*7/i })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
    expect(within(filterGroup).getByRole('button', { name: /courses\s*7/i })).toHaveAttribute(
      'aria-pressed',
      'false',
    );

    const yearHeadings = screen
      .getAllByRole('heading', { level: 3 })
      .map((el) => el.textContent);
    expect(yearHeadings).toEqual(['2026', '2025', '2024']);

    const rowButtons = screen.getAllByRole('button', { name: /^Open /i });
    expect(rowButtons[0]).toHaveAttribute('aria-label', 'Open Protothon 2026');
    expect(rowButtons[1]).toHaveAttribute('aria-label', 'Open Hackfest CTF 26');
    expect(rowButtons[2]).toHaveAttribute(
      'aria-label',
      'Open Oracle Cloud Infrastructure 2025 Certified Networking Professional',
    );
    expect(rowButtons[rowButtons.length - 1]).toHaveAttribute(
      'aria-label',
      'Open Debug Your Soul 2.0',
    );

    // Maps udbhav.webp path to actual file udhbav.webp
    const udbhavBtn = screen.getByRole('button', {
      name: 'Open Udbhava 2025 - National Level Tech Fest',
    });
    const img = udbhavBtn.querySelector('img');
    expect(img).toHaveAttribute('src', '/certificate/udhbav.webp');
  });

  it('filters by Competitions and Courses and updates the count label', () => {
    render(<MobileCertifications />);

    fireEvent.click(screen.getByRole('button', { name: /competitions\s*7/i }));
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Certificates(07)');
    expect(screen.getAllByRole('button', { name: /^Open /i })).toHaveLength(7);
    expect(
      screen.queryByRole('button', {
        name: 'Open Oracle Cloud Infrastructure 2025 Certified Networking Professional',
      }),
    ).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /courses\s*7/i }));
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Certificates(07)');
    expect(screen.getAllByRole('button', { name: /^Open /i })).toHaveLength(7);
    expect(
      screen.getAllByRole('heading', { level: 3 }).map((el) => el.textContent),
    ).toEqual(['2025']);
  });

  it('opens certificate sheet, supports Prev/Next boundary states, and opens/closes full-size lightbox', () => {
    render(<MobileCertifications />);

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Open Oracle Cloud Infrastructure 2025 Certified Networking Professional',
      }),
    );

    const dialog = screen.getByRole('dialog', {
      name: 'Oracle Cloud Infrastructure 2025 Certified Networking Professional',
    });
    expect(dialog).toBeInTheDocument();
    expect(within(dialog).getByText('3 / 14')).toBeInTheDocument();
    expect(within(dialog).getByText('Course, online, Nov 2025')).toBeInTheDocument();
    expect(within(dialog).getByText('What it covered')).toBeInTheDocument();
    expect(document.body.style.overflow).toBe('hidden');
    expect(document.documentElement.style.overflow).toBe('hidden');
    expect(within(dialog).getByRole('button', { name: 'Close' })).toHaveFocus();

    // Open full size lightbox
    fireEvent.click(within(dialog).getByRole('button', { name: /view full size/i }));
    const zoomDialog = screen.getByRole('dialog', {
      name: 'Oracle Cloud Infrastructure 2025 Certified Networking Professional, full size',
    });
    expect(zoomDialog).toBeInTheDocument();
    expect(within(zoomDialog).getByRole('button', { name: 'Close full size' })).toHaveFocus();
    expect(dialog).toHaveAttribute('aria-hidden', 'true');
    expect(
      within(zoomDialog).getByText('Pinch to zoom, or turn your phone sideways'),
    ).toBeInTheDocument();

    // Escape closes lightbox first, keeping certificate dialog open
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(
      screen.queryByRole('dialog', { name: /full size/i }),
    ).not.toBeInTheDocument();
    const reopenedDialog = screen.getByRole('dialog', {
      name: 'Oracle Cloud Infrastructure 2025 Certified Networking Professional',
    });
    expect(reopenedDialog).toBeInTheDocument();
    expect(reopenedDialog).not.toHaveAttribute('aria-hidden');
    expect(
      within(reopenedDialog).getByRole('button', { name: 'View the certificate full size' }),
    ).toHaveFocus();

    // Navigate to first item (index 0) and check Previous disabled
    fireEvent.click(within(dialog).getByRole('button', { name: /previous/i }));
    expect(screen.getByText('2 / 14')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /previous/i }));
    expect(screen.getByText('1 / 14')).toBeInTheDocument();
    const prevBtnAtStart = screen.getByRole('button', { name: /previous/i });
    expect(prevBtnAtStart).toBeDisabled();
    expect(within(prevBtnAtStart).getByText('None')).toBeInTheDocument();

    // Escape closes certificate dialog and unlocks body/html scroll and restores focus
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(document.body.style.overflow).toBe('');
    expect(document.documentElement.style.overflow).toBe('');
    expect(
      screen.getByRole('button', {
        name: 'Open Oracle Cloud Infrastructure 2025 Certified Networking Professional',
      }),
    ).toHaveFocus();
  });

  it('hides empty description and empty skills on PROJECT OMEGA 2025 and disables Next at end', () => {
    render(<MobileCertifications />);

    fireEvent.click(
      screen.getByRole('button', { name: 'Open PROJECT OMEGA 2025 - Hackathon' }),
    );
    const omegaDialog = screen.getByRole('dialog', {
      name: 'PROJECT OMEGA 2025 - Hackathon',
    });
    expect(within(omegaDialog).queryByText('What it covered')).not.toBeInTheDocument();

    // Close and open last item
    fireEvent.click(within(omegaDialog).getByRole('button', { name: 'Close' }));
    fireEvent.click(screen.getByRole('button', { name: 'Open Debug Your Soul 2.0' }));
    expect(screen.getByText('14 / 14')).toBeInTheDocument();
    const nextBtnAtEnd = screen.getByRole('button', { name: /next/i });
    expect(nextBtnAtEnd).toBeDisabled();
    expect(within(nextBtnAtEnd).getByText('None')).toBeInTheDocument();
  });

  it('portals modal dialogs to document.body outside transformed ancestors and dispatches lenis-scroll-lock', () => {
    const lockEvents: boolean[] = [];
    const onLock = (e: Event) => {
      lockEvents.push(Boolean((e as CustomEvent<{ locked?: boolean }>).detail?.locked));
    };
    window.addEventListener('lenis-scroll-lock', onLock);

    const { container } = render(
      <div data-testid="transformed-stage" style={{ transform: 'translate3d(0, 0, 0)' }}>
        <MobileCertifications />
      </div>,
    );

    const stage = within(container).getByTestId('transformed-stage');
    fireEvent.click(screen.getByRole('button', { name: 'Open Protothon 2026' }));

    const dialog = screen.getByRole('dialog', { name: 'Protothon 2026' });
    expect(stage.contains(dialog)).toBe(false);
    expect(dialog.parentElement).toBe(document.body);
    expect(lockEvents).toEqual([true]);

    fireEvent.click(within(dialog).getByRole('button', { name: 'Close' }));
    expect(lockEvents).toEqual([true, false]);

    window.removeEventListener('lenis-scroll-lock', onLock);
  });
});
