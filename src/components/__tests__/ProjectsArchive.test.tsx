import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import ProjectsArchive from '../ProjectsArchive/ProjectsArchive';
import { ARCHIVE_PROJECTS, AREAS } from '../ProjectsArchive/projects';
import { ProjectsArchivePage } from '../ProjectsArchive/ProjectsArchivePage';
import { MobileProjects } from '../../mobile/MobileProjects';

function mockMatchMedia(pointerMatches: boolean) {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: query.includes('900px') ? pointerMatches : false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));
}

describe('ProjectsArchive', () => {
  beforeEach(() => {
    mockMatchMedia(true);
  });

  it('renders Projects title, Go back button, 08 count, filters, and opens clicked project in pointer mode', () => {
    const onOpen = vi.fn();
    const onBack = vi.fn();

    render(
      <ProjectsArchive
        projects={ARCHIVE_PROJECTS}
        areas={AREAS}
        onOpen={onOpen}
        onBack={onBack}
        backLabel="Go back"
      />,
    );

    expect(screen.getByRole('heading', { name: /projects/i })).toBeInTheDocument();
    expect(screen.getByText('(08)')).toBeInTheDocument();
    expect(screen.queryByText(/vande bharat/i)).not.toBeInTheDocument();

    const backLink = screen.getByRole('link', { name: /go back/i });
    fireEvent.click(backLink);
    expect(onBack).toHaveBeenCalledTimes(1);

    // Filter to Cybersecurity (3 items)
    fireEvent.click(screen.getByRole('button', { name: /cybersecurity/i }));
    expect(screen.getByText('(03)')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /open codesentinel/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /open codesentinel/i }));
    expect(onOpen).toHaveBeenCalledWith(
      expect.objectContaining({ projectId: 'codesentinel', name: 'CodeSentinel' }),
    );
  });

  it('renders accordion cards in touch mode and opens ProjectDetailModal from ProjectsArchivePage', async () => {
    mockMatchMedia(false);

    render(
      <MemoryRouter initialEntries={['/projects']}>
        <ProjectsArchivePage />
      </MemoryRouter>,
    );

    const firstRow = screen.getByRole('button', { name: /promarket/i });
    expect(firstRow).toHaveAttribute('aria-expanded', 'true');

    const detailsBtn = screen.getAllByRole('button', { name: /read the details/i })[0];
    fireEvent.click(detailsBtn);

    const matches = await screen.findAllByText('Project 1 of 8');
    expect(matches.length).toBeGreaterThanOrEqual(1);
  });

  it('renders MobileProjects with the new embedded archive design and without All Projects or Go back buttons', () => {
    const onProjectClick = vi.fn();
    render(<MobileProjects onProjectClick={onProjectClick} />);

    expect(screen.getByRole('heading', { name: /projects/i })).toBeInTheDocument();
    expect(screen.getByText('(08)')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /all projects/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /go back/i })).not.toBeInTheDocument();

    const detailsBtn = screen.getAllByRole('button', { name: /read the details/i })[0];
    fireEvent.click(detailsBtn);
    expect(onProjectClick).toHaveBeenCalledWith(expect.objectContaining({ id: 'employment' }));
  });
});
